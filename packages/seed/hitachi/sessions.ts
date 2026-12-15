/**
 * サイトに載せる日立市議会の会期。
 *
 * 元データは hitachi/data/results.json（scrape-results.ts が、市の「議案議決結果」の表をそのまま写したもの）。
 * 番号・件名・議決年月日・議決結果は表のとおり。解説（body）はまだ無く、事実の転記だけを載せる。
 *
 * 平成26年第1回定例会〜平成30年第4回定例会（市の議決結果のページが無い会期）は
 * hitachi/data/results-h26-h30.json。番号・件名は日立市議会だより第187〜207集の
 * 「提出された議案等の一覧」「提出議案の議決結果一覧」から写した。議決結果は、
 * 第204〜207集（平成30年）は紙面の表のとおり、それより前の号は議案ごとの結果が無い
 * （「いずれも原案のとおり認めました」とだけある）ので本会議録の採決から取った（resultSource: minutes）。
 * 議決日と会期の初日・最終日は本会議録による。賛否は第204〜207集の「議員の賛否」（votes-h30.json）
 *
 * ## 資料の扱い
 * - 会期の初日・最終日: 令和3年第2回定例会からは本会議録画のサイトの「開会」「閉会（最終日）」の日。
 *   それより前の定例会と、臨時会（録画で開会・閉会が分からない）は、会議録（dbsr.jp）の「会議録一覧」の期間（datesSource: minutes。
 *   scrape-results.ts が読む）。どちらでも分からない会期だけ、録画のある日と議決年月日のうち
 *   いちばん早い日を初日にして datesNote を付ける（datesSource: known-days）
 * - 継続審査: 表に「継続審査」とある議案は、次の会期の表に同じ番号・件名で結果が載る。
 *   その場合は前の会期の行を載せず、次の会期の議案に continuedFrom で前の会期を残す
 * - 議員ごとの賛否: 議会だよりの「議員の賛否」を写した hitachi/data/votes.json を、votes.ts で議案に付ける
 *   （buildHitachiSessions の時点では、どの会期も votesTranscribed: false）
 */
import results from "./data/results.json" with { type: "json" };
import resultsH26H30 from "./data/results-h26-h30.json" with { type: "json" };
import votes from "./data/votes.json" with { type: "json" };
import votesH30 from "./data/votes-h30.json" with { type: "json" };
import { applyNewsletterVotes, type VotesData } from "./votes";
import {
  HITACHI_RESULT_LABELS,
  type HitachiBill,
  type HitachiResultLabel,
  type HitachiSession,
} from "./types";

export interface RawBill {
  billNumberLabel: string;
  title: string;
  decidedOn: string;
  resultLabel: string;
  pdfUrl?: string;
  /** 番号・件名を写した議会だよりの面（results-h26-h30.json だけ） */
  titleSource?: { label: string; url: string };
}

export interface RawSession {
  slug: string;
  name: string;
  sourceUrl: string;
  sourceTitle: string;
  bills: RawBill[];
  attachments: { label: string; url: string }[];
  startDate: string;
  endDate: string;
  /**
   * minutes: 会議録の「会議録一覧」の会期の初日と最終日（平成26〜30年の会期と、
   * 録画で開会・閉会が分からない令和3年第2回定例会より前の定例会と、臨時会）
   */
  datesSource: "stream" | "known-days" | "minutes";
  /** 議決結果の出典（results-h26-h30.json の平成26〜29年の会期は minutes） */
  resultSource?: "minutes";
  /** 議員ごとの賛否を載せていない理由（議会だよりに賛否の表が無い会期） */
  votesNote?: string;
}

function toResultLabel(label: string, where: string): HitachiResultLabel {
  if (!HITACHI_RESULT_LABELS.has(label)) {
    throw new Error(`${where}: 知らない議決結果です（${label}）。types.ts の HitachiResultLabel に足す`);
  }
  return label as HitachiResultLabel;
}

export function buildHitachiSessions(raw: readonly RawSession[]): HitachiSession[] {
  const ordered = [...raw].sort((a, b) =>
    a.startDate === b.startDate ? a.slug.localeCompare(b.slug) : a.startDate.localeCompare(b.startDate)
  );

  // 継続審査になった議案のうち、後の会期で結果が出ているもの（番号と件名が同じ）
  const continued = new Map<string, string>(); // `${番号}:${件名}` → 継続審査になった会期の名前
  const resolvedLater = new Set<string>(); // `${会期キー}:${番号}`（前の会期の行を載せない）
  ordered.forEach((session, index) => {
    for (const bill of session.bills) {
      if (bill.resultLabel !== "継続審査") continue;
      const key = `${bill.billNumberLabel}:${bill.title}`;
      const later = ordered
        .slice(index + 1)
        .some((s) => s.bills.some((b) => `${b.billNumberLabel}:${b.title}` === key && b.resultLabel !== "継続審査"));
      if (later) {
        continued.set(key, session.name);
        resolvedLater.add(`${session.slug}:${bill.billNumberLabel}`);
      }
    }
  });

  return ordered.map((session) => {
    if (!session.slug.startsWith("hitachi-")) throw new Error(`会期キーの頭が違います: ${session.slug}`);
    const bills: HitachiBill[] = session.bills
      .filter((bill) => !resolvedLater.has(`${session.slug}:${bill.billNumberLabel}`))
      .map((bill) => {
        const resultLabel = toResultLabel(bill.resultLabel, `${session.slug} ${bill.billNumberLabel}`);
        const from =
          resultLabel === "継続審査" ? undefined : continued.get(`${bill.billNumberLabel}:${bill.title}`);
        return {
          billNumberLabel: bill.billNumberLabel,
          title: bill.title,
          resultLabel,
          decidedOn: bill.decidedOn,
          source: null,
          summary: bill.title,
          body: "",
          ...(bill.pdfUrl ? { pdfUrl: bill.pdfUrl } : {}),
          ...(from && from !== session.name ? { continuedFrom: from } : {}),
          ...(bill.titleSource ? { titleSource: bill.titleSource } : {}),
        };
      });
    return {
      slug: session.slug as `hitachi-${string}`,
      name: session.name,
      startDate: session.startDate,
      endDate: session.endDate,
      ...(session.datesSource === "known-days"
        ? { datesNote: "初日は未確認（録画のある日と議決年月日のうち、いちばん早い日）" }
        : {}),
      sourceUrl: session.sourceUrl,
      sourceTitle: session.sourceTitle,
      ...(session.resultSource ? { resultSource: session.resultSource } : {}),
      attachments: session.attachments,
      votesTranscribed: false,
      ...(session.votesNote ? { votesNote: session.votesNote } : {}),
      bills,
    };
  });
}

const withVotes = applyNewsletterVotes(
  buildHitachiSessions([
    ...(resultsH26H30.sessions as RawSession[]),
    ...(results.sessions as RawSession[]),
  ]),
  { issues: [...(votesH30 as VotesData).issues, ...(votes as VotesData).issues] }
);

/** 全議案を載せた号の表に行が無かった議案（build-csv.ts が知らせる） */
export const MISSING_IN_FULL_VOTE_TABLES: readonly string[] = withVotes.missingInFullTables;

/** サイトに載せる日立市議会の会期（古い順） */
export const HITACHI_SESSIONS: readonly HitachiSession[] = withVotes.sessions;
