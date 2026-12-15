/**
 * 日立市議会の一般質問・会派代表質問の読み取り（純粋関数）。
 *
 * - 市の公式サイト「定例会の一般質問・会派代表質問」（年ごとのページ）の表：発言順序・質問者・質問方式（会派代表質問は会派名）と、
 *   表の見出しの日付、発言通告一覧（PDF）へのリンク
 * - 本会議録画のサイト（日立市議会映像配信）の「本会議 一般質問」「本会議 会派代表質問」の日ごとのページ：
 *   議員ごとの質問項目・質問内容（発言通告一覧と同じ文）と、議員ごとの録画へのリンク
 */
import type { QuestionOutlineItem, QuestionOutlinePoint } from "@mirai-gikai/shared/council/types";

export type QuestionKind = "general" | "representative";

export interface IndexRow {
  /** 発言順序 */
  order: number;
  /** 質問者（表の表記。「議員」は除く。空白は表のまま） */
  name: string;
  /** 質問方式（一般質問のみ。表の表記のまま：一問一答・分割質問・一括質問） */
  format: string | null;
  /** 会派名（会派代表質問のみ） */
  faction: string | null;
}

export interface IndexDay {
  /** 表の見出しの日付（YYYY-MM-DD） */
  date: string;
  rows: IndexRow[];
}

export interface IndexSection {
  /** 見出し（例: 令和8年第3回定例会の一般質問） */
  heading: string;
  kind: QuestionKind;
  /** 会期の名前（例: 令和8年第3回定例会） */
  sessionName: string;
  /** 会期キー（例: hitachi-r8-3-teirei） */
  sessionKey: string;
  /** 発言通告一覧（PDF）。時間変更などで複数あるときは最初のもの */
  pdfUrl: string | null;
  days: IndexDay[];
  /** 年ごとのページの URL */
  pageUrl: string;
}

const ERA_BASE = { 令和: 2018, 平成: 1988 } as const;

/** 全角の数字を半角にする */
export function toHalfDigits(text: string): string {
  return text.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));
}

export function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, "&");
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, ""))
    .replace(/[ \t\r\n]+/g, " ")
    .trim();
}

/** 「令和8年第3回定例会」から会期キーと西暦の年を作る */
export function parseSessionName(name: string): { sessionKey: string; year: number; name: string } {
  const m = toHalfDigits(name).match(/(令和|平成)\s*(元|\d+)\s*年\s*第\s*(\d+)\s*回\s*(定例会|臨時会)/);
  if (!m) throw new Error(`会期の名前を読めません: ${name}`);
  const era = m[1] as keyof typeof ERA_BASE;
  const eraYear = m[2] === "元" ? 1 : Number(m[2]);
  return {
    sessionKey: `hitachi-${era === "令和" ? "r" : "h"}${eraYear}-${m[3]}-${m[4] === "定例会" ? "teirei" : "rinji"}`,
    year: ERA_BASE[era] + eraYear,
    name: `${era}${m[2]}年第${m[3]}回${m[4]}`,
  };
}

/** 表の見出し「12月7日（月曜日）午前10時から」の月日を、年と合わせて YYYY-MM-DD にする */
export function parseMonthDay(text: string, year: number): string {
  const m = toHalfDigits(text).match(/(\d+)\s*月\s*(\d+)\s*日/);
  if (!m) throw new Error(`日付を読めません: ${text}`);
  return `${year}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

/** 「赤津　光司　議員」→「赤津　光司」（空白は残す） */
export function stripGiin(name: string): string {
  return name.replace(/[\s　]*議員[\s　]*$/, "").trim();
}

/** 照合用の氏名（空白を除く） */
export function compactName(name: string): string {
  return stripGiin(name).replace(/[\s　]+/g, "");
}

/**
 * 年ごとのページ（例: 令和8年　定例会の一般質問・会派代表質問）から、会期ごとの一般質問・会派代表質問を読む。
 * 表も PDF も無い見出し（議会中継について など）は飛ばす
 */
export function parseQuestionIndexPage(html: string, pageUrl: string): IndexSection[] {
  const start = html.indexOf("<main");
  const endCandidates = [html.indexOf('<div id="pagequest"'), html.indexOf("</main>")].filter((i) => i > 0);
  const body = html.slice(start, Math.min(...endCandidates));
  const sections: IndexSection[] = [];
  for (const part of body.split(/<h2/).slice(1)) {
    const headingMatch = part.match(/^[^>]*>([\s\S]*?)<\/h2>/);
    if (!headingMatch) continue;
    const heading = stripTags(headingMatch[1]);
    const m = heading.match(/^(.+?(?:定例会|臨時会))の(一般質問|会派代表質問)$/);
    if (!m) continue;
    const session = parseSessionName(m[1]);
    const kind: QuestionKind = m[2] === "会派代表質問" ? "representative" : "general";
    const pdfMatch = part.match(/<a href="([^"]+\.pdf)"/);
    const days: IndexDay[] = [];
    for (const t of part.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)) {
      const caption = stripTags((t[1].match(/<caption>([\s\S]*?)<\/caption>/) ?? ["", ""])[1]);
      const head = [...t[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => stripTags(x[1]));
      const col = (label: string) => head.indexOf(label);
      const rows: IndexRow[] = [];
      for (const tr of t[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
        const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => stripTags(x[1]));
        if (cells.length === 0) continue;
        const order = Number(toHalfDigits(cells[col("発言順序")] ?? ""));
        if (!Number.isInteger(order) || order <= 0) {
          throw new Error(`${pageUrl} ${heading}: 発言順序を読めません: ${cells.join(" / ")}`);
        }
        rows.push({
          order,
          name: stripGiin(cells[col("質問者")] ?? ""),
          format: col("質問方式") >= 0 ? cells[col("質問方式")] || null : null,
          faction: col("会派名") >= 0 ? cells[col("会派名")] || null : null,
        });
      }
      days.push({ date: parseMonthDay(caption, session.year), rows });
    }
    sections.push({
      heading,
      kind,
      sessionName: session.name,
      sessionKey: session.sessionKey,
      pdfUrl: pdfMatch ? new URL(decodeEntities(pdfMatch[1]), pageUrl).toString() : null,
      days,
      pageUrl,
    });
  }
  return sections;
}

export interface StreamRow {
  /** 会派（録画のサイトの表記） */
  faction: string;
  /** 質問者（「議員」は除く。空白はサイトのまま） */
  name: string;
  /** 質問項目・質問内容（サイトの文のまま。改行あり） */
  text: string;
  /** 議員ごとの録画のページ */
  videoUrl: string | null;
}

export interface StreamDay {
  /** 会期の名前 */
  sessionName: string;
  /** 日付（YYYY-MM-DD） */
  date: string;
  /** 本会議 一般質問 / 本会議 会派代表質問 */
  kind: QuestionKind;
  rows: StreamRow[];
}

/** 録画のサイトの日ごとのページ（?tpl=gikai_result）から、質問者ごとの行を読む。質問者の無い行（日程の説明）は飛ばす */
export function parseStreamQuestionDay(html: string, pageUrl: string): StreamDay {
  const caption = (html.match(/<caption>([\s\S]*?)<\/caption>/) ?? [])[1];
  if (!caption) throw new Error(`${pageUrl}: 見出しがありません`);
  const captionText = stripTags(caption);
  const sessionMatch = captionText.match(/^(.+?(?:定例会|臨時会))/);
  const dateMatch = toHalfDigits(captionText).match(/(令和|平成)\s*(元|\d+)\s*年\s*(\d+)\s*月\s*(\d+)\s*日/);
  if (!sessionMatch || !dateMatch) throw new Error(`${pageUrl}: 見出しを読めません: ${captionText}`);
  const year = ERA_BASE[dateMatch[1] as keyof typeof ERA_BASE] + (dateMatch[2] === "元" ? 1 : Number(dateMatch[2]));
  const date = `${year}-${dateMatch[3].padStart(2, "0")}-${dateMatch[4].padStart(2, "0")}`;
  const kind: QuestionKind = captionText.includes("会派代表質問") ? "representative" : "general";
  const rows: StreamRow[] = [];
  for (const tr of html.matchAll(/<tr class="font-90">([\s\S]*?)<\/tr>/g)) {
    const lis = [...tr[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => decodeEntities(x[1]).trim());
    const nameIndex = lis.findIndex((li) => /議員$/.test(li));
    if (nameIndex < 0) continue;
    const text = decodeEntities((tr[1].match(/pre-wrap">([\s\S]*?)<\/td>/) ?? ["", ""])[1]);
    const vod = tr[1].match(/href="([^"]*tpl=play_vod[^"]*)"/);
    rows.push({
      faction: lis.slice(0, nameIndex).join(" ").trim(),
      name: stripGiin(lis[nameIndex]),
      text,
      videoUrl: vod ? new URL(decodeEntities(vod[1]), pageUrl).toString() : null,
    });
  }
  return { sessionName: parseSessionName(sessionMatch[1]).name, date, kind, rows };
}

const ITEM_LINE = /^[０-９0-9]+[　\s]+(.*)$/;
const POINT_LINE = /^[\s　]*[(（]\s*[０-９0-9]+\s*[)）][　\s]*(.*)$/;
const SUB_LINE = /^[\s　]*[ア-ン][　\s]+(.*)$/;

/**
 * 質問項目・質問内容の文（「１　題」「 (1)　内容」「　　ア　細目」の行）を、題・内容・細目に分ける。
 * 先頭の「日程第２　市政に関する一般質問」の行は除く。印の無い行は、前の行の続き（折り返し）として前につなげる。
 * 読めない行があれば unreadLines に入れる
 */
export function parseQuestionText(text: string): {
  outline: QuestionOutlineItem[];
  unreadLines: string[];
} {
  const outline: QuestionOutlineItem[] = [];
  const unreadLines: string[] = [];
  let lastPoint: QuestionOutlinePoint | null = null;
  let lastKind: "item" | "point" | "sub" | null = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/[\s　]+$/, "");
    if (line.trim() === "") continue;
    if (/^日程第/.test(line.trim())) continue;
    const item = line.match(ITEM_LINE);
    const point = line.match(POINT_LINE);
    const sub = line.match(SUB_LINE);
    const current = outline[outline.length - 1];
    if (item) {
      outline.push({ title: item[1].trim(), points: [] });
      lastPoint = null;
      lastKind = "item";
    } else if (point && current) {
      lastPoint = { text: point[1].trim(), subPoints: [] };
      current.points.push(lastPoint);
      lastKind = "point";
    } else if (sub && lastPoint) {
      lastPoint.subPoints.push(sub[1].trim());
      lastKind = "sub";
    } else if (current && lastKind) {
      // 折り返しの続き
      const rest = line.trim();
      if (lastKind === "item") current.title += rest;
      else if (lastKind === "point" && lastPoint) lastPoint.text += rest;
      else if (lastKind === "sub" && lastPoint) {
        lastPoint.subPoints[lastPoint.subPoints.length - 1] += rest;
      }
      unreadLines.push(`（続きとしてつないだ行）${rest}`);
    } else {
      unreadLines.push(line.trim());
    }
  }
  return { outline, unreadLines };
}

/**
 * 文の照合用：NFKC にして空白と「(1)」の印を除く（PDF ではページ番号「（ 1 ）」と見分けにくいため、印は比べない）。
 * 録画のサイトの先頭の「日程第２　市政に関する一般質問」も除く
 */
export function compactForCompare(text: string): string {
  return text
    .normalize("NFKC")
    .replace(/\s+/g, "")
    .replace(/日程第\d+(市政に関する)?(一般質問|会派代表質問)/g, "")
    .replace(/\(\d+\)/g, "");
}
