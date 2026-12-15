/**
 * 日立市議会の「議案議決結果」のページ（市の公式サイト）を読み取り、
 * hitachi/data/results.json に書き出す。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:scrape-results
 *
 * - 取得したページは hitachi/.cache/ に保存し、2回目からはそこから読む（市のサイトに何度も取りに行かない）。
 *   最新の会期を取り直すときは、その会期のキャッシュのファイルを消してから実行する
 * - 市のサイトへは1リクエストごとに1.6秒あける。User-Agent はサイト名
 * - 表に書かれた番号・件名・議決年月日・議決結果を、そのまま写す（言い換えない）
 */
import fs from "node:fs";
import path from "node:path";
import {
  parseResultsIndex,
  parseSessionPage,
  parseStreamSessionDays,
  parseStreamSessionList,
  slugYear,
} from "./parse-results";

const BASE = "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/";
/** 本会議録画のサイト（会期の開会・閉会の日を読む） */
const STREAM_BASE = "https://hitachi-city.stream.jfit.co.jp/";
const CACHE_DIR = path.join(import.meta.dirname, ".cache");
const OUT = path.join(import.meta.dirname, "data/results.json");
const USER_AGENT = "hitachi-gikai-note-seed";
const WAIT_MS = 1600;

let lastFetch = 0;

async function fetchCached(url: string): Promise<string> {
  const key = url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_");
  const file = path.join(CACHE_DIR, key);
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf-8");

  const wait = lastFetch + WAIT_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastFetch = Date.now();

  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const html = await res.text();
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, html, "utf-8");
  console.log(`取得: ${url}`);
  return html;
}

async function main() {
  const topUrl = `${BASE}index.html`;
  const top = parseResultsIndex(await fetchCached(topUrl), topUrl);

  // 年ごとの一覧（令和2年・元年は「過去の情報」の下にあり、トップには年の一覧だけが出る）
  const sessionLinks = [...top.sessionLinks];
  for (const yearUrl of top.yearIndexLinks) {
    const year = parseResultsIndex(await fetchCached(yearUrl), yearUrl);
    for (const link of year.sessionLinks) {
      if (!sessionLinks.some((l) => l.url === link.url)) sessionLinks.push(link);
    }
  }

  const sessions = [];
  for (const link of sessionLinks) {
    const session = parseSessionPage(await fetchCached(link.url), link.url);
    sessions.push(session);
  }
  sessions.sort((a, b) => a.slug.localeCompare(b.slug, "en", { numeric: true }));

  // 会期の初日と最終日。定例会は本会議録画のサイトの「開会」「閉会」の日、
  // 録画の無い会期（臨時会など）は議決年月日の最初と最後
  const streamListUrl = `${STREAM_BASE}?tpl=gikai_list`;
  const streamSessions = parseStreamSessionList(await fetchCached(streamListUrl), streamListUrl);
  for (const session of sessions) {
    const stream = streamSessions.find((s) => s.name === session.name);
    const days = stream
      ? parseStreamSessionDays(await fetchCached(stream.url), slugYear(session.slug))
      : null;
    if (days?.startDate && days.endDate) {
      session.startDate = days.startDate;
      session.endDate = days.endDate;
      session.datesSource = "stream";
    } else {
      const dates = [
        ...session.bills.map((b) => b.decidedOn),
        ...session.elections.map((e) => e.heldOn),
        ...(days?.days ?? []),
      ].sort();
      session.startDate = dates[0];
      session.endDate = dates[dates.length - 1];
      session.datesSource = "known-days";
    }
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    `${JSON.stringify(
      {
        source: topUrl,
        note: "日立市公式ウェブサイトの「議案議決結果」の表を、そのまま写したもの（scrape-results.ts が作る）",
        sessions,
      },
      null,
      2
    )}\n`,
    "utf-8"
  );
  const billCount = sessions.reduce((n, s) => n + s.bills.length, 0);
  console.log(`✅ ${sessions.length}会期・議案${billCount}件 → ${OUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
