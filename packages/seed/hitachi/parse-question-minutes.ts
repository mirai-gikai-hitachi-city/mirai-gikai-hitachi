/**
 * 日立市議会の会議録（本会議の1日分の本文）から、一般質問・会派代表質問の発言の順と質問方式を読む（純粋関数）。
 *
 * 会議録では、議長（副議長）が「次に、○○議員に発言を許します。」「なお、質問は一問一答方式により行います。」と言い、
 * 続けて「◯１４番（樫村英紀君）　◇登壇◇」と議員が話し始める。この並びを読む。
 * 平成26年第1回定例会（録画が無い）の質問者・質問日と、平成26年第2回〜平成30年第4回定例会の発言の順・質問方式の裏付けに使う
 */
import type { QuestionFormat } from "@mirai-gikai/shared/council/types";
import type { QuestionKind } from "./parse-questions";

export interface MinutesQuestionSpeaker {
  /** 議員の氏名（会議録の表記。空白は除く） */
  name: string;
  /** 議席番号（全角を半角にしたもの） */
  seat: number;
  /** 議長が言った質問方式（「一問一答方式」なら 一問一答）。言っていなければ null */
  format: QuestionFormat | null;
  /** 議長が言った方式の文のまま（例: 分割質問分割答弁）。無ければ null */
  formatText: string | null;
}

export interface MinutesQuestionDay {
  /** 開催日（YYYY-MM-DD） */
  date: string;
  /** その日の質問の種類（一般質問・会派代表質問の日程が無ければ null） */
  kind: QuestionKind | null;
  /** 発言を許された順 */
  speakers: MinutesQuestionSpeaker[];
}

export interface MinutesListItem {
  /** 会議録検索システムの文書の番号 */
  documentId: string;
  /** 開催日（YYYY-MM-DD） */
  date: string;
  /** 一覧の題（例: 平成26年第１回定例会（第３日目）　本文） */
  title: string;
}

/** 会議録検索システムの一覧（Template=list）から、文書の番号・開催日・題を読む */
export function parseMinutesList(html: string): MinutesListItem[] {
  const items: MinutesListItem[] = [];
  for (const m of html.matchAll(/DocumentID=(\d+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?開催日:\s*([\d-]+)/g)) {
    items.push({
      documentId: m[1],
      date: m[3],
      title: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
    });
  }
  return items;
}

/** 会議録の印刷用のページ（Template=doc-print-window）の HTML を、行ごとのテキストにする */
export function minutesHtmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n");
}

function toHalfDigits(text: string): string {
  return text.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));
}

/** 「一問一答」「一括質問一括答弁」「分割質問分割答弁」を、データの質問方式にする。分からなければ null */
export function formatFromMinutes(text: string): QuestionFormat | null {
  if (text.includes("一問一答")) return "一問一答";
  if (text.startsWith("一括質問")) return "一括質問";
  if (text.startsWith("分割質問")) return "分割質問";
  return null;
}

/**
 * 会議録の本文（テキスト）から、一般質問・会派代表質問の日程で発言を許された議員の順と質問方式を読む。
 * 日程の外（議案の質疑など）の発言は数えない
 */
export function parseMinutesQuestionDay(text: string): MinutesQuestionDay {
  const dateMatch = text.match(/(\d{4}-\d{2}-\d{2})\s*:/);
  if (!dateMatch) throw new Error("会議録の日付が読めません");
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  let kind: QuestionKind | null = null;
  let inQuestions = false;
  let pending = false;
  let formatText: string | null = null;
  const speakers: MinutesQuestionSpeaker[] = [];
  for (const line of lines) {
    const chair = /^◯(議長|副議長|臨時議長)（/.test(line);
    // 令和2年からは「日程第２、市政に関する一般質問を行います」と読点が入る
    const schedule = line.match(/日程第[０-９\d]+[、，\s]*市政に関する(一般質問|会派代表質問)を行います/);
    if (chair && schedule) {
      inQuestions = true;
      kind = schedule[1] === "会派代表質問" ? "representative" : "general";
      continue;
    }
    if (!inQuestions) continue;
    if (/(一般質問|会派代表質問)を終結/.test(line) || (chair && /日程第[０-９\d]+/.test(line))) {
      inQuestions = false;
      pending = false;
      continue;
    }
    if (/発言を許します/.test(line)) {
      pending = true;
      formatText = null;
    }
    // 「方式により行います」のほか「方式によります」「方針により行います」と言った日もある
    const format = line.match(/質問は、?(.+?)(?:方式|方針)によ/);
    if (format) formatText = format[1];
    const member = line.match(/^◯([０-９\d]+)番（(.+?)君）/);
    if (member && pending) {
      speakers.push({
        name: member[2].replace(/[\s　]+/g, ""),
        seat: Number(toHalfDigits(member[1])),
        format: formatText ? formatFromMinutes(formatText) : null,
        formatText,
      });
      pending = false;
    }
  }
  return { date: dateMatch[1], kind, speakers };
}
