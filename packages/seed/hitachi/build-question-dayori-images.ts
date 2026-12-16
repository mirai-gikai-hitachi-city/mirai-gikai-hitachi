/**
 * 議会だより第187〜216集・第220集の一般質問のページ（問と答）を、紙面の画像から目で読んで写したもの
 * （hitachi/data/dayori-qa/<号>.json）を確かめて、web の静的データに書き出す。
 *
 * これらの号の PDF には文字が無い（画像だけ）ため、scrape-question-dayori.ts（PDF の文字から読む）では写せない。
 * 第217集から後の号でも、段組みの並びが崩れて scrape-question-dayori.ts が「問と答の形になっていない」とした人は、
 * 紙面の画像で並びを確かめ、字は PDF の文字と突き合わせて写し、ここに入れている（第218・219・223・225・233・234・235・237・239集）。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:build-question-dayori-images
 *   書き出したあと、web で整形する: pnpm exec biome format --write src/features/general-questions/shared/data/hitachi-general-questions-dayori-images.ts
 *
 * 確かめること（1つでも外れたらエラーにして書き出さない）:
 * - recordId が一般質問・会派代表質問の記録にある。同じ recordId が2回出てこない
 * - 問から始まり、答が1つ以上ある。文が空でない
 */
import fs from "node:fs";
import path from "node:path";
import type { GeneralQuestionRecord, QuestionDayoriSummary } from "@mirai-gikai/shared/council/types";

const DATA_DIR = path.join(import.meta.dirname, "data/dayori-qa");
const NEWSLETTER_FILES = ["data/newsletters-h26-h30.json", "data/newsletters.json"].map((f) =>
  path.join(import.meta.dirname, f)
);
const OUT = path.join(
  import.meta.dirname,
  "../../../web/src/features/general-questions/shared/data/hitachi-general-questions-dayori-images.ts"
);

export interface DayoriQaPerson {
  recordId: string;
  name: string;
  page: number;
  entries: { kind: "問" | "答"; speaker: string; text: string }[];
  otherQuestions?: string[];
  uncertain?: string[];
}

export interface DayoriQaIssue {
  issue: number;
  sessionSlug: string | null;
  people: DayoriQaPerson[];
  notMatched?: { name: string; reason: string }[];
}

/** 1人分の形を確かめる。問題があれば理由の一覧を返す */
export function checkPerson(person: DayoriQaPerson): string[] {
  const problems: string[] = [];
  if (person.entries.length < 2) problems.push("問と答がそろっていない");
  if (person.entries[0]?.kind !== "問") problems.push("問から始まっていない");
  if (!person.entries.some((e) => e.kind === "答")) problems.push("答が無い");
  if (person.entries.some((e) => e.text.trim() === "" || e.speaker.trim() === "")) problems.push("空の文・印がある");
  if (!Number.isInteger(person.page) || person.page <= 0) problems.push("ページ番号が無い");
  return problems;
}

/** 写した号のデータを、記録の id ごとの要約にする（純粋関数） */
export function buildImageSummaries(
  issues: readonly DayoriQaIssue[],
  recordIds: ReadonlySet<string>,
  pageUrlByIssue: ReadonlyMap<number, string>
): { summaries: Record<string, QuestionDayoriSummary>; done: string[]; problems: string[] } {
  const summaries: Record<string, QuestionDayoriSummary> = {};
  const done: string[] = [];
  const problems: string[] = [];
  for (const issue of [...issues].sort((a, b) => b.issue - a.issue)) {
    const url = pageUrlByIssue.get(issue.issue);
    if (!url) problems.push(`第${issue.issue}集：号のページの URL がありません`);
    for (const person of issue.people) {
      const where = `第${issue.issue}集 ${person.name}（${person.recordId}）`;
      if (!recordIds.has(person.recordId)) problems.push(`${where}：一般質問の記録にありません`);
      if (summaries[person.recordId]) problems.push(`${where}：同じ記録が2回出てきます`);
      for (const p of checkPerson(person)) problems.push(`${where}：${p}`);
      summaries[person.recordId] = {
        issue: issue.issue,
        page: person.page,
        url: url ?? "",
        entries: person.entries.map((e) => ({ kind: e.kind, speaker: e.speaker, text: e.text })),
      };
    }
    if (issue.people.length > 0) done.push(`第${issue.issue}集（${issue.sessionSlug}）${issue.people.length}人`);
  }
  return { summaries, done, problems };
}

async function main() {
  const issues: DayoriQaIssue[] = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^\d+\.json$/.test(f))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), "utf-8")) as DayoriQaIssue);
  const pageUrlByIssue = new Map<number, string>();
  for (const file of NEWSLETTER_FILES) {
    type Issue = { issue: number; pageUrl: string };
    const json = JSON.parse(fs.readFileSync(file, "utf-8")) as { issues: Issue[] } | Issue[];
    for (const i of Array.isArray(json) ? json : json.issues) pageUrlByIssue.set(i.issue, i.pageUrl);
  }
  const mod = await import("../../../web/src/features/general-questions/shared/data/hitachi-general-questions");
  const all: readonly GeneralQuestionRecord[] =
    mod.HITACHI_GENERAL_QUESTIONS ?? (mod as unknown as { default: typeof mod }).default.HITACHI_GENERAL_QUESTIONS;
  const { summaries, done, problems } = buildImageSummaries(issues, new Set(all.map((r) => r.id)), pageUrlByIssue);
  if (problems.length > 0) {
    console.error(`直すもの（${problems.length}件）。書き出していません`);
    for (const p of problems) console.error(`- ${p}`);
    process.exit(1);
  }
  const uncertain = issues.flatMap((i) => i.people.flatMap((p) => (p.uncertain ?? []).map((u) => `第${i.issue}集 ${p.name}：${u}`)));
  const notMatched = issues.flatMap((i) => (i.notMatched ?? []).map((n) => `第${i.issue}集 ${n.name}：${n.reason}`));

  const header = `/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:build-question-dayori-images
 * 日立市議会だよりの一般質問のページ（議員ごとの「問」「答」）を、紙面の画像から目で読んで紙面どおりに写したもの
 * （元データ: packages/seed/hitachi/data/dayori-qa/<号>.json）。第187〜216集・第220集の PDF は文字が無く画像だけのため。
 * 第217集から後で PDF の文字の並びが崩れて読めなかった人も、紙面の画像で並びを確かめ、字は PDF の文字と突き合わせて写している。
 * キーは一般質問の記録の id（hitachi-general-questions.ts）。
 * - 議会（議会だより編集）がまとめた要約で、AI による要約ではない
 * - 読めない字は推測で埋めず「〓」にしている
 * - 写した号: ${done.join("、")}
 */
import type { QuestionDayoriSummary } from "@mirai-gikai/shared/council/types";

export const HITACHI_DAYORI_IMAGE_QUESTION_SUMMARIES: Readonly<
  Record<string, QuestionDayoriSummary>
> = ${JSON.stringify(summaries, null, 2)};
`;
  fs.writeFileSync(OUT, header, "utf-8");
  console.log(`書き出し: ${OUT}（${Object.keys(summaries).length}人）`);
  for (const d of done) console.log(`- ${d}`);
  if (uncertain.length > 0) {
    console.log(`\n自信のない字（${uncertain.length}件）`);
    for (const u of uncertain) console.log(`- ${u}`);
  }
  if (notMatched.length > 0) {
    console.log(`\n写していない人（${notMatched.length}件）`);
    for (const n of notMatched) console.log(`- ${n}`);
  }
  process.exit(0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
