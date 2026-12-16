/**
 * 日立市議会だよりの「議員の賛否」（hitachi/data/votes.json）を、会期の議案に付ける（純粋関数）。
 *
 * ## 議会だよりの載せ方（第187〜240集で確かめた）
 * - 第187〜203集（平成26年第1回定例会〜平成29年第4回定例会）: 「議員の賛否」の表が無い。
 *   全会一致の記載も無いので、これらの会期は「まだ載せていません」（理由は会期の votesNote）
 * - 第204集（平成30年第1回定例会）〜第207集: すべての議案の賛否を表に載せている（votes-h30.json）
 * - 第208集（平成31年第1回定例会）〜第216集（令和2年第1回臨時会・第4回定例会）:
 *   すべての議案の賛否を表に載せている（番号だけで件名は無い）
 * - 第217集（令和3年第1回臨時会・第1回定例会）から: 賛否の分かれた議案だけを載せ、
 *   「記載のない議案等については、全員が賛成となりました」などと書いている。
 *   表の無い号は「提出された議案等は、全て全会一致で可決…となりました」と書いている
 *
 * ## 付け方
 * - 表の行は、その表の会期（votes.json の session）の議案に、番号で対応させる（表に件名が無いため）。
 *   番号の無い議案・会期に無い番号はエラーにする
 * - 「全員が賛成」の文がかかる会期（unanimous.sessions）と、全議案を載せた号の会期は votesTranscribed: true。
 *   それ以外の会期（例: 第221集の表は「第1回定例会」の議案だけが対象で、令和4年第1回臨時会にはかからない）は
 *   votesTranscribed: false のまま、理由を votesNote に入れる
 * - 欠席した議員は、表に列が無い号がある（注記だけで知らせている）。列のある議員だけを載せ、注記をそのまま添える
 */
import type { HitachiBill, HitachiSession, NewsletterVote, VoteMark, VoteMember } from "./types";

export interface VotesRow {
  /** 番号欄のとおり（全角数字は半角にした） */
  label: string;
  /** 1列1文字。紙面に記号が無い行（継続審査など）は null */
  marks: string | null;
  text?: string;
}

export interface VotesTable {
  session: string;
  heading: string | null;
  kind: "議案" | "請願・陳情" | "議案等";
  members: VoteMember[];
  rows: VotesRow[];
}

export interface VotesIssue {
  issue: number;
  pageUrl: string;
  pdfUrl: string;
  page: number;
  format: "all" | "split";
  legend: string | null;
  notes: string[];
  unanimous: { note: string; sessions: string[] } | null;
  /** 号に載っている会期のうち、「全員が賛成」の文がかからない会期と、その理由 */
  notCovered?: { session: string; reason: string }[];
  /**
   * 号の「全員が賛成」の文はかからないが、会議録で全員賛成を確かめた会期。
   * 例: 令和4年第1回臨時会（第221集の表は第1回定例会だけが対象）は、会議録に「賛成全員であります」とある
   */
  unanimousByMinutes?: { session: string; minutesUrl: string; quote: string }[];
  tables: VotesTable[];
}

export interface VotesData {
  issues: VotesIssue[];
}

const VOTE_MARKS: ReadonlySet<string> = new Set<VoteMark>(["○", "●", "欠", "除", "－"]);

/**
 * 番号欄の文字から議案の番号を取り出す。請願・陳情の行は null。
 * 例: "1" → [1] / "議案82" → [82] / "議案第3号" → [3] / "第64号" → [64] / "103〜128（※2）" → [103, …, 128]
 */
export function parseBillNumbers(label: string, kind: VotesTable["kind"]): number[] | null {
  if (kind === "請願・陳情") return null;
  const text = label.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/\s+/g, "");
  if (/請願|陳情/.test(text)) return null;
  const range = text.match(/^(\d+)[〜～~](\d+)(?:（※\d+）)?$/);
  if (range) {
    const from = Number(range[1]);
    const to = Number(range[2]);
    if (to < from) throw new Error(`番号の範囲が逆です: ${label}`);
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
  }
  const single = text.match(/^(?:議案)?(?:第)?(\d+)(?:号)?(?:（※\d+）)?$/);
  if (single) return [Number(single[1])];
  throw new Error(`番号欄が読めません: ${label}`);
}

/** 記号の並びを1人1つの配列にする。知らない記号はエラー */
export function parseMarks(marks: string, memberCount: number, where: string): VoteMark[] {
  const list = [...marks];
  if (list.length !== memberCount) {
    throw new Error(`${where}: 記号の数（${list.length}）が議員の数（${memberCount}）と違います`);
  }
  for (const mark of list) {
    if (!VOTE_MARKS.has(mark)) throw new Error(`${where}: 知らない記号です（${mark}）`);
  }
  return list as VoteMark[];
}

/** 議案番号ラベル（議案第40号）から番号を取り出す */
function billNumberOf(bill: HitachiBill): number | null {
  const m = bill.billNumberLabel.match(/^議案第(\d+)号$/);
  return m ? Number(m[1]) : null;
}

/** 紙面の注記の頭の「※」「※1」を外す（web が「※ 」を付けて出すため） */
export function stripNoteMark(note: string): string {
  return note.replace(/^※\s*\d*\s*/, "").trim();
}

/**
 * 議員別の表に添える紙面の注記を選ぶ。議長・欠席・会派の表示の説明と、
 * 表に除斥や「※2」があるときはその説明
 */
export function notesForRow(issue: VotesIssue, label: string, marks: readonly VoteMark[]): string[] {
  return issue.notes
    .filter((note) => {
      if (/全員が賛成|全会一致|お知らせします|議員氏名は/.test(note)) return false;
      if (/除斥/.test(note)) return marks.includes("除") && note.includes("とは");
      const ref = note.match(/^※(\d+)/);
      if (ref && ref[1] !== "1") return label.includes(`※${ref[1]}`);
      return /議長|欠席|無会派/.test(note);
    })
    .map(stripNoteMark);
}

function sourceLabel(issue: VotesIssue): string {
  return `日立市議会だより第${issue.issue}集 ${issue.page}面「議員の賛否」`;
}

export interface ApplyVotesResult {
  sessions: HitachiSession[];
  /** 全議案を載せた号なのに、表に行が無かった議案（`会期キー 議案番号`） */
  missingInFullTables: string[];
}

/** 会期の議案に、議会だよりの賛否を付ける */
export function applyNewsletterVotes(sessions: readonly HitachiSession[], data: VotesData): ApplyVotesResult {
  const missingInFullTables: string[] = [];
  const result = sessions.map((session) => {
    const votes = new Map<number, NewsletterVote>();
    let fullIssue: VotesIssue | null = null;
    let splitIssue: VotesIssue | null = null;
    let minutesUrl: string | null = null;

    for (const issue of data.issues) {
      for (const table of issue.tables.filter((t) => t.session === session.slug)) {
        if (issue.format === "all") fullIssue = issue;
        for (const row of table.rows) {
          const numbers = parseBillNumbers(row.label, table.kind);
          if (numbers === null || row.marks === null) continue;
          const where = `第${issue.issue}集 ${session.slug} ${row.label}`;
          const marks = parseMarks(row.marks, table.members.length, where);
          for (const number of numbers) {
            if (!session.bills.some((b) => billNumberOf(b) === number)) {
              throw new Error(`${where}: 会期に議案第${number}号がありません`);
            }
            if (votes.has(number)) throw new Error(`${where}: 議案第${number}号が2回出てきます`);
            votes.set(number, {
              members: table.members,
              marks,
              notes: notesForRow(issue, row.label, marks),
              sourceUrl: issue.pdfUrl,
              sourceLabel: sourceLabel(issue),
            });
          }
        }
      }
      if (issue.unanimous?.sessions.includes(session.slug)) splitIssue = issue;
      const byMinutes = issue.unanimousByMinutes?.find((u) => u.session === session.slug);
      if (byMinutes) minutesUrl = byMinutes.minutesUrl;
    }

    const bills = session.bills.map((bill) => {
      const number = billNumberOf(bill);
      const vote = number === null ? undefined : votes.get(number);
      if (fullIssue && !vote) missingInFullTables.push(`${session.slug} ${bill.billNumberLabel}`);
      return vote ? { ...bill, vote } : bill;
    });

    const source = fullIssue ?? splitIssue;
    // 全議案を載せた号は、表に行が無い議案があれば転記済みにしない（全員賛成とは言えない）
    const transcribed = fullIssue
      ? bills.every((b) => b.vote !== undefined)
      : splitIssue !== null || (minutesUrl !== null && votes.size === 0);
    const voteSourceUrl = source?.pdfUrl ?? minutesUrl;
    return {
      ...session,
      bills,
      votesTranscribed: transcribed,
      ...(voteSourceUrl ? { voteSourceUrl } : {}),
      ...(transcribed ? {} : { votesNote: session.votesNote ?? notYetNote(session, data) }),
    };
  });
  return { sessions: result, missingInFullTables };
}

/** 賛否をまだ載せていない会期の注記。votes.json に理由（notCovered）があればそれを、無ければ既定の文 */
export function notYetNote(session: HitachiSession, data: VotesData): string {
  for (const issue of data.issues) {
    const found = issue.notCovered?.find((n) => n.session === session.slug);
    if (found) return `議員ごとの賛否は、まだ載せていません（${found.reason}）`;
  }
  return VOTES_NOT_YET_NOTE;
}

/** 賛否をまだ載せていない会期の議案に付ける断り書き（web は「全会一致」と表示しない） */
export const VOTES_NOT_YET_NOTE =
  "議員ごとの賛否は、まだ載せていません（日立市議会だよりの「議員の賛否」から転記する予定です）";
