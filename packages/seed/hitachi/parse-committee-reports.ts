/**
 * 日立市議会の本会議の会議録（テキスト）から、委員会の材料を読む（純粋関数）。
 *
 * - 委員長報告: 議長が「…委員長に報告を求めます」「…から御報告願います」と言ったあとの、
 *   「◯総務産業委員長（下山田幹子君）　◇登壇◇　総務産業委員長の下山田幹子です。」から次の「◯」の発言までを1つの報告とする
 * - 審査報告書・継続審査申出書: 「総務産業委員会議案審査報告書」などの題のすぐ下の罫線の表（事件番号・件名・審査結果・摘要）。
 *   請願の表にある請願者の住所氏名・紹介議員の欄は読まない
 * - 所管事務調査一覧表: 「○　総務産業委員会」の下の「(1)　…」の項目
 *
 * 字は会議録のまま写す。罫線の表の欄は、折り返しをつなぐために空白を詰める
 */

export function toHalfDigits(text: string): string {
  return text.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0));
}

/** 空白（全角を含む）をすべて除く */
export function squash(text: string): string {
  return text.replace(/[\s　]+/g, "");
}

/** 会議録のテキストの頭の「2025-03-25 : 令和７年第１回定例会（第５日目）　本文」から、日付と題 */
export function readMinutesHeader(text: string): { date: string; title: string } {
  const m = text.match(/(\d{4}-\d{2}-\d{2})\s*:\s*(.+)/);
  if (!m) throw new Error("会議録の日付が読めません");
  return { date: m[1], title: m[2].trim() };
}

// ---------------------------------------------------------------------------
// 罫線の表

/** 表の1行。欄ごとに、欄の中の行（折り返し）の並び */
export type BoxRow = string[][];

/** 罫線（細い線「┌│├└」と、令和元年第2回定例会などの太い線「┏┃┣┠┗」がある） */
const TABLE_TOP = /^[┌┏]/;
const TABLE_BOTTOM = /^[└┗]/;
const ROW_LINE = /^[├┣┠]/;
const CELL_LINE = /^[│┃]/;
const BOX_CHARS = /^[─━┌┏│┃├┣┠└┗]/;

/**
 * start の行（「┌」）から始まる罫線の表を読む。「└」で終わったあと、すぐ下にまた「┌」があれば
 * （ページの切れ目で表が分かれている）続けて読む。行の区切りは「├」で始まる線（点線「├………┼」も含む）
 */
export function readBoxTables(lines: readonly string[], start: number): { rows: BoxRow[]; end: number } {
  const rows: BoxRow[] = [];
  let i = start;
  let current: BoxRow | null = null;
  while (i < lines.length) {
    const l = lines[i].trim();
    if (TABLE_TOP.test(l)) {
      i++;
      continue;
    }
    if (ROW_LINE.test(l) || TABLE_BOTTOM.test(l)) {
      if (current) rows.push(current);
      current = null;
      if (TABLE_BOTTOM.test(l)) {
        // すぐ下に続く表（ページの切れ目）
        let next = i + 1;
        while (next < lines.length && lines[next].trim() === "") next++;
        if (next < lines.length && TABLE_TOP.test(lines[next].trim())) {
          i = next;
          continue;
        }
        return { rows, end: i };
      }
      i++;
      continue;
    }
    if (!CELL_LINE.test(l)) break;
    const cells = l.split(/[│┃]/).slice(1, -1);
    if (!current) current = cells.map(() => []);
    cells.forEach((c, k) => {
      if (!current) return;
      if (!current[k]) current[k] = [];
      current[k].push(c);
    });
    i++;
  }
  if (current) rows.push(current);
  return { rows, end: i - 1 };
}

/** 予算の内訳の行（「第１条（歳入歳出予算）第１項」「歳　出　第２款　総務費の所管部分」「第３款…」） */
const BUDGET_PART = /^(第[0-9０-９]+(条|款|表|項)|歳入|歳出)/;

/**
 * 件名の欄の行をつなぐ。折り返しは空白なしでつなぐ。
 * 「…予算中」「…補正予算（第６号）中」のあとの内訳の行（第○条・歳入・歳出・第○款）は「／」で区切る
 */
export function joinTitleLines(cellLines: readonly string[]): string {
  const lines = cellLines.map((l) => l.replace(/[\s　]+$/, "")).filter((l) => l.trim() !== "");
  if (lines.length === 0) return "";
  const segments: string[] = [squash(lines[0])];
  // 「…予算中」の行のあとから内訳（「専決処分について（…補正予算（第５号））中」のように2行目で「中」になることもある）
  let budget = /中$/.test(segments[0]);
  for (const line of lines.slice(1)) {
    const s = squash(line);
    if (budget && BUDGET_PART.test(s)) segments.push(s);
    else segments[segments.length - 1] += s;
    if (segments.length === 1 && /中$/.test(segments[0])) budget = true;
  }
  return segments.join("／");
}

// ---------------------------------------------------------------------------
// 審査報告書・継続審査申出書

export interface ReferralRow {
  /** 事件番号・受理番号の欄（数字は半角。受理番号の欄が数字だけのときは「受理番号7」） */
  number: string;
  title: string;
  result: string;
  note: string | null;
}

export interface ReferralTable {
  committee: string;
  /** 表の題（例「総務産業委員会議案審査報告書」） */
  documentTitle: string;
  /** 題の行（0から） */
  line: number;
  rows: ReferralRow[];
}

const SUFFIX_ONLY = /^(審査報告書|継続審査申出書|報告書|申出書)$/;

/**
 * 題の行を読む。ふつうは1行（「総務産業委員会議案審査報告書」）。
 * 平成26年第2回定例会などは「審査報告書／総務産業委員会請願（陳情）／継続審査申出書」の3行で、
 * 報告と継続審査の申し出を兼ねる。そのときは「総務産業委員会請願（陳情）審査報告書・継続審査申出書」とする
 */
function readHeading(lines: readonly string[], i: number): { title: string; committee: string; last: number } | null {
  const s = squash(lines[i]);
  if (s.length === 0 || s.length > 60 || s.includes("│")) return null;
  if (/委員会.*(報告書|申出書)$/.test(s) && !/^本委員会/.test(s)) {
    const committee = s.match(/^(.+?委員会)/)?.[1];
    if (!committee) return null;
    return { title: s, committee, last: i };
  }
  if (SUFFIX_ONLY.test(s) && i + 2 < lines.length) {
    const prefix = squash(lines[i + 1]);
    const suffix = squash(lines[i + 2]);
    const committee = prefix.match(/^(.+?委員会)/)?.[1];
    if (committee && !/(報告書|申出書)$/.test(prefix) && SUFFIX_ONLY.test(suffix)) {
      return { title: `${prefix}${s}・${suffix}`, committee, last: i + 2 };
    }
  }
  return null;
}

function cellText(cell: string[] | undefined): string {
  return squash((cell ?? []).join(""));
}

/** テキストの中の審査報告書・継続審査申出書の表をすべて読む */
export function parseReferralTables(text: string): { tables: ReferralTable[]; problems: string[] } {
  const lines = text.split(/\r?\n/);
  const tables: ReferralTable[] = [];
  const problems: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const heading = readHeading(lines, i);
    if (!heading) continue;
    const isCommitteeDoc = /委員会(議案|請願|陳情|継続|審査)|委員会.*(審査報告書|審査申出書)$/.test(heading.title);
    // 題の下の「本委員会に付託…」「記」のあとの表
    let tableStart = -1;
    for (let k = heading.last + 1; k < Math.min(lines.length, heading.last + 12); k++) {
      const t = lines[k].trim();
      if (t.startsWith("◯")) break;
      if (TABLE_TOP.test(t)) {
        tableStart = k;
        break;
      }
    }
    if (tableStart < 0) {
      if (isCommitteeDoc) problems.push(`「${heading.title}」（${i + 1}行目）の下に表が見つかりません`);
      continue;
    }
    const { rows, end } = readBoxTables(lines, tableStart);
    const header = rows[0]?.map((c) => cellText(c)) ?? [];
    const idxNumber = header.findIndex((h) => /番号/.test(h));
    const idxTitle = header.findIndex((h) => /件名/.test(h));
    const idxResult = header.findIndex((h) => /結果/.test(h));
    const idxNote = header.findIndex((h) => /摘要/.test(h));
    if (idxNumber < 0 || idxTitle < 0 || idxResult < 0) {
      if (isCommitteeDoc) problems.push(`「${heading.title}」（${i + 1}行目）の表の見出しが読めません：${header.join("｜")}`);
      i = end;
      continue;
    }
    const isPetition = /受理/.test(header[idxNumber]);
    const table: ReferralTable = { committee: heading.committee, documentTitle: heading.title, line: i, rows: [] };
    const seen = new Set<string>();
    for (const row of rows) {
      const cells = row.map((c) => cellText(c));
      if (cells.every((c) => c === "")) continue;
      // ページごとにくり返す見出しの行
      if (/件名/.test(cells[idxTitle] ?? "") && /結果/.test(cells[idxResult] ?? "")) continue;
      if (row.length !== header.length) {
        problems.push(`「${heading.title}」（${i + 1}行目）：欄の数が見出しと合わない行があります：${cells.join("｜").slice(0, 60)}`);
        continue;
      }
      let number = toHalfDigits(cells[idxNumber]);
      // 受理番号の欄が数字だけなら「受理番号7」。前の年から継続審査中のものは「(28)7」「（令和2年）6」のように
      // 年が添えてあるので「(28)受理番号7」「（令和2年）受理番号6」とする
      const yearPrefixed = number.match(/^([（(][^）)]+[）)])(\d+)$/);
      if (isPetition && /^\d+$/.test(number)) number = `受理番号${number}`;
      else if (isPetition && yearPrefixed) number = `${yearPrefixed[1]}受理番号${yearPrefixed[2]}`;
      const title = joinTitleLines(row[idxTitle]);
      const result = cells[idxResult];
      const note = idxNote >= 0 && cells[idxNote] !== "" ? cells[idxNote] : null;
      if (number === "" || title === "" || result === "") {
        problems.push(`「${heading.title}」（${i + 1}行目）：番号・件名・結果のどれかが空の行があります：${cells.join("｜").slice(0, 60)}`);
        continue;
      }
      if (!/^(議案第\d+号|受理番号\d+|[（(][^）)]+[）)]受理番号\d+|報告第\d+号|認定第\d+号)$/.test(number)) {
        problems.push(`「${heading.title}」（${i + 1}行目）：番号の欄が見慣れない形です（そのまま写した）：${number}`);
      }
      if (/^[号）)]/.test(title)) {
        problems.push(`「${heading.title}」（${i + 1}行目）：${number}の件名が「${title.slice(0, 1)}」で始まります（会議録のまま写した）：${title.slice(0, 30)}`);
      }
      // 同じ行がページの切れ目でくり返されている（令和7年第1回定例会の総務産業委員会など）
      const key = JSON.stringify([number, title, result, note]);
      if (seen.has(key)) continue;
      seen.add(key);
      table.rows.push({ number, title, result, note });
    }
    if (table.rows.length === 0) problems.push(`「${heading.title}」（${i + 1}行目）：表に行がありません`);
    tables.push(table);
    i = end;
  }
  return { tables, problems };
}

// ---------------------------------------------------------------------------
// 所管事務調査一覧表

export interface DutiesList {
  committee: string;
  items: string[];
}

const ITEM_HEAD = /^[\s　]*[（(][\s　]*[0-9０-９]+[\s　]*[）)][\s　]*/;

/** テキストの中の所管事務調査一覧表を読む（委員会ごと） */
export function parseDutiesLists(text: string): { lists: DutiesList[]; problems: string[] } {
  const lines = text.split(/\r?\n/);
  const lists: DutiesList[] = [];
  const problems: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (squash(lines[i]) !== "所管事務調査一覧表") continue;
    let current: DutiesList | null = null;
    for (let k = i + 1; k < lines.length; k++) {
      const raw = lines[k];
      const s = squash(raw);
      if (s === "") continue;
      if (/^[（(].*(定例会|臨時会)[）)]$/.test(s)) continue;
      const committee = s.match(/^[○〇◯](.+?委員会)$/);
      if (committee) {
        current = { committee: committee[1], items: [] };
        lists.push(current);
        continue;
      }
      if (current && ITEM_HEAD.test(raw)) {
        current.items.push(raw.replace(ITEM_HEAD, "").trim());
        continue;
      }
      // 折り返し（行頭に少しだけ空白がある）
      const indent = raw.match(/^[\s　]*/)?.[0].length ?? 0;
      const isEnd = /(提出|日|殿)$/.test(s) || BOX_CHARS.test(s) || indent > 6;
      if (current && current.items.length > 0 && indent > 0 && !isEnd) {
        current.items[current.items.length - 1] += raw.trim();
        continue;
      }
      if (!isEnd && lists.length > 0) problems.push(`所管事務調査一覧表（${i + 1}行目）のあとの読めない行で終わりにしました：${s.slice(0, 40)}`);
      break;
    }
    if (lists.length === 0) problems.push(`所管事務調査一覧表（${i + 1}行目）に委員会がありません`);
    for (const list of lists) {
      if (list.items.length === 0) problems.push(`所管事務調査一覧表の「${list.committee}」に項目がありません`);
    }
  }
  return { lists, problems };
}

// ---------------------------------------------------------------------------
// 委員長報告

export type ReportSubject = "議案" | "請願・陳情" | "そのほか";

export interface ParsedCommitteeReport {
  committee: string;
  speaker: string;
  speakerTitle: "委員長" | "副委員長";
  subject: ReportSubject;
  paragraphs: string[];
  voteSentences: string[];
  /** 発言の行（0から） */
  line: number;
}

interface Utterance {
  role: string;
  name: string;
  line: number;
  /** 1行目の「（…君）」より後と、続く行 */
  lines: string[];
}

const CHAIR_ROLES = /^(議長|副議長|臨時議長)$/;
const VOTE_WORDS = /全会一致|満場一致|全員一致|賛成多数|賛成少数|賛成全員|全員賛成|反対多数|可否同数|起立多数|起立全員|多数をもって/;

function splitUtterances(lines: readonly string[]): Utterance[] {
  const out: Utterance[] = [];
  let current: Utterance | null = null;
  lines.forEach((line, i) => {
    const t = line.trim();
    const m = t.match(/^◯(.+?)（(.+?)君）(.*)$/);
    if (m) {
      current = { role: m[1], name: squash(m[2]), line: i, lines: [m[3]] };
      out.push(current);
      return;
    }
    if (t.startsWith("◯")) {
      // 「◯」で始まるのに読めない発言者
      current = { role: t.slice(1, 20), name: "", line: i, lines: [] };
      out.push(current);
      return;
    }
    if (current) current.lines.push(line);
  });
  return out;
}

/** 「。」で文に分ける（「」『』（）の中の「。」では分けない） */
export function splitSentences(paragraph: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let buf = "";
  for (const ch of paragraph) {
    buf += ch;
    if ("「『（(".includes(ch)) depth++;
    else if ("」』）)".includes(ch)) depth = Math.max(0, depth - 1);
    else if (ch === "。" && depth === 0) {
      out.push(buf);
      buf = "";
    }
  }
  if (buf.trim() !== "") out.push(buf);
  return out;
}

/** 本文でない行（区切り線・〔 〕の書き込み・休憩と再開の時刻） */
function isNonSpeechLine(t: string): boolean {
  const s = squash(t);
  return (
    s === "" ||
    /^[─―ー-]{3,}$/.test(s) ||
    /^〔.*〕$/.test(s) ||
    /^午[前後][0-9０-９]+時([0-9０-９]+分)?(休憩|再開|開議|開会|散会|延会|閉会)$/.test(s)
  );
}

function subjectFromAgenda(agenda: string | null, paragraphs: readonly string[]): { subject: ReportSubject; unsure: boolean } {
  const a = agenda ?? "";
  const bill = /議案/.test(a);
  const petition = /請願|陳情/.test(a);
  if (bill && !petition) return { subject: "議案", unsure: false };
  if (petition && !bill) return { subject: "請願・陳情", unsure: false };
  if (!bill && !petition) return { subject: "そのほか", unsure: false };
  // 議題が議案と請願の両方：本文で決める
  const body = paragraphs.join("");
  const billCount = (body.match(/議案第/g) ?? []).length;
  const petitionCount = (body.match(/受理番号|請願|陳情/g) ?? []).length;
  if (billCount > 0 && petitionCount === 0) return { subject: "議案", unsure: false };
  if (petitionCount > 0 && billCount === 0) return { subject: "請願・陳情", unsure: false };
  return { subject: billCount >= petitionCount ? "議案" : "請願・陳情", unsure: true };
}

/**
 * 会議録の1日分の本文から、委員長（副委員長）の報告を読む。
 * 直前の発言が議長で、その中に「報告」の字がある（「…に報告を求めます」「…から御報告願います」）ものだけを報告とする。
 * 提案者としての説明（「説明を求めます」）や、質疑への答弁は入れない（skipped に出す）
 */
export function parseCommitteeReports(text: string): {
  reports: ParsedCommitteeReport[];
  skipped: string[];
  problems: string[];
} {
  const lines = text.split(/\r?\n/);
  const utterances = splitUtterances(lines);
  const reports: ParsedCommitteeReport[] = [];
  const skipped: string[] = [];
  const problems: string[] = [];
  let agenda: string | null = null;
  utterances.forEach((u, idx) => {
    if (CHAIR_ROLES.test(u.role)) {
      for (const l of u.lines) {
        const m = l.match(/日程第[０-９\d]+[、，\s　]*(.+?)を(?:一括して|一括)?議題/);
        if (m) agenda = m[1];
      }
      return;
    }
    const roleMatch = u.role.match(/^(.+?)(副委員長|委員長)$/);
    if (!roleMatch) return;
    const prev = utterances[idx - 1];
    const prevText = prev ? prev.lines.join("") : "";
    const where = `${u.line + 1}行目 ${u.role}（${u.name}）`;
    if (!prev || !CHAIR_ROLES.test(prev.role) || !/報告/.test(prevText)) {
      skipped.push(`${where}：${squash(u.lines.join("")).slice(0, 40)}`);
      return;
    }
    const committee = `${roleMatch[1]}委員会`;
    const speakerTitle = roleMatch[2] as "委員長" | "副委員長";
    const paragraphs: string[] = [];
    let first = u.lines[0] ?? "";
    first = first.replace(/^[\s　]*◇登壇◇[\s　]*/, "");
    // 「総務産業委員会の下山田幹子です。」と名乗った日もある（令和5年第1回臨時会）
    const intro = first.match(/^(.{1,40}?(?:委員長|副委員長|委員会))の(.{1,20}?)(?:です|であります|でございます)。[\s　]*/);
    if (intro) first = first.slice(intro[0].length);
    else problems.push(`${where}：名乗り（「○○委員長の○○です。」）が読めません：${first.slice(0, 30)}`);
    const bodyLines = [first, ...u.lines.slice(1)];
    for (const line of bodyLines) {
      const t = line.trim();
      if (isNonSpeechLine(t)) continue;
      if ((BOX_CHARS.test(t) && !/^[─━]/.test(t)) ||/^日立市議会議長/.test(squash(t))) {
        problems.push(`${where}：報告の途中に表や文書があります（そこまでを報告にした）`);
        break;
      }
      paragraphs.push(t);
    }
    if (paragraphs.length === 0) {
      problems.push(`${where}：報告の本文がありません`);
      return;
    }
    const { subject, unsure } = subjectFromAgenda(agenda, paragraphs);
    if (unsure) problems.push(`${where}：議題「${agenda}」に議案と請願の両方があり、本文でも決めきれません（${subject}にした）`);
    const voteSentences = paragraphs.flatMap(splitSentences).filter((s) => VOTE_WORDS.test(s));
    reports.push({
      committee,
      speaker: u.name,
      speakerTitle,
      subject,
      paragraphs,
      voteSentences,
      line: u.line,
    });
  });
  return { reports, skipped, problems };
}
