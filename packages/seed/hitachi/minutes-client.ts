/**
 * 日立市議会会議録（dbsr.jp）の一覧と文書の取得（キャッシュつき）。
 *
 * - 一覧（Template=list）は hitachi/.cache/ に URL ごとに置く
 * - 文書の本文は hitachi/.cache/minutes_doc_{番号}.txt に置く（scrape-questions.ts と同じ置き場所・同じ形）
 * - 市のサイトへは、キャッシュに無いものだけ、1回ごとに1.6秒以上あけて取りに行く
 */
import fs from "node:fs";
import path from "node:path";
import { type MinutesListItem, minutesHtmlToText, parseMinutesList } from "./parse-question-minutes";

export const MINUTES_BASE = "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/";
/** 一覧・文書を開くときのパスの番号（どの番号でも開ける。scrape-questions.ts と同じ） */
const MINUTES_PATH_ID = "9295162";
const CACHE_DIR = path.join(import.meta.dirname, ".cache");
const USER_AGENT = "hitachi-gikai-note-seed";
const WAIT_MS = 1600;
/** 一覧の1ページの件数（ページ送りはクッキーで持つので使わず、新しい順と古い順の両方から取る） */
const LIST_PAGE_SIZE = 10;

let lastFetch = 0;
/** 会議録検索システムは、文書を開いた状態をクッキーで持つ */
let minutesCookie = "";

function cachePath(url: string): string {
  return path.join(CACHE_DIR, url.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_"));
}

/** 接続が切れたときは、間をあけて3回まで取り直す */
async function politeFetch(url: string, useCookie: boolean): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await politeFetchOnce(url, useCookie);
    } catch (error) {
      if (attempt >= 4) throw error;
      console.error(`取り直し(${attempt}): ${url} ${(error as Error).message}`);
      await new Promise((r) => setTimeout(r, 15000 * attempt));
    }
  }
}

async function politeFetchOnce(url: string, useCookie: boolean): Promise<string> {
  const wait = lastFetch + WAIT_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastFetch = Date.now();
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, ...(useCookie && minutesCookie ? { Cookie: minutesCookie } : {}) },
    signal: AbortSignal.timeout(60000),
  });
  if (useCookie) {
    const setCookie = res.headers.getSetCookie?.() ?? [];
    if (setCookie.length > 0) minutesCookie = setCookie.map((c) => c.split(";")[0]).join("; ");
  }
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  console.log(`取得: ${url}`);
  return Buffer.from(await res.arrayBuffer()).toString("utf-8");
}

async function fetchListPage(url: string): Promise<string> {
  const file = cachePath(url);
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf-8");
  const html = await politeFetch(url, false);
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, html, "utf-8");
  return html;
}

/** 会議録の文書の URL（開くと全文の画面になる） */
export function minutesDocUrl(documentId: string): string {
  return `${MINUTES_BASE}${MINUTES_PATH_ID}?Template=doc-all-frame&VoiceType=all&DocumentID=${documentId}`;
}

/** 日付の範囲の一覧の1ページ（新しい順か古い順） */
async function listOnce(start: string, end: string, asc: boolean): Promise<MinutesListItem[]> {
  const url = `${MINUTES_BASE}${MINUTES_PATH_ID}?Template=list&QueryType=New&TermStart=${start}&TermEnd=${end}${asc ? "&ListOrder=ASC" : ""}`;
  return parseMinutesList(await fetchListPage(url));
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * 日付の範囲の会議録の文書すべて。一覧は1ページ10件で、ページ送りはクッキーで持つので、
 * 新しい順と古い順の1ページ目を取り、重なりがあれば全部そろったとみなす。重ならなければ範囲を半分にして取り直す
 */
export async function minutesListAll(start: string, end: string): Promise<MinutesListItem[]> {
  const desc = await listOnce(start, end, false);
  if (desc.length < LIST_PAGE_SIZE) return desc;
  const asc = await listOnce(start, end, true);
  const ascDates = asc.map((i) => i.date);
  if (ascDates.some((d, i) => i > 0 && d < ascDates[i - 1])) throw new Error(`古い順の一覧が古い順になっていません: ${start}〜${end}`);
  const descIds = new Set(desc.map((i) => i.documentId));
  if (asc.length < LIST_PAGE_SIZE || asc.some((i) => descIds.has(i.documentId))) {
    const all = new Map<string, MinutesListItem>();
    for (const i of [...desc, ...asc]) all.set(i.documentId, i);
    return [...all.values()];
  }
  if (start === end) throw new Error(`1日の一覧が20件を超えます: ${start}`);
  const days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000);
  const mid = addDays(start, Math.floor(days / 2));
  const all = new Map<string, MinutesListItem>();
  for (const i of [...(await minutesListAll(start, mid)), ...(await minutesListAll(addDays(mid, 1), end))]) {
    all.set(i.documentId, i);
  }
  return [...all.values()];
}

/** 会議録の文書1つのテキスト。.cache/minutes_doc_{番号}.txt に置く */
export async function minutesDocText(item: MinutesListItem): Promise<string> {
  const file = path.join(CACHE_DIR, `minutes_doc_${item.documentId}.txt`);
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf-8");
  const frame = await politeFetch(minutesDocUrl(item.documentId), true);
  const pathId = frame.match(/\/index\.php\/(\d+)\?Template=doc-page/)?.[1];
  if (!pathId) throw new Error(`会議録の画面を読めません: ${item.documentId}`);
  await politeFetch(`${MINUTES_BASE}${pathId}?Template=doc-all-voicelist`, true);
  const text = minutesHtmlToText(await politeFetch(`${MINUTES_BASE}${pathId}?Template=doc-print-window`, true));
  if (!text.includes(`${item.date} :`)) throw new Error(`別の会議録が開きました: ${item.documentId} ${text.slice(0, 80)}`);
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, text, "utf-8");
  return text;
}
