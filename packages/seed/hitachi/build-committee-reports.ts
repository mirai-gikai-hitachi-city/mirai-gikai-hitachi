/**
 * 日立市議会の委員長報告・審査報告書・所管事務調査一覧表（hitachi/data/committee-reports.json。
 * scrape-committee-reports.ts が会議録から読んだもの）を確かめて、web の静的データに書き出す。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:build-committee-reports
 *   書き出したあと、web で整形する: pnpm exec biome format --write src/features/committees/shared/data/hitachi-committee-reports.ts
 *
 * 確かめること（1つでも外れたらエラーにして書き出さない）:
 * - sessionKey が既存の会期（hitachi/sessions.ts の HITACHI_SESSIONS）にあり、sessionName が会期の名前と同じ
 * - committee が「委員会」で終わる。報告の paragraphs が空でなく、報告した日が会期の中
 * - id が `${sessionKey}-${連番}` で、会期の中で 1,2,3… と続く
 * - 表の行の番号・件名・結果が空でなく、題が委員会の名前で始まる。所管事務調査の項目が空でない
 * - 定例会（会議録が公開されているもの）には、どれも委員長報告と審査報告書の行がある
 */
import fs from "node:fs";
import path from "node:path";
import type {
  CommitteeDutiesRecord,
  CommitteeReferralRecord,
  CommitteeReportRecord,
  CommitteeReportsJson,
} from "./scrape-committee-reports";
import { HITACHI_SESSIONS } from "./sessions";

const IN = path.join(import.meta.dirname, "data/committee-reports.json");
const OUT = path.join(
  import.meta.dirname,
  "../../../web/src/features/committees/shared/data/hitachi-committee-reports.ts"
);
const MINUTES_BASE = "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/";

/** 読み取りの範囲・注記（web で表示する） */
export const NOTE =
  "日立市議会の委員会の会議録は公開されていないため、本会議の会議録（平成26年第1回定例会〜令和8年第3回定例会と、その間の臨時会）に載っている委員長（副委員長）の報告と、審査報告書・継続審査申出書の表、所管事務調査一覧表を写しています。" +
  "審査報告書の表は、令和7年第1回定例会からは会議録の「資料」、それより前は委員長報告の日の本文に載っているものです。" +
  "所管事務調査一覧表は会議録の「資料」（令和2年から）と「〔上程議案等〕」（平成27〜31年）に載っている会期の分だけで、平成26年の会期と載っていない会期はありません。" +
  "令和8年第4回定例会は会議録がまだ公開されていません。" +
  "文は会議録のままで、要約や言い換えはしていません（表の件名・結果は、折り返しをつなぐために空白を詰めています）。請願・陳情の提出者の住所・氏名は載せていません。";

const SUBJECTS = new Set(["議案", "請願・陳情", "そのほか"]);
const NUMBER_PATTERN = /^(議案第\d+号|受理番号\d+|[（(][^）)]+[）)]受理番号\d+|報告第\d+号|認定第\d+号)$/;

/**
 * 会議録の表で番号の欄がほかと違う形のもの（会議録のまま載せる。確かめたもの）
 * - 平成30年第4回定例会の教育福祉委員会議案審査報告書は「議案第８９条」と書いてある（日立市母子療育ホームの指定管理者の指定について）
 */
const KNOWN_ODD_NUMBERS = new Set(["hitachi-h30-4-teirei:教育福祉委員会:議案第89条"]);

export function validate(data: CommitteeReportsJson): string[] {
  const problems: string[] = [];
  const sessions = new Map(HITACHI_SESSIONS.map((s) => [s.slug as string, s]));
  const checkSession = (where: string, key: string, name?: string) => {
    const s = sessions.get(key);
    if (!s) {
      problems.push(`${where}：会期 ${key} が既存の会期にありません`);
      return null;
    }
    if (name !== undefined && name !== s.name) problems.push(`${where}：会期の名前「${name}」が既存の「${s.name}」と違います`);
    return s;
  };

  const countBySession = new Map<string, number>();
  for (const r of data.reports) {
    const where = `報告 ${r.id}`;
    const s = checkSession(where, r.sessionKey, r.sessionName);
    const n = (countBySession.get(r.sessionKey) ?? 0) + 1;
    countBySession.set(r.sessionKey, n);
    if (r.id !== `${r.sessionKey}-${n}`) problems.push(`${where}：id が ${r.sessionKey}-${n} ではありません`);
    if (!/^.+委員会$/.test(r.committee)) problems.push(`${where}：委員会の名前「${r.committee}」が「委員会」で終わりません`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.reportedOn)) problems.push(`${where}：日付「${r.reportedOn}」の形が違います`);
    if (s && (r.reportedOn < s.startDate || r.reportedOn > s.endDate)) problems.push(`${where}：報告の日 ${r.reportedOn} が会期（${s.startDate}〜${s.endDate}）の外です`);
    if (!r.speaker || /[\s　]/.test(r.speaker)) problems.push(`${where}：報告した人「${r.speaker}」が空か、空白を含みます`);
    if (r.speakerTitle !== "委員長" && r.speakerTitle !== "副委員長") problems.push(`${where}：肩書「${r.speakerTitle}」`);
    if (!SUBJECTS.has(r.subject)) problems.push(`${where}：subject「${r.subject}」`);
    if (r.paragraphs.length === 0 || r.paragraphs.some((p) => p.trim() === "")) problems.push(`${where}：本文の段落が空です`);
    if (r.paragraphs.some((p) => /◇登壇◇/.test(p))) problems.push(`${where}：本文に「◇登壇◇」が残っています`);
    if (r.voteSentences.some((v) => !r.paragraphs.some((p) => p.includes(v)))) problems.push(`${where}：採決の文が本文に見当たりません`);
    if (!r.minutesUrl.startsWith(MINUTES_BASE)) problems.push(`${where}：会議録の URL が違います`);
  }
  const ids = data.reports.map((r) => r.id);
  if (new Set(ids).size !== ids.length) problems.push("報告の id が重なっています");

  data.referrals.forEach((r, i) => {
    const where = `表の行 ${i + 1}（${r.sessionKey} ${r.documentTitle} ${r.number}）`;
    checkSession(where, r.sessionKey);
    if (!/^.+委員会$/.test(r.committee)) problems.push(`${where}：委員会の名前「${r.committee}」が「委員会」で終わりません`);
    if (!r.documentTitle.startsWith(r.committee)) problems.push(`${where}：題が委員会の名前で始まりません`);
    if (!/(報告書|申出書)$/.test(r.documentTitle)) problems.push(`${where}：題が「報告書」「申出書」で終わりません`);
    if (!NUMBER_PATTERN.test(r.number) && !KNOWN_ODD_NUMBERS.has(`${r.sessionKey}:${r.committee}:${r.number}`)) problems.push(`${where}：番号の形が違います`);
    if (!r.title || !r.result || /[\s　]/.test(r.title + r.result + (r.note ?? ""))) problems.push(`${where}：件名・結果が空か、空白が残っています`);
    if (r.note === "") problems.push(`${where}：摘要が空文字です（null にする）`);
    if (!r.sourceUrl.startsWith(MINUTES_BASE)) problems.push(`${where}：会議録の URL が違います`);
  });

  const dutyKeys = new Set<string>();
  for (const d of data.duties) {
    const where = `所管事務調査 ${d.sessionKey} ${d.committee}`;
    checkSession(where, d.sessionKey);
    if (!/^.+委員会$/.test(d.committee)) problems.push(`${where}：委員会の名前が「委員会」で終わりません`);
    if (d.items.length === 0 || d.items.some((x) => x.trim() === "" || /^[（(]\s*\d/.test(x))) problems.push(`${where}：項目が空か、番号が残っています`);
    const key = `${d.sessionKey}:${d.committee}`;
    if (dutyKeys.has(key)) problems.push(`${where}：同じ会期・委員会が2つあります`);
    dutyKeys.add(key);
    if (!d.sourceUrl.startsWith(MINUTES_BASE)) problems.push(`${where}：会議録の URL が違います`);
  }

  // 会議録が公開されている定例会には、委員長報告と審査報告書がある
  for (const s of data.sessions) {
    if (!s.sessionKey.endsWith("-teirei") || s.documents.length === 0) continue;
    if (s.reports === 0) problems.push(`${s.sessionName}：委員長報告が1つもありません`);
    if (s.referrals === 0) problems.push(`${s.sessionName}：審査報告書の行が1つもありません`);
  }
  return problems;
}

function render(data: CommitteeReportsJson): string {
  const reports: CommitteeReportRecord[] = data.reports;
  const referrals: CommitteeReferralRecord[] = data.referrals;
  const duties: CommitteeDutiesRecord[] = data.duties;
  return `/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:scrape-committee-reports（会議録を読む）
 *               pnpm --filter @mirai-gikai/seed hitachi:build-committee-reports（確かめて書き出す）
 * 出典: 日立市議会会議録 ${MINUTES_BASE}
 *       本会議の会議録の委員長（副委員長）報告、審査報告書・継続審査申出書の表、所管事務調査一覧表
 *       （元データ: packages/seed/hitachi/data/committee-reports.json、${data.generatedOn} 取得）
 * 委員長報告 ${reports.length}件・審査報告書の行 ${referrals.length}件・所管事務調査 ${duties.length}件（${new Set(data.sessions.filter((s) => s.documents.length > 0).map((s) => s.sessionKey)).size}会期）
 * 字は会議録のまま。要約・言い換えはしていない。請願・陳情の提出者の住所・氏名は写していない
 */

/** 委員長（または副委員長）の本会議での報告 1回分 */
export interface HitachiCommitteeReport {
  /** \`\${sessionKey}-\${連番}\`（会期の中で報告の順に 1,2,3…） */
  id: string;
  sessionKey: string;
  sessionName: string;
  /** 委員会の名前（会議録の「総務産業委員長」→「総務産業委員会」。特別委員会は「○○特別委員会」） */
  committee: string;
  /** 報告した本会議の日 YYYY-MM-DD */
  reportedOn: string;
  /** 報告した人（空白なし、会議録の字のまま）と肩書（「委員長」「副委員長」） */
  speaker: string;
  speakerTitle: "委員長" | "副委員長";
  /** 何についての報告か（委員長報告の前の議長の言葉や本文から：議案／請願・陳情／そのほか（閉会中の調査など）） */
  subject: "議案" | "請願・陳情" | "そのほか";
  /** 本文。「◇登壇◇」と名乗り（「総務産業委員長の下山田幹子です。」）を除いた段落の並び。字は会議録のまま */
  paragraphs: string[];
  /** 本文の中の「全会一致」「賛成多数」などの採決の言葉を、文のまま抜き出したもの（無ければ空） */
  voteSentences: string[];
  /** その日の本文の会議録の URL */
  minutesUrl: string;
}

/** 審査報告書・継続審査申出書の表の1行 */
export interface HitachiCommitteeReferral {
  sessionKey: string;
  committee: string;
  /** 表の題（例「総務産業委員会議案審査報告書」「教育福祉委員会請願（陳情）審査報告書」「環境建設委員会請願（陳情）継続審査申出書」） */
  documentTitle: string;
  /** 事件番号・受理番号の欄のまま（例「議案第3号」「受理番号7」。数字は半角） */
  number: string;
  /** 件名（罫線の表の折り返しを空白なしでつなぐ。予算の「中　第１条…」の内訳の行は「／」で区切ってつなぐ） */
  title: string;
  /** 審査結果の欄（空白を詰める。例「原案可決」「採択」「継続審査」） */
  result: string;
  /** 摘要の欄（空白を詰める。無ければ null） */
  note: string | null;
  /** 表が載っている会議録（資料、または委員長報告の日の本文）の URL */
  sourceUrl: string;
}

/** 所管事務調査一覧表（会期ごと・委員会ごと） */
export interface HitachiCommitteeDuties {
  sessionKey: string;
  committee: string;
  /** 「(1)」の番号を外し、折り返しをつないだもの */
  items: string[];
  sourceUrl: string;
}

/** 読み取りの範囲・注記 */
export const HITACHI_COMMITTEE_REPORTS_NOTE = ${JSON.stringify(NOTE)};

/** 会期の古い順、会期の中は報告の順 */
export const HITACHI_COMMITTEE_REPORTS: readonly HitachiCommitteeReport[] = ${JSON.stringify(reports, null, 2)};

/** 会期の古い順、会期の中は会議録に載っている順 */
export const HITACHI_COMMITTEE_REFERRALS: readonly HitachiCommitteeReferral[] = ${JSON.stringify(referrals, null, 2)};

/** 所管事務調査一覧表が会議録に載っている会期の分（会期の古い順） */
export const HITACHI_COMMITTEE_DUTIES: readonly HitachiCommitteeDuties[] = ${JSON.stringify(duties, null, 2)};
`;
}

function main() {
  const data = JSON.parse(fs.readFileSync(IN, "utf-8")) as CommitteeReportsJson;
  const problems = validate(data);
  if (problems.length > 0) {
    console.error(`直すもの（${problems.length}件）。書き出していません`);
    for (const p of problems) console.error(`- ${p}`);
    process.exit(1);
  }
  fs.writeFileSync(OUT, render(data), "utf-8");
  console.log(`書き出し: ${OUT}`);
  console.log(`委員長報告 ${data.reports.length}件・審査報告書の行 ${data.referrals.length}件・所管事務調査 ${data.duties.length}件`);
  if (data.problems.length > 0) console.log(`（会議録を読んだときの「確認が要るもの」${data.problems.length}件は committee-reports.json の problems）`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  main();
}
