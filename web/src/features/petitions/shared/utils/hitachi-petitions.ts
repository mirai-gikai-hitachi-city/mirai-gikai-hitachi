import type { HitachiPetition } from "../data/hitachi-petitions";

export interface HitachiPetitionSessionGroup {
  session: string;
  label: string;
  petitions: HitachiPetition[];
}

export interface HitachiPetitionYearGroup {
  /** 「令和7年」「平成31年」 */
  label: string;
  /** 「請願 5件・陳情 3件」 */
  countLabel: string;
  sessions: HitachiPetitionSessionGroup[];
}

const SESSION_PATTERN = /^hitachi-(h|r)(\d+)-(\d+)-(teirei|rinji)$/;

/** 会期の slug から、年の見出しと並べる順の数を出す */
function sessionKey(slug: string): { year: string; order: number } | null {
  const m = SESSION_PATTERN.exec(slug);
  if (!m) return null;
  const isReiwa = m[1] === "r";
  const n = Number(m[2]);
  return {
    year: `${isReiwa ? "令和" : "平成"}${n === 1 && isReiwa ? "元" : n}年`,
    order:
      (n + (isReiwa ? 2018 : 1988)) * 100 + (isReiwa ? 50 : 0) + Number(m[3]),
  };
}

/** 「請願 5件・陳情 3件」（0件の種類は書かない） */
export function formatPetitionCounts(
  petitions: readonly { kind: "請願" | "陳情" }[]
): string {
  return (["請願", "陳情"] as const)
    .map(
      (kind) => [kind, petitions.filter((p) => p.kind === kind).length] as const
    )
    .filter(([, count]) => count > 0)
    .map(([kind, count]) => `${kind} ${count}件`)
    .join("・");
}

/**
 * 年ごと・会期ごとに分ける。年も会期も新しい順、会期の中は元の並び（市のページの表の順）。
 * 平成31年（4月まで）は令和元年の前に置く
 */
export function groupHitachiPetitions(
  petitions: readonly HitachiPetition[]
): HitachiPetitionYearGroup[] {
  const sessions = new Map<
    string,
    HitachiPetitionSessionGroup & { year: string; order: number }
  >();
  for (const petition of petitions) {
    const key = sessionKey(petition.session);
    if (!key) continue;
    let group = sessions.get(petition.session);
    if (!group) {
      group = {
        session: petition.session,
        label: petition.sessionLabel,
        petitions: [],
        ...key,
      };
      sessions.set(petition.session, group);
    }
    group.petitions.push(petition);
  }
  const years: HitachiPetitionYearGroup[] = [];
  for (const { year, order: _order, ...group } of [...sessions.values()].sort(
    (a, b) => b.order - a.order
  )) {
    let last = years.at(-1);
    if (!last || last.label !== year) {
      last = { label: year, countLabel: "", sessions: [] };
      years.push(last);
    }
    last.sessions.push(group);
  }
  for (const year of years) {
    year.countLabel = formatPetitionCounts(
      year.sessions.flatMap((s) => s.petitions)
    );
  }
  return years;
}
