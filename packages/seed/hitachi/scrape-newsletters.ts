/**
 * 日立市議会だより（市の公式サイト）の各号のページと PDF を取得し、
 * 号と会期の対応を hitachi/data/newsletters.json に書き出す。
 *
 * 実行方法:
 *   pnpm --filter @mirai-gikai/seed hitachi:scrape-newsletters
 *
 * - 取得したページと PDF は hitachi/.cache/ に保存し、2回目からはそこから読む
 * - 市のサイトへは1リクエストごとに1.6秒あける。User-Agent はサイト名
 * - PDF は文字を取り出せない（画像）ので、「議員の賛否」は人が PDF を見て
 *   hitachi/data/votes.json に書き写す（このスクリプトは PDF を手元に置くところまで）
 */
import fs from "node:fs";
import path from "node:path";
import { parseNewsletterIndex, parseNewsletterIssuePage } from "./parse-newsletters";

const INDEX_URL = "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/index.html";
const CACHE_DIR = path.join(import.meta.dirname, ".cache");
const OUT = path.join(import.meta.dirname, "data/newsletters.json");
const USER_AGENT = "hitachi-gikai-note-seed";
const WAIT_MS = 1600;
/** 令和元年（平成31年第1回定例会）の内容を載せた号より前は取らない */
const FIRST_ISSUE = 208;

let lastFetch = 0;

function cacheFile(url: string): string {
  return path.join(CACHE_DIR, url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_"));
}

async function fetchCached(url: string): Promise<Buffer> {
  const file = cacheFile(url);
  if (fs.existsSync(file)) return fs.readFileSync(file);

  const wait = lastFetch + WAIT_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastFetch = Date.now();

  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, body);
  console.log(`取得: ${url}`);
  return body;
}

async function main() {
  const top = parseNewsletterIndex((await fetchCached(INDEX_URL)).toString("utf-8"), INDEX_URL);
  const issues = [...top.issues];
  // 令和2年と平成31年・令和元年は「過去の情報」の下。それより前の年は取らない
  for (const yearUrl of top.yearIndexLinks) {
    if (!/\/(1009869|1009870)\/index\.html$/.test(yearUrl)) continue;
    const year = parseNewsletterIndex((await fetchCached(yearUrl)).toString("utf-8"), yearUrl);
    for (const link of year.issues) {
      if (!issues.some((i) => i.issue === link.issue)) issues.push(link);
    }
  }

  const result = [];
  for (const link of issues.sort((a, b) => a.issue - b.issue)) {
    if (link.issue < FIRST_ISSUE) continue;
    const page = parseNewsletterIssuePage((await fetchCached(link.url)).toString("utf-8"), link.url);
    await fetchCached(page.pdfUrl);
    result.push({ ...page, pdfCacheFile: path.basename(cacheFile(page.pdfUrl)) });
  }

  fs.writeFileSync(
    OUT,
    `${JSON.stringify(
      {
        source: INDEX_URL,
        note: "日立市議会だよりの各号のページと PDF（scrape-newsletters.ts が作る）。sessionNames は号のページの「今号は、…の内容を掲載しています」の文",
        issues: result,
      },
      null,
      2
    )}\n`,
    "utf-8"
  );
  console.log(`✅ ${result.length}号 → ${OUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
