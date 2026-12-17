import { PAST_TERMS } from "@/features/members/shared/data/member-terms";
import {
  ALL_MEMBER_KEYS,
  TERM_ROSTERS,
} from "@/features/members/shared/utils/term-rosters";
import { formatJapaneseEraDate } from "@/lib/utils/japanese-era";
import type {
  HitachiCommitteeDuties,
  HitachiCommitteeReferral,
  HitachiCommitteeReport,
} from "../data/hitachi-committee-reports";
import type { RosterRow } from "./past-committee-rosters";

/**
 * 日立市版の委員会ページ・委員長報告のページで使う、データの並べ方（純粋関数）。
 * データは本会議の会議録の審査報告書・委員長報告（hitachi-committee-reports.ts）と、
 * 前の任期の名簿（hitachi-member-terms.ts の committeeSelections）
 */

/** "hitachi-r7-1-teirei" → 「令和7年第1回定例会」 */
export function formatHitachiSessionKey(sessionKey: string): string {
  const m = sessionKey.match(/^hitachi-([hr])(\d+)-(\d+)-(teirei|rinji)$/);
  if (!m) return sessionKey;
  const era = m[1] === "r" ? "令和" : "平成";
  const year = m[1] === "r" && m[2] === "1" ? "元" : m[2];
  return `${era}${year}年第${m[3]}回${m[4] === "teirei" ? "定例会" : "臨時会"}`;
}

/**
 * 会期の並べる順の数（大きいほど新しい）。同じ年の第n回の臨時会と定例会は、
 * 会議録の日付がわかればそれで並べるので、ここでは臨時会を先にする
 */
export function sessionOrder(sessionKey: string): number {
  const m = sessionKey.match(/^hitachi-([hr])(\d+)-(\d+)-(teirei|rinji)$/);
  if (!m) return 0;
  const year = Number(m[2]) + (m[1] === "r" ? 2018 : 1988);
  return year * 100 + Number(m[3]) * 10 + (m[4] === "teirei" ? 5 : 0);
}

export interface CommitteeSessionView {
  sessionKey: string;
  sessionLabel: string;
  referrals: HitachiCommitteeReferral[];
  reports: HitachiCommitteeReport[];
}

/** 1つの委員会の、会期ごとの審査報告書の行と委員長報告（新しい会期から） */
export function listCommitteeSessions(
  committee: string,
  referrals: readonly HitachiCommitteeReferral[],
  reports: readonly HitachiCommitteeReport[]
): CommitteeSessionView[] {
  const byKey = new Map<string, CommitteeSessionView>();
  const get = (sessionKey: string, label?: string) => {
    let view = byKey.get(sessionKey);
    if (!view) {
      view = {
        sessionKey,
        sessionLabel: label ?? formatHitachiSessionKey(sessionKey),
        referrals: [],
        reports: [],
      };
      byKey.set(sessionKey, view);
    }
    return view;
  };
  for (const r of reports) {
    if (r.committee === committee)
      get(r.sessionKey, r.sessionName).reports.push(r);
  }
  for (const r of referrals) {
    if (r.committee === committee) get(r.sessionKey).referrals.push(r);
  }
  return [...byKey.values()].sort(
    (a, b) => sessionOrder(b.sessionKey) - sessionOrder(a.sessionKey)
  );
}

/** 1つの委員会の、いちばん新しい会期の所管事務調査一覧表 */
export function latestDuties(
  committee: string,
  duties: readonly HitachiCommitteeDuties[]
): HitachiCommitteeDuties | null {
  return (
    [...duties]
      .filter((d) => d.committee === committee)
      .sort(
        (a, b) => sessionOrder(b.sessionKey) - sessionOrder(a.sessionKey)
      )[0] ?? null
  );
}

/** 委員長報告を、新しい順（会期の新しい順、同じ会期は報告の順）に */
export function sortReportsNewestFirst(
  reports: readonly HitachiCommitteeReport[]
): HitachiCommitteeReport[] {
  return [...reports].sort((a, b) => {
    if (a.reportedOn !== b.reportedOn)
      return b.reportedOn.localeCompare(a.reportedOn);
    return reportIndex(a.id) - reportIndex(b.id);
  });
}

function reportIndex(id: string): number {
  return Number(id.match(/-(\d+)$/)?.[1] ?? 0);
}

/** 委員長報告の前後（同じ委員会の、ひとつ前・ひとつ後の報告） */
export function adjacentReports(
  report: HitachiCommitteeReport,
  reports: readonly HitachiCommitteeReport[]
): {
  older: HitachiCommitteeReport | null;
  newer: HitachiCommitteeReport | null;
} {
  const same = sortReportsNewestFirst(
    reports.filter((r) => r.committee === report.committee)
  );
  const i = same.findIndex((r) => r.id === report.id);
  return {
    newer: i > 0 ? same[i - 1] : null,
    older: i >= 0 && i < same.length - 1 ? same[i + 1] : null,
  };
}

/** 前の任期の名簿の1つの時点 */
export interface PastRosterSnapshot {
  date: string;
  heading: string;
  rows: RosterRow[];
  note: string | null;
  sources: readonly string[];
}

export interface PastRosterTerm {
  termId: string;
  termLabel: string;
  snapshots: PastRosterSnapshot[];
}

/** 議員ページのキー → 姓名（新しい任期の書き方を優先） */
const FULL_NAMES: ReadonlyMap<string, string> = (() => {
  const names = new Map<string, string>();
  for (const term of TERM_ROSTERS) {
    for (const m of term.members)
      if (!names.has(m.key)) names.set(m.key, m.fullName);
  }
  return names;
})();

function rosterRow(name: string, position: RosterRow["position"]): RosterRow {
  const key = name.replace(/[\s　]+/g, "");
  const memberKey = ALL_MEMBER_KEYS.has(key) ? key : null;
  return {
    name,
    displayName: (memberKey && FULL_NAMES.get(memberKey)) ?? name,
    memberKey,
    position,
  };
}

/**
 * 前の任期（平成23年5月〜令和5年4月）の、この委員会の名簿（任期の新しい順、任期の中は選任の新しい順）。
 * 今の任期の委員は「今の委員」に出すので入れない
 */
export function listPastRosters(committee: string): PastRosterTerm[] {
  return [...PAST_TERMS]
    .sort((a, b) => b.startsOn.localeCompare(a.startsOn))
    .flatMap((term) => {
      const snapshots = [...term.committeeSelections]
        .sort((a, b) => b.date.localeCompare(a.date))
        .flatMap((selection) => {
          const roster = selection.committees.find((c) => c.name === committee);
          if (!roster) return [];
          const rows = [
            ...(roster.chair
              ? [rosterRow(roster.chair, "委員長" as const)]
              : []),
            ...(roster.viceChair
              ? [rosterRow(roster.viceChair, "副委員長" as const)]
              : []),
            ...roster.members.map((m) => rosterRow(m, null)),
          ];
          const note =
            selection.note &&
            (!selection.noteOnlyFor ||
              selection.noteOnlyFor.includes(committee))
              ? selection.note
              : null;
          return [
            {
              date: selection.date,
              heading: selection.label,
              rows,
              note,
              sources: selection.sources,
            },
          ];
        });
      return snapshots.length > 0
        ? [{ termId: term.id, termLabel: term.label, snapshots }]
        : [];
    });
}

/** 「2026-03-24」→「令和8年3月24日」 */
export function eraDate(iso: string): string {
  return formatJapaneseEraDate(iso) ?? iso;
}
