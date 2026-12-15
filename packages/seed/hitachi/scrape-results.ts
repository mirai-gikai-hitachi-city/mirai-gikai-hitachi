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
  parseMinutesLibrary,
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
/** 会議録（「会議録一覧」で会期の期間を読む） */
const MINUTES_BASE = "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/";
/** 会議録のサイトへは1.5秒以上あける */
const MINUTES_WAIT_MS = 1700;

let lastFetch = 0;

async function fetchCached(url: string, waitMs = WAIT_MS): Promise<string> {
  const key = url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_");
  const file = path.join(CACHE_DIR, key);
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf-8");

  const wait = lastFetch + waitMs - Date.now();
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
  // 録画で分からない会期（令和3年第2回定例会より前・臨時会）は会議録の「会議録一覧」の期間、
  // どちらにも無ければ議決年月日などの最初と最後
  const streamListUrl = `${STREAM_BASE}?tpl=gikai_list`;
  const streamSessions = parseStreamSessionList(await fetchCached(streamListUrl), streamListUrl);
  const libraryUrl = `${MINUTES_BASE}4276680?Template=search-library`;
  const libraryTerms = parseMinutesLibrary(await fetchCached(libraryUrl, MINUTES_WAIT_MS));
  for (const session of sessions) {
    const stream = streamSessions.find((s) => s.name === session.name);
    const days = stream
      ? parseStreamSessionDays(await fetchCached(stream.url), slugYear(session.slug))
      : null;
    const number = Number(session.slug.split("-")[2]);
    const term = libraryTerms.find(
      (t) => t.year === slugYear(session.slug) && t.number === number && t.kind === session.kind
    );
    if (days?.startDate && days.endDate) {
      session.startDate = days.startDate;
      session.endDate = days.endDate;
      session.datesSource = "stream";
    } else if (term) {
      session.startDate = term.startDate;
      session.endDate = term.endDate;
      session.datesSource = "minutes";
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
