/**
 * 日立市議会だよりの一般質問のページ（議員ごとの問と答）と会派代表質問のページ（会派ごとの問と答）を、
 * PDF の文字から写し、web の静的データに書き出す。
 *
 * 実行方法（pdfjs-dist のフォルダを PDFJS_DIST に入れる。リポジトリには pdfjs-dist を入れていない）:
 *   $env:PDFJS_DIST = "C:/…/node_modules/pdfjs-dist"
 *   pnpm --filter @mirai-gikai/seed hitachi:scrape-question-dayori
 *   書き出したあと、web で整形する: pnpm exec biome format --write src/features/general-questions/shared/data/hitachi-general-questions-dayori.ts
 *
 * - 議会だよりの PDF は hitachi/.cache/ にあるもの（scrape-newsletters.ts が取ったもの）を読むだけで、取りに行かない
 * - 一般質問の記録（hitachi-general-questions.ts）と、会期・議員名で合わせる。合わないものは入れずに一覧で出す
 * - 会派代表質問の面（1会派1面。parseDayoriRepresentativePage）は、会派代表質問の記録（isRepresentative）と
 *   会期・質問者名（空白を除き、髙/高・﨑/崎・𠮷/吉をそろえる）で合わせる
 * - 紙面の文字のまま写す（言い換えない）。縦書き用のかっこだけ、ふつうのかっこにする
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { GeneralQuestionRecord, QuestionDayoriSummary } from "@mirai-gikai/shared/council/types";
import {
  type DayoriQuestionBlock,
  type DayoriRepresentativePage,
  type PdfTextRun,
  parseDayoriQuestionPage,
  parseDayoriRepresentativePage,
} from "./parse-question-dayori";

const CACHE_DIR = path.join(import.meta.dirname, ".cache");
const NEWSLETTERS = path.join(import.meta.dirname, "data/newsletters.json");
const OUT = path.join(
  import.meta.dirname,
  "../../../web/src/features/general-questions/shared/data/hitachi-general-questions-dayori.ts"
);
/** 文字のある号の始め（会派代表質問はこの号から写す） */
const FIRST_TEXT_ISSUE = 217;
/** 写す号（新しい号から）。指定が無ければ、一般質問の記録がある号すべて */
const ONLY_ISSUES = process.argv.slice(2).map(Number).filter(Boolean);

interface NewsletterIssue {
  issue: number;
  pageUrl: string;
  pdfCacheFile: string;
}

const compact = (name: string) => name.replace(/[\s　]+/g, "");
/** 会派代表質問の質問者を記録と合わせるときの名前（空白を除き、字体の違いをそろえる） */
const nameKey = (name: string) => compact(name).replace(/髙/g, "高").replace(/﨑/g, "崎").replace(/𠮷/g, "吉");

/** 会派代表質問の面の問と答として入れてよいか */
function representativeProblems(page: DayoriRepresentativePage): string[] {
  const problems = [...page.warnings];
  if (page.entries.length < 2 || page.entries[0].kind !== "問" || !page.entries.some((e) => e.kind === "答")) {
    problems.push("問と答の形になっていない");
  }
  if (page.entries.some((e) => e.text === "" || !/[。」）]$/.test(e.text) || e.text.includes("│"))) {
    problems.push("「。」で終わらない文などがある");
  }
  return problems;
}

async function readPdfRuns(file: string): Promise<{ page: number; printedPage: number | null; runs: PdfTextRun[] }[]> {
  const pdfjsDir = process.env.PDFJS_DIST;
  if (!pdfjsDir) throw new Error("PDFJS_DIST（pdfjs-dist のフォルダ）を指定してください");
  const { getDocument } = await import(pathToFileURL(path.join(pdfjsDir, "legacy/build/pdf.mjs")).href);
  const doc = await getDocument({
    data: new Uint8Array(fs.readFileSync(file)),
    cMapUrl: `${path.join(pdfjsDir, "cmaps").replace(/\\/g, "/")}/`,
    cMapPacked: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;
  const pages = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const runs: PdfTextRun[] = (
      tc.items as { str?: string; transform: number[]; width: number; height: number; fontName?: string }[]
    )
      .filter((it) => typeof it.str === "string" && it.str !== "")
      .map((it) => ({
        str: it.str as string,
        size: Math.abs(it.transform[0]),
        x: it.transform[4],
        y: it.transform[5],
        width: it.width,
        height: it.height,
        font: it.fontName,
      }));
    // 下の端のページ番号
    const footer = runs.find((r) => r.y < 30 && /^\d{1,2}$/.test(r.str.trim()));
    pages.push({ page: p, printedPage: footer ? Number(footer.str.trim()) : null, runs });
  }
  return pages;
}

async function main() {
  const { issues } = JSON.parse(fs.readFileSync(NEWSLETTERS, "utf-8")) as { issues: NewsletterIssue[] };
  // web のデータ（web は CommonJS 扱いなので、名前つきでも default でも受け取れるようにする）
  const mod = await import("../../../web/src/features/general-questions/shared/data/hitachi-general-questions");
  const all: readonly GeneralQuestionRecord[] =
    mod.HITACHI_GENERAL_QUESTIONS ?? (mod as unknown as { default: typeof mod }).default.HITACHI_GENERAL_QUESTIONS;
  const general = all.filter((r) => !r.isRepresentative);
  const sessionKeys = [...new Set(general.map((r) => r.sessionKey))];
  const representative = all.filter((r) => r.isRepresentative);
  const repSessionKeys = [...new Set(representative.map((r) => r.sessionKey))];
  const summaries: Record<string, QuestionDayoriSummary> = {};
  const done: string[] = [];
  const doneRep: string[] = [];
  const doneSessions = new Set<string>();
  const doneRepSessions = new Set<string>();
  let captionCount = 0;
  const problems: string[] = [];

  const targets = [...issues]
    .sort((a, b) => b.issue - a.issue)
    .filter((i) => (ONLY_ISSUES.length > 0 ? ONLY_ISSUES.includes(i.issue) : true));
  for (const issue of targets) {
    const file = path.join(CACHE_DIR, issue.pdfCacheFile);
    if (!fs.existsSync(file)) {
      problems.push(`第${issue.issue}集：PDF がキャッシュにありません`);
      continue;
    }
    const pages = await readPdfRuns(file);

    // 会派代表質問の面（1会派1面）。会期と質問者名で、会派代表質問の記録に合わせる
    // （第216集までは画像の号で、会派代表質問も画像から写した分（hitachi-general-questions-dayori-images.ts）がある）
    const repPages =
      issue.issue < FIRST_TEXT_ISSUE
        ? []
        : pages.flatMap((p) => {
            const parsed = parseDayoriRepresentativePage(p.runs);
            return parsed ? [{ page: p.printedPage ?? p.page, parsed }] : [];
          });
    if (repPages.length > 0) {
      const questioners = repPages.map((r) => nameKey(r.parsed.questioner));
      // 同じ顔ぶれの会期が別の年にもあるので、まだ写していない会期（新しい号から写すので、いちばん新しいもの）にする
      const repSessionKey = repSessionKeys.find((key) => {
        if (doneRepSessions.has(key)) return false;
        const members = representative.filter((r) => r.sessionKey === key).map((r) => nameKey(r.memberName));
        return members.length === questioners.length && questioners.every((q) => members.includes(q));
      });
      const lead = repPages.find((r) => r.parsed.lead !== "")?.parsed.lead ?? "";
      if (!repSessionKey) {
        problems.push(`第${issue.issue}集：会派代表質問の質問者（${questioners.join("・")}）が合う会期がありません`);
      } else if (lead === "") {
        problems.push(`第${issue.issue}集：会派代表質問の面の頭の説明（各会派…）が読めません（入れていない）`);
      } else {
        doneRepSessions.add(repSessionKey);
        let count = 0;
        for (const { page, parsed } of repPages) {
          const record = representative.find(
            (r) => r.sessionKey === repSessionKey && nameKey(r.memberName) === nameKey(parsed.questioner)
          );
          if (!record) continue;
          if (parsed.faction !== "" && record.faction && compact(record.faction) !== parsed.faction) {
            problems.push(`第${issue.issue}集 ${page}面 会派名が記録と違う：紙面「${parsed.faction}」記録「${record.faction}」`);
          }
          const bad = representativeProblems(parsed);
          if (bad.length > 0) {
            for (const b of bad) problems.push(`第${issue.issue}集 ${page}面 会派代表質問 ${parsed.questioner}：${b}（入れていない）`);
            continue;
          }
          summaries[record.id] = {
            issue: issue.issue,
            page,
            url: issue.pageUrl,
            representativeLead: lead,
            entries: parsed.entries.map((e) => ({ kind: e.kind, speaker: e.speaker, text: e.text })),
          };
          count += 1;
        }
        doneRep.push(`第${issue.issue}集（${repSessionKey}）${count}/${repPages.length}会派`);
      }
    }

    const blocks: { page: number; block: DayoriQuestionBlock }[] = [];
    for (const page of pages) {
      for (const block of parseDayoriQuestionPage(page.runs)) {
        blocks.push({ page: page.printedPage ?? page.page, block });
      }
    }
    if (blocks.length === 0) {
      problems.push(`第${issue.issue}集：一般質問のページを読めません（文字の無い PDF など）`);
      continue;
    }
    // 議員名がすべて入っている会期（いちばん新しいもの）に合わせる
    const names = blocks.map((b) => b.block.name);
    const sessionKey = sessionKeys.find((key) => {
      const members = new Set(general.filter((r) => r.sessionKey === key).map((r) => compact(r.memberName)));
      return names.every((n) => members.has(n)) && members.size === names.length;
    });
    if (!sessionKey) {
      problems.push(`第${issue.issue}集：議員名（${names.join("・")}）が合う会期がありません`);
      continue;
    }
    // 同じ会期をすでに別の号（新しい号）から写していれば飛ばす
    if (doneSessions.has(sessionKey)) {
      problems.push(`第${issue.issue}集：${sessionKey} はすでに写した（飛ばした）`);
      continue;
    }
    doneSessions.add(sessionKey);
    let count = 0;
    for (const { page, block } of blocks) {
      const record = general.find((r) => r.sessionKey === sessionKey && compact(r.memberName) === block.name);
      if (!record) continue;
      // 写真の説明（横組み）を外したことは数だけ数える
      captionCount += block.warnings.filter((w) => w.startsWith("横組みの字を外した")).length;
      for (const w of block.warnings.filter((w) => !w.startsWith("横組みの字を外した"))) {
        problems.push(`第${issue.issue}集 ${page}面 ${block.name}：${w}`);
      }
      const ok =
        block.entries.length >= 2 &&
        block.entries[0].kind === "問" &&
        block.entries.some((e) => e.kind === "答") &&
        block.entries.every((e) => e.text !== "" && /[。」）]$/.test(e.text) && !e.text.includes("│")) &&
        block.heading !== "" &&
        !block.warnings.some((w) => w.startsWith("並びが外れた字"));
      if (!ok) {
        problems.push(`第${issue.issue}集 ${page}面 ${block.name}：問と答の形になっていない（入れていない）`);
        continue;
      }
      summaries[record.id] = {
        issue: issue.issue,
        page,
        url: issue.pageUrl,
        entries: block.entries.map((e) => ({ kind: e.kind, speaker: e.speaker, text: e.text })),
      };
      count += 1;
    }
    done.push(`第${issue.issue}集（${sessionKey}）${count}/${blocks.length}人`);
  }

  const header = `/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:scrape-question-dayori
 * 日立市議会だよりの一般質問のページ（議員ごとの「問」「答」）と会派代表質問のページ（会派ごとの「問」「答」）を、
 * PDF の文字から紙面どおりに写したもの。キーは一般質問・会派代表質問の記録の id（hitachi-general-questions.ts）。
 * - 議会（議会だより編集）がまとめた要約で、AI による要約ではない
 * - 紙面の「議員」の段を「問」、答弁した人（市長・〇〇部長 など）の段を「答」とし、紙面の印を speaker に残す
 * - 紙面の見出し（題）は入れていない（古い号で見出しの区切りや折り返しが PDF の文字から確かめられないため）
 * - 会派代表質問は、紙面の頭の説明（「各会派３項目を選定し、…」）を representativeLead に残す（全部の質問ではないため）
 * - 写した号（一般質問）: ${done.join("、")}
 * - 写した号（会派代表質問）: ${doneRep.join("、")}
 */
import type { QuestionDayoriSummary } from "@mirai-gikai/shared/council/types";

export const HITACHI_DAYORI_QUESTION_SUMMARIES: Readonly<
  Record<string, QuestionDayoriSummary>
> = ${JSON.stringify(summaries, null, 2)};
`;
  fs.writeFileSync(OUT, header, "utf-8");
  console.log(`書き出し: ${OUT}`);
  for (const d of done) console.log(`- ${d}`);
  console.log("会派代表質問:");
  for (const d of doneRep) console.log(`- ${d}`);
  console.log(`写真の説明など、本文から外した横組みの字: ${captionCount}か所`);
  if (problems.length > 0) {
    console.log(`\n確認が要るもの（${problems.length}件）`);
    for (const p of problems) console.log(`- ${p}`);
  }
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
