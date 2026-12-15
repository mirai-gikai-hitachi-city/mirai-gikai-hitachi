/**
 * 日立市議会の一般質問・会派代表質問（令和元年〜）を読み取り、web の静的データに書き出す。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:scrape-questions
 *   書き出したあと、web で整形する: pnpm exec biome format --write src/features/general-questions/shared/data/hitachi-general-questions.ts
 *   （発言通告一覧 PDF との照合もするときは、pdfjs-dist のフォルダを PDFJS_DIST に入れて実行する。
 *     例: $env:PDFJS_DIST = "C:/…/node_modules/pdfjs-dist"。リポジトリには pdfjs-dist を入れていない）
 *
 * 材料（どれも公式）:
 * - 市の公式サイト「定例会の一般質問・会派代表質問」（年ごと）：発言順序・質問者・質問方式（会派代表質問は会派名）・日付・
 *   発言通告一覧（PDF）へのリンク
 * - 日立市議会映像配信（本会議の録画）の「本会議 一般質問」「本会議 会派代表質問」の日ごとのページ：
 *   議員ごとの質問項目・質問内容（発言通告一覧と同じ文）と録画のリンク、実際に質問した日
 * - 発言通告一覧（PDF）：PDFJS_DIST があれば、録画のサイトの文と1字ずつ照合する（空白・全角半角の違いは除く）
 *
 * - 取得したページは hitachi/.cache/ に置き、2回目からはそこから読む。市のサイトへは1回ごとに1.6秒あける
 * - 書いてあるとおりに写す（言い換えない）。照合で合わないもの・読めないものは最後に一覧で出す
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { GeneralQuestionRecord, QuestionFormat } from "@mirai-gikai/shared/council/types";
import {
  compactForCompare,
  compactName,
  type IndexSection,
  parseQuestionIndexPage,
  parseQuestionText,
  parseSessionName,
  parseStreamQuestionDay,
  type StreamDay,
  type StreamRow,
} from "./parse-questions";

const CITY_TOP = "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/index.html";
const STREAM_BASE = "https://hitachi-city.stream.jfit.co.jp/";
const CACHE_DIR = path.join(import.meta.dirname, ".cache");
const OUT = path.join(
  import.meta.dirname,
  "../../../web/src/features/general-questions/shared/data/hitachi-general-questions.ts"
);
const USER_AGENT = "hitachi-gikai-note-seed";
const WAIT_MS = 1600;
/** 令和元年（平成31年第1回定例会）から */
const FIRST_YEAR = 2019;

/**
 * 録画のサイトの文が発言通告一覧（PDF）と違うところ。通告一覧のほうに合わせる（2026-12-16 に PDF と照合して見つけたもの）
 */
const TEXT_FIXES: { sessionKey: string; name: string; from: string; to: string }[] = [
  // 通告一覧は「𠮷」（つちよし）
  { sessionKey: "hitachi-r4-3-teirei", name: "三代勝也", from: "吉田正音楽記念館", to: "𠮷田正音楽記念館" },
  // 通告一覧は「〜」（波ダッシュ）
  { sessionKey: "hitachi-r4-3-teirei", name: "伊藤智毅", from: "過年度～現年度", to: "過年度〜現年度" },
  // 録画のサイトは「考」が抜けている
  { sessionKey: "hitachi-r4-3-teirei", name: "伊藤智毅", from: "基本的なえ方", to: "基本的な考え方" },
  // 録画のサイトは「さくらの」が抜けている
  {
    sessionKey: "hitachi-r2-2-teirei",
    name: "吉田修一",
    from: "回遊性を生み出すための拠点づくり",
    to: "回遊性を生み出すためのさくらの拠点づくり",
  },
];

/** PDF の議員と議員のあいだに入る、質問内容でない文字（ページの見出し・番号など） */
const PDF_GAP_NOISE = /[\s]|質問者|質問項目[・、]質問内容|質問方式|予定時間|発言順序|発言|順序|会派名|[（(]会派名[）)]|‐?\d+‐?|[（）()]|質問/g;

function applyTextFixes(sessionKey: string, name: string, text: string): string {
  let fixed = text;
  for (const fix of TEXT_FIXES) {
    if (fix.sessionKey !== sessionKey || fix.name !== compactName(name)) continue;
    if (!fixed.includes(fix.from)) throw new Error(`直す文が見つかりません: ${sessionKey} ${name} ${fix.from}`);
    fixed = fixed.split(fix.from).join(fix.to);
  }
  return fixed;
}

let lastFetch = 0;

function cachePath(url: string): string {
  return path.join(CACHE_DIR, url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_"));
}

async function fetchCached(url: string, binary = false): Promise<Buffer> {
  const file = cachePath(url);
  if (fs.existsSync(file)) return fs.readFileSync(file);
  const wait = lastFetch + WAIT_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastFetch = Date.now();
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, buf);
  console.log(`取得: ${url}${binary ? "（PDF）" : ""}`);
  return buf;
}

async function fetchText(url: string): Promise<string> {
  return (await fetchCached(url)).toString("utf-8");
}

/** 年ごとのページのリンク（トップと「過去の情報」） */
function yearPageLinks(html: string, pageUrl: string): string[] {
  const links: string[] = [];
  for (const m of html.matchAll(/<a href="([^"]+)">([^<]*)<\/a>/g)) {
    const url = new URL(m[1], pageUrl).toString();
    if (!url.includes("/gikai/kaigi_annai/1003797/")) continue;
    if (/定例会の一般質問・会派代表質問|過去の情報/.test(m[2])) links.push(url);
  }
  return links;
}

/** 発言通告一覧 PDF の、質問項目・質問内容の欄の文字だけをつないだもの（PDFJS_DIST が無ければ null） */
async function pdfContentText(pdfUrl: string): Promise<string | null> {
  const textCache = `${cachePath(pdfUrl)}.content.txt`;
  if (fs.existsSync(textCache)) return fs.readFileSync(textCache, "utf-8");
  const pdfjsDir = process.env.PDFJS_DIST;
  if (!pdfjsDir) return null;
  const data = new Uint8Array(await fetchCached(pdfUrl, true));
  const { getDocument } = await import(pathToFileURL(path.join(pdfjsDir, "legacy/build/pdf.mjs")).href);
  const doc = await getDocument({
    data,
    cMapUrl: `${path.join(pdfjsDir, "cmaps").replace(/\\/g, "/")}/`,
    cMapPacked: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;
  type Run = { page: number; x: number; y: number; s: string };
  const runs: Run[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    for (const it of tc.items as { str?: string; transform: number[] }[]) {
      if (!it.str || it.str.trim() === "") continue;
      runs.push({ page: p, x: it.transform[4], y: Math.round(it.transform[5] / 3) * 3, s: it.str });
    }
  }
  // 質問内容の「(1)」が始まる位置より少し左までを、質問項目・質問内容の欄とみなす（左は質問者・時間の欄）
  const pointXs = runs.filter((r) => /^\s*[(（]\s*[1１]\s*[)）]/.test(r.s)).map((r) => r.x);
  if (pointXs.length === 0) return null;
  const minX = Math.min(...pointXs) - 15;
  const content = runs
    .filter((r) => r.x >= minX)
    .filter((r) => !/^[（(]?(分割質問|一問一答|一括質問)[）)]?$/.test(r.s.trim()))
    .filter((r) => !/^(質問項目[・、]質問内容|質問方式|予定時間|（\d+）|‐\d+‐)$/.test(r.s.replace(/\s/g, "")))
    .sort((a, b) => a.page - b.page || b.y - a.y || a.x - b.x)
    .map((r) => r.s)
    .join("");
  fs.writeFileSync(textCache, content, "utf-8");
  return content;
}

interface Problem {
  where: string;
  what: string;
}

/** 「赤津　光司」→「赤津 光司」。空白の無い表記しか無いときは、ほかの表記から姓と名の区切りを探す */
function displayName(spacedCandidates: string[]): { memberName: string; familyName: string } | null {
  for (const candidate of spacedCandidates) {
    const parts = candidate.trim().split(/[\s　]+/);
    if (parts.length === 2) return { memberName: `${parts[0]} ${parts[1]}`, familyName: parts[0] };
  }
  return null;
}

async function main() {
  const problems: Problem[] = [];

  // 1. 市の公式サイトの年ごとのページ
  const topHtml = await fetchText(CITY_TOP);
  const yearPages: string[] = [];
  for (const link of yearPageLinks(topHtml, CITY_TOP)) {
    if (link.endsWith("/index.html")) {
      // 過去の情報
      yearPages.push(...yearPageLinks(await fetchText(link), link).filter((l) => !l.endsWith("/index.html")));
    } else {
      yearPages.push(link);
    }
  }
  // 左のメニューにも同じページへのリンクがあるので、重ねて読まない
  const sections: IndexSection[] = [];
  for (const url of [...new Set(yearPages)]) {
    for (const section of parseQuestionIndexPage(await fetchText(url), url)) {
      if (sections.some((s) => s.sessionKey === section.sessionKey && s.kind === section.kind)) continue;
      sections.push(section);
    }
  }
  const targetSections = sections.filter((s) => parseSessionName(s.sessionName).year >= FIRST_YEAR);

  // 2. 録画のサイト
  const listUrl = `${STREAM_BASE}?tpl=gikai_list`;
  const listHtml = await fetchText(listUrl);
  const streamSessions = [...listHtml.matchAll(/href="([^"]*tpl=gikai_days_list[^"]*)">([^<]+)<\/a>/g)].map((m) => ({
    url: new URL(m[1].replace(/&amp;/g, "&"), listUrl).toString(),
    name: m[2].trim(),
  }));
  const streamDays: StreamDay[] = [];
  for (const s of streamSessions) {
    let year: number;
    try {
      year = parseSessionName(s.name).year;
    } catch {
      continue;
    }
    if (year < FIRST_YEAR) continue;
    const daysHtml = await fetchText(s.url);
    for (const m of daysHtml.matchAll(/href="([^"]*tpl=gikai_result[^"]*)">([^<]*)<\/a>/g)) {
      if (!/一般質問|会派代表質問/.test(m[2])) continue;
      const dayUrl = new URL(m[1].replace(/&amp;/g, "&"), s.url).toString();
      streamDays.push(parseStreamQuestionDay(await fetchText(dayUrl), dayUrl));
    }
  }

  // 3. 突き合わせ
  const records: GeneralQuestionRecord[] = [];
  const usedStreamRows = new Set<StreamRow>();
  for (const section of targetSections) {
    const where = `${section.sessionName}の${section.kind === "general" ? "一般質問" : "会派代表質問"}`;
    const candidates = streamDays.filter((d) => d.sessionName === section.sessionName && d.kind === section.kind);
    const pdfText = section.pdfUrl ? await pdfContentText(section.pdfUrl) : null;
    const streamTextsInOrder: string[] = [];
    // 発言順序が日ごとに1から数え直されている会期（令和3年第3回・第4回）は、公式の番号のまま持ち、id に何日目かを入れる
    const orders = section.days.flatMap((day) => day.rows.map((row) => row.order));
    const orderPerDay = new Set(orders).size !== orders.length;
    if (orderPerDay) problems.push({ where, what: "発言順序が日ごとに1から数え直されている（公式のまま。id に何日目かを入れた）" });
    section.days.forEach((day, dayIdx) => {
      for (const row of day.rows) {
        const key = compactName(row.name);
        const matches = candidates.flatMap((d) =>
          d.rows.filter((r) => compactName(r.name) === key && !usedStreamRows.has(r)).map((r) => ({ d, r }))
        );
        // 同じ日を優先する
        const hit = matches.find((m) => m.d.date === day.date) ?? matches[0];
        if (!hit) {
          problems.push({ where, what: `${row.order}番 ${row.name}：録画のサイトに見当たりません（質問事項なし）` });
          continue;
        }
        usedStreamRows.add(hit.r);
        if (hit.d.date !== day.date) {
          problems.push({
            where,
            what: `${row.order}番 ${row.name}：市の表は ${day.date}、録画は ${hit.d.date}（録画の日を質問日にした）`,
          });
        }
        const text = applyTextFixes(section.sessionKey, row.name, hit.r.text);
        const { outline, unreadLines } = parseQuestionText(text);
        for (const line of unreadLines) problems.push({ where, what: `${row.order}番 ${row.name}：${line}` });
        if (outline.length === 0) {
          problems.push({ where, what: `${row.order}番 ${row.name}：質問項目を読めません` });
          continue;
        }
        streamTextsInOrder.push(text);
        const name = displayName([row.name, hit.r.name]);
        if (!name) {
          problems.push({ where, what: `${row.order}番 ${row.name}：姓と名の区切りが分かりません` });
          continue;
        }
        const format = row.format as QuestionFormat | null;
        if (format && !["一問一答", "一括質問", "分割質問"].includes(format)) {
          problems.push({ where, what: `${row.order}番 ${row.name}：質問方式「${format}」` });
        }
        records.push({
          id: `${section.sessionKey}-${section.kind === "representative" ? "daihyo-" : ""}${orderPerDay ? `${dayIdx + 1}-` : ""}${row.order}`,
          sessionKey: section.sessionKey,
          sessionName: section.sessionName,
          questionDate: hit.d.date,
          dayIndex: section.kind === "representative" ? null : dayIdx + 1,
          order: row.order,
          ...(orderPerDay ? { orderPerDay: true } : {}),
          memberName: name.memberName,
          familyName: name.familyName,
          faction: section.kind === "representative" ? row.faction : null,
          isRepresentative: section.kind === "representative",
          format: section.kind === "representative" ? null : format,
          items: outline.map((item) => item.title),
          outline: outline.some((item) => item.points.length > 0) ? outline : null,
          videoUrl: hit.r.videoUrl,
          sourceUrl: section.pageUrl,
          pdfUrl: section.pdfUrl,
        });
      }
    });

    // 発言通告一覧（PDF）との照合
    if (section.pdfUrl && pdfText !== null) {
      // 右の欄の質問方式が、同じ高さの質問内容の間に入ってしまうので除く
      const pdfCompact = compactForCompare(pdfText).replace(/[（(]?(分割質問|一問一答|一括質問)[）)]?/g, "").replace(/\d{1,2}:\d{2}[~～]\d{1,2}:\d{2}/g, "");
      let cursor = -1;
      for (const text of streamTextsInOrder) {
        const t = compactForCompare(text);
        const at = pdfCompact.indexOf(t, Math.max(cursor, 0));
        if (at < 0) {
          problems.push({ where, what: `通告一覧PDFと文が合いません：${t.slice(0, 40)}…` });
          continue;
        }
        // 前の議員の文とのあいだに、PDF にだけある文が無いか（見出しの繰り返しなどは除く）
        const gap = cursor < 0 ? "" : pdfCompact.slice(cursor, at).replace(PDF_GAP_NOISE, "");
        if (gap !== "") problems.push({ where, what: `通告一覧PDFにだけある文：${gap.slice(0, 60)}` });
        cursor = at + t.length;
      }
      const tail = cursor < 0 ? "" : pdfCompact.slice(cursor).replace(PDF_GAP_NOISE, "");
      if (tail !== "") problems.push({ where, what: `通告一覧PDFの最後にだけある文：${tail.slice(0, 60)}` });
    } else if (section.pdfUrl) {
      problems.push({ where, what: "通告一覧PDFとの照合をしていません（PDFJS_DIST が無い）" });
    }
  }

  // 録画のサイトにあって、市の表に無い質問
  for (const d of streamDays) {
    for (const r of d.rows) {
      if (!usedStreamRows.has(r)) {
        problems.push({ where: `${d.sessionName}（録画 ${d.date}）`, what: `${r.name}：市の一覧に無い（データに入れていない）` });
      }
    }
  }

  // 4. 書き出し
  const general = records.filter((r) => !r.isRepresentative);
  const representative = records.filter((r) => r.isRepresentative);
  const sessionCount = new Set(records.map((r) => r.sessionKey)).size;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const header = `/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:scrape-questions
 * 出典: 日立市公式ウェブサイト「定例会の一般質問・会派代表質問」 ${CITY_TOP}
 *       （発言順序・質問者・質問方式・会派名・発言通告一覧）
 *       日立市議会映像配信 ${STREAM_BASE} （質問項目・質問内容・録画・質問した日）
 * 一般質問 ${general.length}件・会派代表質問 ${representative.length}件（${sessionCount}会期）、${today} 取得
 */

import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";

export const HITACHI_GENERAL_QUESTIONS: readonly GeneralQuestionRecord[] = ${JSON.stringify(records, null, 2)};
`;
  fs.writeFileSync(OUT, header, "utf-8");
  console.log(`書き出し: ${OUT}`);
  console.log(`一般質問 ${general.length}件・会派代表質問 ${representative.length}件・${sessionCount}会期`);
  if (problems.length > 0) {
    console.log(`\n確認が要るもの（${problems.length}件）`);
    for (const p of problems) console.log(`- ${p.where}：${p.what}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
