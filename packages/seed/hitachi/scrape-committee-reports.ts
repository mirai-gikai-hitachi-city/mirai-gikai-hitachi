/**
 * 日立市議会の本会議の会議録から、委員会の審査報告書・継続審査申出書の表、委員長報告、所管事務調査一覧表を読み、
 * hitachi/data/committee-reports.json に書く（web へは build-committee-reports.ts が書き出す）。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:scrape-committee-reports
 *
 * 材料（日立市議会会議録 https://www.city.hitachi.ibaraki.dbsr.jp/index.php/ ）:
 * - 会期（hitachi/data/results-h26-h30.json・results.json の会期と初日・最終日）ごとに、会議録の一覧から
 *   「資料」「〔上程議案等〕」と、すべての日の「本文」を読む
 * - 審査報告書の表は、令和7年第1回定例会からは「資料」、それより前は委員長報告の日の「本文」（議長の発言の中）にある
 * - 所管事務調査一覧表は、令和2年からは「資料」、平成27〜31年は「〔上程議案等〕」にある（載っている会期だけ）
 *
 * - 取得したものは hitachi/.cache/ に置き、2回目からはそこから読む（minutes-client.ts）
 * - 字は会議録のまま写す。読めないもの・形がおかしいものは推測で埋めず、最後に「確認が要るもの」に出す
 */
import fs from "node:fs";
import path from "node:path";
import { MINUTES_BASE, minutesDocText, minutesDocUrl, minutesListAll } from "./minutes-client";
import {
  parseCommitteeReports,
  parseDutiesLists,
  parseReferralTables,
  readMinutesHeader,
  type ReportSubject,
  squash,
  toHalfDigits,
} from "./parse-committee-reports";
import type { MinutesListItem } from "./parse-question-minutes";

const DATA_FILES = ["data/results-h26-h30.json", "data/results.json"].map((f) => path.join(import.meta.dirname, f));
const OUT = path.join(import.meta.dirname, "data/committee-reports.json");

interface SessionLite {
  slug: string;
  name: string;
  startDate: string;
  endDate: string;
}

export interface CommitteeReportRecord {
  id: string;
  sessionKey: string;
  sessionName: string;
  committee: string;
  reportedOn: string;
  speaker: string;
  speakerTitle: "委員長" | "副委員長";
  subject: ReportSubject;
  paragraphs: string[];
  voteSentences: string[];
  minutesUrl: string;
}

export interface CommitteeReferralRecord {
  sessionKey: string;
  committee: string;
  documentTitle: string;
  number: string;
  title: string;
  result: string;
  note: string | null;
  sourceUrl: string;
}

export interface CommitteeDutiesRecord {
  sessionKey: string;
  committee: string;
  items: string[];
  sourceUrl: string;
}

export interface CommitteeReportsJson {
  generatedOn: string;
  source: string;
  sessions: {
    sessionKey: string;
    sessionName: string;
    documents: { documentId: string; title: string; date: string }[];
    reports: number;
    referrals: number;
    duties: number;
  }[];
  reports: CommitteeReportRecord[];
  referrals: CommitteeReferralRecord[];
  duties: CommitteeDutiesRecord[];
  /** 委員長の発言だが、報告とみなさなかったもの（提案者としての説明・質疑への答弁など） */
  skipped: string[];
  problems: string[];
}

/** 「令和７年第１回定例会」と「令和7年第1回定例会」をそろえる */
function normalizeName(text: string): string {
  return toHalfDigits(squash(text));
}

function docKind(title: string): "shiryo" | "jotei" | "honbun" | null {
  const t = squash(title);
  if (/〔上程議案等〕$/.test(t)) return "jotei";
  if (/資料$/.test(t)) return "shiryo";
  if (/本文$/.test(t)) return "honbun";
  return null;
}

async function main() {
  const sessions: SessionLite[] = DATA_FILES.flatMap(
    (f) => (JSON.parse(fs.readFileSync(f, "utf-8")) as { sessions: SessionLite[] }).sessions
  ).sort((a, b) => a.startDate.localeCompare(b.startDate));

  const out: CommitteeReportsJson = {
    generatedOn: new Date().toISOString().slice(0, 10),
    source: MINUTES_BASE,
    sessions: [],
    reports: [],
    referrals: [],
    duties: [],
    skipped: [],
    problems: [],
  };

  for (const session of sessions) {
    const where = session.name;
    const listed = await minutesListAll(session.startDate, session.endDate);
    const docs = listed
      .filter((item) => normalizeName(item.title).startsWith(normalizeName(session.name)))
      .map((item) => ({ item, kind: docKind(item.title) }))
      .filter((d): d is { item: MinutesListItem; kind: "shiryo" | "jotei" | "honbun" } => d.kind !== null)
      // 資料 → 上程議案等 → 本文（日付順）
      .sort((a, b) => {
        const order = { shiryo: 0, jotei: 1, honbun: 2 };
        return order[a.kind] - order[b.kind] || a.item.date.localeCompare(b.item.date) || Number(a.item.documentId) - Number(b.item.documentId);
      });
    const honbun = docs.filter((d) => d.kind === "honbun");
    if (honbun.length === 0) {
      out.problems.push(`${where}：会議録に本文がありません（未公開か、一覧で見つからない）`);
    }
    // 日目が 1 から抜けなくそろっているか
    const dayNumbers = honbun
      .map((d) => toHalfDigits(d.item.title).match(/第(\d+)日目/)?.[1])
      .map(Number)
      .sort((a, b) => a - b);
    if (dayNumbers.some((n, i) => n !== i + 1)) {
      out.problems.push(`${where}：本文の日目がそろっていません（${dayNumbers.join("・")}）`);
    }

    const referralKeys = new Set<string>();
    const sessionReports: CommitteeReportRecord[] = [];
    const sessionReferrals: CommitteeReferralRecord[] = [];
    const sessionDuties: CommitteeDutiesRecord[] = [];
    for (const { item, kind } of docs) {
      const text = await minutesDocText(item);
      const header = readMinutesHeader(text);
      if (header.date !== item.date) out.problems.push(`${where}：${item.title} の日付が一覧（${item.date}）と本文（${header.date}）で違います`);
      const url = minutesDocUrl(item.documentId);
      const docWhere = `${where} ${squash(item.title)}（文書${item.documentId}）`;

      const referral = parseReferralTables(text);
      for (const p of referral.problems) out.problems.push(`${docWhere}：${p}`);
      for (const table of referral.tables) {
        for (const row of table.rows) {
          const key = JSON.stringify([table.committee, table.documentTitle, row.number, row.title, row.result, row.note]);
          if (referralKeys.has(key)) continue;
          referralKeys.add(key);
          sessionReferrals.push({
            sessionKey: session.slug,
            committee: table.committee,
            documentTitle: table.documentTitle,
            ...row,
            sourceUrl: url,
          });
        }
      }

      const duties = parseDutiesLists(text);
      for (const p of duties.problems) out.problems.push(`${docWhere}：${p}`);
      for (const list of duties.lists) {
        const same = sessionDuties.find((d) => d.committee === list.committee);
        if (same) {
          if (JSON.stringify(same.items) !== JSON.stringify(list.items)) {
            out.problems.push(`${docWhere}：所管事務調査一覧表の「${list.committee}」が、先に読んだ文書と違います（先のものを使った）`);
          }
          continue;
        }
        sessionDuties.push({ sessionKey: session.slug, committee: list.committee, items: list.items, sourceUrl: url });
      }

      if (kind !== "honbun") continue;
      const parsed = parseCommitteeReports(text);
      for (const p of parsed.problems) out.problems.push(`${docWhere}：${p}`);
      for (const s of parsed.skipped) out.skipped.push(`${docWhere}：${s}`);
      for (const r of parsed.reports) {
        sessionReports.push({
          id: "",
          sessionKey: session.slug,
          sessionName: session.name,
          committee: r.committee,
          reportedOn: header.date,
          speaker: r.speaker,
          speakerTitle: r.speakerTitle,
          subject: r.subject,
          paragraphs: r.paragraphs,
          voteSentences: r.voteSentences,
          minutesUrl: url,
        });
      }
    }
    sessionReports.forEach((r, i) => {
      r.id = `${session.slug}-${i + 1}`;
      if (r.reportedOn < session.startDate || r.reportedOn > session.endDate) {
        out.problems.push(`${where}：${r.committee}の報告の日（${r.reportedOn}）が会期の外です`);
      }
      if (r.voteSentences.length === 0 && r.subject !== "そのほか") {
        out.problems.push(`${where}：${r.reportedOn} ${r.committee}の${r.subject}の報告に採決の言葉（全会一致・賛成多数など）が見当たりません`);
      }
    });
    // 審査報告書があるのに、その委員会の報告が無い（またはその逆）
    for (const c of new Set(sessionReferrals.map((r) => r.committee))) {
      if (!sessionReports.some((r) => r.committee === c)) out.problems.push(`${where}：${c}の審査報告書の表はあるが、委員長報告が見当たりません`);
    }
    for (const r of sessionReports) {
      if (r.subject !== "そのほか" && !sessionReferrals.some((x) => x.committee === r.committee)) {
        out.problems.push(`${where}：${r.reportedOn} ${r.committee}の${r.subject}の報告はあるが、審査報告書の表が見当たりません`);
      }
    }

    out.reports.push(...sessionReports);
    out.referrals.push(...sessionReferrals);
    out.duties.push(...sessionDuties);
    out.sessions.push({
      sessionKey: session.slug,
      sessionName: session.name,
      documents: docs.map((d) => ({ documentId: d.item.documentId, title: d.item.title, date: d.item.date })),
      reports: sessionReports.length,
      referrals: sessionReferrals.length,
      duties: sessionDuties.length,
    });
    console.log(`${where}: 報告 ${sessionReports.length} / 表の行 ${sessionReferrals.length} / 所管事務調査 ${sessionDuties.length}`);
  }

  fs.writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`, "utf-8");
  console.log(`書き出し: ${OUT}`);
  console.log(`委員長報告 ${out.reports.length}件・審査報告書の行 ${out.referrals.length}件・所管事務調査 ${out.duties.length}件`);

  // 委員会の名前と出てくる期間
  const committees = new Map<string, string[]>();
  for (const x of [...out.reports, ...out.referrals, ...out.duties]) {
    const list = committees.get(x.committee) ?? [];
    if (!list.includes(x.sessionKey)) list.push(x.sessionKey);
    committees.set(x.committee, list);
  }
  const order = out.sessions.map((s) => s.sessionKey);
  console.log("\n委員会の名前");
  for (const [name, keys] of committees) {
    keys.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    console.log(`- ${name}：${keys[0]} 〜 ${keys[keys.length - 1]}（${keys.length}会期）`);
  }
  console.log(`\n報告とみなさなかった委員長の発言: ${out.skipped.length}件（committee-reports.json の skipped）`);
  if (out.problems.length > 0) {
    console.log(`\n確認が要るもの（${out.problems.length}件）`);
    for (const p of out.problems) console.log(`- ${p}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
