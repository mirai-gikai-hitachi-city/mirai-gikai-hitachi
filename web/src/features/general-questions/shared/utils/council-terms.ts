import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { escapeRegExp, MUNICIPALITY } from "@mirai-gikai/shared/municipality";

/**
 * 日立市議会議員の任期。4月の一般選挙の後、5月1日から4年（4月30日まで）。
 * 出典: 日立市議会議員名簿（https://www.city.hitachi.lg.jp/gikai/shigikai/1003703.html）の
 * 「任期 令和5年5月1日〜令和9年4月30日」。前の任期は一般選挙の日（H23.4.24・H27.4.26・H31.4.21）から数えた。
 * 前の任期の始まりと終わりの日を書いた公式の資料は見つかっていない。今の任期と同じ区切り（5月1日から4年）で書いている
 * （平成23年5月からの任期の最初の本会議は平成23年5月17日の臨時会。議員の名簿 hitachi-member-terms.ts と同じ）
 */
export interface CouncilTerm {
  /** 任期の id（任期が始まった年と月。例: "2023-05"） */
  id: string;
  /** 任期が終わる年（西暦）。この年の4月30日まで */
  endYear: number;
  /** 任期の初日（YYYY-MM-DD） */
  startDate: string;
  /** 任期の最終日（YYYY-MM-DD） */
  endDate: string;
  /** 見出しに使う名前 */
  label: string;
  /** 一覧のカードなど、狭いところに使う短い名前 */
  shortLabel: string;
}

/** 新しい順 */
export const COUNCIL_TERMS: readonly CouncilTerm[] = [
  {
    id: "2023-05",
    endYear: 2027,
    startDate: "2023-05-01",
    endDate: "2027-04-30",
    label: "今の任期（令和5年5月〜）",
    shortLabel: "今の任期",
  },
  {
    id: "2019-05",
    endYear: 2023,
    startDate: "2019-05-01",
    endDate: "2023-04-30",
    label: "令和元年5月〜令和5年4月の任期",
    shortLabel: "令和元〜5年",
  },
  {
    id: "2015-05",
    endYear: 2019,
    startDate: "2015-05-01",
    endDate: "2019-04-30",
    label: "平成27年5月〜平成31年4月の任期",
    shortLabel: "平成27〜31年",
  },
  // 一般質問は平成26年第1回定例会（3月）から載せている。この任期のうち平成26年・27年の会期だけ
  {
    id: "2011-05",
    endYear: 2015,
    startDate: "2011-05-01",
    endDate: "2015-04-30",
    label: "平成23年5月〜平成27年4月の任期",
    shortLabel: "平成23〜27年",
  },
];

/** 任期の id から任期を引く。無ければ null */
export function getCouncilTermById(id: string): CouncilTerm | null {
  return COUNCIL_TERMS.find((term) => term.id === id) ?? null;
}

/** 会期キーの頭（hitachi- など）は有っても無くてもよい */
const SESSION_KEY_PATTERN = new RegExp(
  `^(?:${escapeRegExp(MUNICIPALITY.sessionKeyPrefix)}-)?([hr])(\\d+)-(\\d+)(?:-(teirei|rinji))?`
);

/**
 * 会期のキー（"hitachi-r8-3-teirei"、"h26-3" など）の元号の年を西暦にする。
 * 読めなければ null
 */
export function sessionKeyYear(sessionKey: string): number | null {
  const m = sessionKey.match(SESSION_KEY_PATTERN);
  if (!m) return null;
  const year = Number(m[2]);
  return m[1] === "r" ? 2018 + year : 1988 + year;
}

/**
 * 会期のキーから、その会期のおおよその日付を作る（任期を決めるためだけに使う）。
 * 日立市の定例会は第1回が3月、第2回が6月、第3回が9月、第4回が12月。
 * 臨時会は月が分からないので年の半ば（改選の年は、5月の臨時会が新しい任期になる）
 */
function approximateSessionDate(sessionKey: string): string | null {
  const m = sessionKey.match(SESSION_KEY_PATTERN);
  const year = sessionKeyYear(sessionKey);
  if (!m || year === null) return null;
  const month = m[4] === "rinji" ? 7 : Math.min(Number(m[3]) * 3, 12);
  return `${year}-${String(month).padStart(2, "0")}-01`;
}

/** 会期のキーが入る任期。表に無い年なら null */
export function termForSessionKey(sessionKey: string): CouncilTerm | null {
  const date = approximateSessionDate(sessionKey);
  return date === null ? null : termForDate(date);
}

/** 日付（YYYY-MM-DD）が入る任期。表に無ければ null */
export function termForDate(date: string): CouncilTerm | null {
  if (!/^\d{4}-\d{2}-\d{2}/.test(date)) return null;
  const day = date.slice(0, 10);
  return (
    COUNCIL_TERMS.find(
      (term) => term.startDate <= day && day <= term.endDate
    ) ?? null
  );
}

export interface TermGroup<T> {
  term: CouncilTerm;
  records: T[];
}

/**
 * 記録を任期ごとに分ける（新しい任期が先頭）。記録の無い任期は返さない。
 * 任期の分からない記録は入らない。任期の中の並び順は入力のまま
 */
export function groupByTerm<T>(
  records: readonly T[],
  termOf: (record: T) => CouncilTerm | null
): TermGroup<T>[] {
  const byTerm = new Map<CouncilTerm, T[]>();
  for (const record of records) {
    const term = termOf(record);
    if (!term) continue;
    const list = byTerm.get(term);
    if (list) {
      list.push(record);
    } else {
      byTerm.set(term, [record]);
    }
  }
  return COUNCIL_TERMS.flatMap((term) => {
    const list = byTerm.get(term);
    return list ? [{ term, records: list }] : [];
  });
}

/** 一般質問の記録を任期ごとに分ける（会期のキーで決める） */
export function groupQuestionsByTerm(
  records: readonly GeneralQuestionRecord[]
): TermGroup<GeneralQuestionRecord>[] {
  return groupByTerm(records, (record) => termForSessionKey(record.sessionKey));
}
