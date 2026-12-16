import type { SessionArchiveItem } from "@/features/diet-sessions/server/loaders/get-session-archive";
import type { SessionResultsSummary } from "@/features/diet-sessions/shared/utils/session-summary";

/**
 * 議員ごとの賛否の記録が始まった日。日立市議会だよりは第204集（平成30年第1回定例会の分）から
 * 「議員の賛否」の表を載せている。第187〜203集（平成26年〜平成29年の会期の分）には表が無い
 * （packages/seed/hitachi/votes.ts の調べ）。任期の区切り（5月1日）との前後を比べるためだけに使うので、年の初めにしている
 */
export const SPLIT_VOTE_RECORDS_FROM = "2018-01-01";

/**
 * このサイトに載せている会期・議案・一般質問の始まり。日立市のデータは平成26年第1回定例会（平成26年3月）から
 * （packages/seed/hitachi の会期と、一般質問の hitachi-general-questions-h26-h30.ts）
 */
export const RECORDS_FROM = "2014-01-01";

/** 任期の初めが、載せているデータの始まりより前か（任期の途中からしかデータが無いか） */
export function startsBeforeRecords(term: { startsOn: string }): boolean {
  return term.startsOn < RECORDS_FROM;
}

/** 任期の中で、賛否の記録がどこまであるか */
export type SplitVoteCoverage = "none" | "partial" | "full";

export function splitVoteCoverage(term: {
  startsOn: string;
  endsOn: string;
}): SplitVoteCoverage {
  if (term.endsOn < SPLIT_VOTE_RECORDS_FROM) return "none";
  return term.startsOn < SPLIT_VOTE_RECORDS_FROM ? "partial" : "full";
}

export interface TermOverviewBase {
  /** その任期の会期（開始日の新しい順） */
  sessions: SessionArchiveItem[];
  /** 定例会の数（臨時会などを除く） */
  regularSessionCount: number;
  /** 会期の議決の結果を足し合わせたもの */
  summary: SessionResultsSummary;
  splitVoteCoverage: SplitVoteCoverage;
}

/** 任期の会期の議案の数を足し合わせる */
export function sumTermResults(
  term: { startsOn: string; endsOn: string },
  sessions: SessionArchiveItem[]
): TermOverviewBase {
  const summary: SessionResultsSummary = {
    total: 0,
    passed: 0,
    rejected: 0,
    other: 0,
    splitCount: 0,
  };
  for (const { summary: s } of sessions) {
    summary.total += s.total;
    summary.passed += s.passed;
    summary.rejected += s.rejected;
    summary.other += s.other;
    summary.splitCount += s.splitCount;
  }
  return {
    sessions,
    regularSessionCount: sessions.filter((item) =>
      item.session.name.includes("定例会")
    ).length,
    summary,
    splitVoteCoverage: splitVoteCoverage(term),
  };
}
