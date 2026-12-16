/**
 * 日立市議会の請願・陳情（hitachi/data/petitions.json）に、議会だよりの「議員の賛否」の表（data/votes.json）の
 * 議員ごとの○●を添えて、web の静的データに書き出す。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:build-petitions
 *   書き出したあと、web で整形する: pnpm exec biome format --write src/features/petitions/shared/data/hitachi-petitions.ts
 *
 * 確かめること（1つでも外れたらエラーにして書き出さない）:
 * - vote の号・行が votes.json にあり、○●の数が議員の数と合う
 * - 採択なら○が●より多い、不採択なら●が○より多い、継続審査なら紙面の行も継続審査
 */
import fs from "node:fs";
import path from "node:path";

const PETITIONS_FILE = path.join(import.meta.dirname, "data/petitions.json");
const VOTES_FILES = ["data/votes-h30.json", "data/votes.json"].map((f) => path.join(import.meta.dirname, f));
const OUT = path.join(import.meta.dirname, "../../../web/src/features/petitions/shared/data/hitachi-petitions.ts");

export interface PetitionSeed {
  session: string;
  receivedOn: string | null;
  number: number | null;
  kind: "請願" | "陳情";
  title: string;
  result: string;
  documentUrl: string | null;
  /** city: 市の「請願等審議結果」の表、minutes: 本会議の会議録（市のページに無い年） */
  sourceKind: "city" | "minutes";
  sourceUrl: string;
  sourceUpdated: string | null;
  /** 付託された委員会（会議録から読んだもの。市のページの分は null） */
  committee: string | null;
  vote: { issue: number; label: string } | null;
}

interface VotesTable {
  session: string;
  kind: string;
  members: { name: string; faction: string }[];
  rows: { label: string; marks: string | null; text?: string }[];
}

export interface VotesIssueLite {
  issue: number;
  pageUrl: string;
  tables: VotesTable[];
}

export interface PetitionVoteMember {
  name: string;
  faction: string;
}

export interface PetitionVote {
  /** 議会だよりの号と、号のページ */
  issue: number;
  issueUrl: string;
  /** 採択に賛成（○） */
  yes: PetitionVoteMember[];
  /** 採択に反対（●） */
  no: PetitionVoteMember[];
  /** 欠席・除斥（紙面の印のまま） */
  others: (PetitionVoteMember & { mark: string })[];
}

export interface HitachiPetition extends Omit<PetitionSeed, "vote"> {
  id: string;
  sessionLabel: string;
  vote: PetitionVote | null;
}

const SESSION_PATTERN = /^hitachi-(h|r)(\d+)-(\d+)-(teirei|rinji)$/;

/** 「hitachi-r1-3-teirei」→「令和元年第3回定例会」 */
export function formatSessionLabel(slug: string): string {
  const m = SESSION_PATTERN.exec(slug);
  if (!m) return slug;
  const era = m[1] === "h" ? "平成" : "令和";
  const year = m[2] === "1" ? "元" : m[2];
  return `${era}${year}年第${m[3]}回${m[4] === "teirei" ? "定例会" : "臨時会"}`;
}

/** 紙面の行から、議員ごとの印を分ける（純粋関数）。印の数が議員の数と合わなければ problems に入れる */
export function readVoteRow(
  table: VotesTable,
  label: string,
  where: string,
  problems: string[]
): { row: VotesTable["rows"][number]; vote: Omit<PetitionVote, "issue" | "issueUrl"> | null } | null {
  const row = table.rows.find((r) => r.label === label);
  if (!row) {
    problems.push(`${where}：紙面に「${label}」の行がありません`);
    return null;
  }
  if (!row.marks) return { row, vote: null };
  const marks = [...row.marks];
  if (marks.length !== table.members.length) {
    problems.push(`${where}：印の数（${marks.length}）が議員の数（${table.members.length}）と合いません`);
    return null;
  }
  const vote: Omit<PetitionVote, "issue" | "issueUrl"> = { yes: [], no: [], others: [] };
  marks.forEach((mark, i) => {
    const member = table.members[i];
    if (mark === "○") vote.yes.push(member);
    else if (mark === "●") vote.no.push(member);
    // 「－」は採決に加わらない議長なので載せない
    else if (mark !== "－") vote.others.push({ ...member, mark });
  });
  return { row, vote };
}

/** 請願・陳情に賛否を添え、審議結果と食い違わないか確かめる（純粋関数） */
export function buildPetitions(
  seeds: readonly PetitionSeed[],
  issues: readonly VotesIssueLite[]
): { petitions: HitachiPetition[]; problems: string[] } {
  const problems: string[] = [];
  const countBySession = new Map<string, number>();
  const petitions = seeds.map((seed) => {
    const index = (countBySession.get(seed.session) ?? 0) + 1;
    countBySession.set(seed.session, index);
    const where = `${formatSessionLabel(seed.session)}「${seed.title.slice(0, 20)}…」`;
    let vote: PetitionVote | null = null;
    if (seed.vote) {
      const issue = issues.find((i) => i.issue === seed.vote?.issue);
      // ふつうは「請願・陳情」の表。第220集（令和3年第4回定例会）のように、議案と同じ表（議案等）に
      // 「請願8」の行で載っている号もある
      const table =
        issue?.tables.find((t) => t.kind === "請願・陳情" && t.session === seed.session) ??
        issue?.tables.find(
          (t) => t.session === seed.session && t.rows.some((r) => r.label === seed.vote?.label)
        );
      if (!issue || !table) {
        problems.push(`${where}：第${seed.vote.issue}集にこの会期の請願・陳情の表がありません`);
      } else {
        const read = readVoteRow(table, seed.vote.label, where, problems);
        if (read?.vote) {
          vote = { issue: issue.issue, issueUrl: issue.pageUrl, ...read.vote };
          const { yes, no } = read.vote;
          if (seed.result === "採択" && !(yes.length > no.length)) problems.push(`${where}：採択なのに○が多くありません`);
          if (seed.result === "不採択" && !(no.length > yes.length)) problems.push(`${where}：不採択なのに●が多くありません`);
          if (seed.result === "継続審査") problems.push(`${where}：継続審査なのに紙面に○●があります`);
        } else if (read && !/継続/.test(read.row.text ?? "")) {
          problems.push(`${where}：紙面の行に○●も継続審査もありません`);
        } else if (read && seed.result !== "継続審査") {
          problems.push(`${where}：紙面は継続審査なのに、結果が「${seed.result}」です`);
        }
      }
    }
    const { vote: _ref, ...rest } = seed;
    return {
      id: `${seed.session}-${index}`,
      sessionLabel: formatSessionLabel(seed.session),
      ...rest,
      vote,
    };
  });
  return { petitions, problems };
}

function main() {
  const seedJson = JSON.parse(fs.readFileSync(PETITIONS_FILE, "utf-8")) as {
    sourceIndexUrl: string;
    fetchedOn: string;
    petitions: PetitionSeed[];
  };
  const issues = VOTES_FILES.flatMap((file) => {
    const json = JSON.parse(fs.readFileSync(file, "utf-8")) as { issues: VotesIssueLite[] } | VotesIssueLite[];
    return Array.isArray(json) ? json : json.issues;
  });
  const { petitions, problems } = buildPetitions(seedJson.petitions, issues);
  if (problems.length > 0) {
    console.error(`直すもの（${problems.length}件）。書き出していません`);
    for (const p of problems) console.error(`- ${p}`);
    process.exit(1);
  }
  const out = `/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:build-petitions
 * 日立市議会の請願・陳情（元データ: packages/seed/hitachi/data/petitions.json）。
 * 件名・受理年月日・審議結果は市の「請願等審議結果」の表のまま（${seedJson.fetchedOn} に写した）。
 * 市のページに無い年（平成26〜30年・令和3年など）は、本会議の会議録（委員長の審査報告書と本会議の採決）から写した。
 * 提出者の氏名は写していない。
 * vote は議会だよりの「議員の賛否」の表（data/votes.json）の○●。採択・不採択と○●の数が合うことを確かめてある
 */

export interface PetitionVoteMember {
  name: string;
  faction: string;
}

export interface HitachiPetition {
  id: string;
  /** 会期の slug（hitachi-r7-3-teirei など） */
  session: string;
  sessionLabel: string;
  /** 受理年月日（市のページの書き方のまま）。令和8年のページは受理番号だけ */
  receivedOn: string | null;
  number: number | null;
  kind: "請願" | "陳情";
  title: string;
  /** 審議結果（市のページのまま） */
  result: string;
  /** 請願書・陳情書の PDF（市のページ）。令和2年第3回より前は無い */
  documentUrl: string | null;
  /** city: 市の「請願等審議結果」の表、minutes: 本会議の会議録（市のページに無い年） */
  sourceKind: "city" | "minutes";
  sourceUrl: string;
  sourceUpdated: string | null;
  /** 付託された委員会（会議録から読んだもの） */
  committee: string | null;
  vote: {
    issue: number;
    issueUrl: string;
    yes: PetitionVoteMember[];
    no: PetitionVoteMember[];
    others: (PetitionVoteMember & { mark: string })[];
  } | null;
}

/** 市の「請願等審議結果」の目次 */
export const HITACHI_PETITION_SOURCE_URL = ${JSON.stringify(seedJson.sourceIndexUrl)};

/** 市のページの表の順（会期の新しい順、会期の中は表の上から） */
export const HITACHI_PETITIONS: readonly HitachiPetition[] = ${JSON.stringify(petitions, null, 2)};
`;
  fs.writeFileSync(OUT, out, "utf-8");
  console.log(`書き出し: ${OUT}（${petitions.length}件、賛否あり ${petitions.filter((p) => p.vote).length}件）`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  main();
}
