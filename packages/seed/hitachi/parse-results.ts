/**
 * 日立市議会の「議案議決結果」のページを読み取る部品（純粋関数）。
 * 取得と書き出しは scrape-results.ts が行う
 */

export interface ScrapedBill {
  /** 表の「番号」（例: 議案第40号） */
  billNumberLabel: string;
  /** 表の「議案名」 */
  title: string;
  /** 表の「議決年月日」（YYYY-MM-DD） */
  decidedOn: string;
  /** 表の「議決結果」（例: 原案可決） */
  resultLabel: string;
  /** 件名から議案の PDF にリンクしている会期（令和7年ごろ）の PDF */
  pdfUrl?: string;
}

/** ＜参考＞の表の選挙（議長の選挙など）。議決ではないので結果の欄が無い */
export interface ScrapedElection {
  /** 例: 選挙第1号 */
  billNumberLabel: string;
  title: string;
  /** 表の「執行年月日」（YYYY-MM-DD） */
  heldOn: string;
}

export interface ScrapedReport {
  /** 表の「番号」（例: 報告第15号） */
  billNumberLabel: string;
  /** 表の「案件名」 */
  title: string;
}

export interface ScrapedSession {
  /** 会期キー（例: hitachi-r8-3-teirei） */
  slug: string;
  /** 会期の名前（例: 令和8年第3回定例会） */
  name: string;
  /** ページの題名のかっこ内の月（例: 9） */
  month: number;
  kind: "定例会" | "臨時会";
  sourceUrl: string;
  /** ページの題名（例: 令和8年第3回（9月）定例会議案議決結果） */
  sourceTitle: string;
  bills: ScrapedBill[];
  reports: ScrapedReport[];
  elections: ScrapedElection[];
  /** 議案の本文（分冊の PDF） */
  attachments: { label: string; url: string }[];
  /** 会期の初日と最終日（scrape-results.ts が後から入れる） */
  startDate?: string;
  endDate?: string;
  /**
   * 初日・最終日をどこで確かめたか。
   * stream: 本会議録画のサイトの「開会」と「閉会（最終日）」の日 /
   * minutes: 録画のサイトで開会・閉会が分からない会期（令和3年第2回定例会より前の定例会と、臨時会）は、
   * 会議録の「会議録一覧」の期間（本会議の会議録のある最初と最後の日） /
   * known-days: 初日は未確認。録画のある日（一般質問など）と議決年月日のうち、いちばん早い日と遅い日
   * （会議録一覧にも無い会期だけ。本当の初日はこれより前のことがある）
   */
  datesSource?: "stream" | "minutes" | "known-days";
}

export interface ResultsIndex {
  sessionLinks: { title: string; url: string }[];
  /** 年ごとの一覧のページ */
  yearIndexLinks: string[];
}

/** 全角の数字を半角にし、空白をまとめる */
export function normalizeText(text: string): string {
  return text
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t\r\n　]+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return normalizeText(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, ""));
}

const ERA_BASE = { 令和: 2018, 平成: 1988 } as const;

function eraYear(era: keyof typeof ERA_BASE, year: string): number {
  return ERA_BASE[era] + (year === "元" ? 1 : Number(year));
}

/** 「令和8年9月30日」「令和元年5月1日」を YYYY-MM-DD にする。読めなければ null */
export function parseWarekiDate(text: string): string | null {
  const m = normalizeText(text).match(
    /(令和|平成)\s*(元|\d+)\s*年\s*(\d+)\s*月\s*(\d+)\s*日/
  );
  if (!m) return null;
  const year = eraYear(m[1] as keyof typeof ERA_BASE, m[2]);
  return `${year}-${m[3].padStart(2, "0")}-${m[4].padStart(2, "0")}`;
}

/** 題名「令和8年第3回（9月）定例会議案議決結果」から会期を読む */
export function parseSessionTitle(title: string): Pick<
  ScrapedSession,
  "slug" | "name" | "month" | "kind"
> {
  const m = normalizeText(title).match(
    /(令和|平成)\s*(元|\d+)\s*年\s*第\s*(\d+)\s*回\s*[（(]\s*(\d+)\s*月\s*[）)]\s*(定例会|臨時会)/
  );
  if (!m) throw new Error(`会期の題名を読めません: ${title}`);
  const era = m[1] as keyof typeof ERA_BASE;
  const eraYearText = m[2] === "元" ? "1" : m[2];
  const kind = m[5] as "定例会" | "臨時会";
  return {
    slug: `hitachi-${era === "令和" ? "r" : "h"}${eraYearText}-${m[3]}-${kind === "定例会" ? "teirei" : "rinji"}`,
    name: `${era}${m[2] === "元" ? "元" : m[2]}年第${m[3]}回${kind}`,
    month: Number(m[4]),
    kind,
  };
}

function anchors(html: string, baseUrl: string) {
  const list: { text: string; url: string }[] = [];
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].replace(/&amp;/g, "&");
    list.push({ text: stripTags(m[2]), url: new URL(href, baseUrl).toString() });
  }
  return list;
}

/** トップや年ごとの一覧のページから、会期のページと年の一覧のページへのリンクを集める */
export function parseResultsIndex(html: string, pageUrl: string): ResultsIndex {
  const sessionLinks: ResultsIndex["sessionLinks"] = [];
  const yearIndexLinks: string[] = [];
  for (const { text, url } of anchors(html, pageUrl)) {
    if (!url.includes("/gikai/kaigi_annai/1003722/")) continue;
    if (/(定例会|臨時会)議案議決結果$/.test(text) && !url.endsWith("/index.html")) {
      if (!sessionLinks.some((l) => l.url === url)) sessionLinks.push({ title: text, url });
    } else if (/年\s*議案議決結果$/.test(text) && url.endsWith("/index.html")) {
      if (!yearIndexLinks.includes(url)) yearIndexLinks.push(url);
    }
  }
  return { sessionLinks, yearIndexLinks };
}

/** リンクの文字の後ろの「（PDF 409.8 KB）」を外す */
function stripFileSize(text: string): string {
  return text.replace(/\s*[（(]\s*PDF[^）)]*[）)]\s*$/i, "").trim();
}

interface Cell {
  text: string;
  /** セルの中のリンク（件名から PDF にリンクしている会期） */
  href?: string;
}

function tableRows(tableHtml: string, pageUrl: string): Cell[][] {
  const rows: Cell[][] = [];
  for (const tr of tableHtml.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((c) => {
      const href = c[1].match(/<a\s[^>]*href="([^"]+)"/i)?.[1];
      return {
        text: stripFileSize(stripTags(c[1])),
        href: href ? new URL(href, pageUrl).toString() : undefined,
      };
    });
    if (cells.length > 0) rows.push(cells);
  }
  return rows;
}

/** 本会議録画のサイトの「会議名でさがす」から、会議名 → 日程のページ */
export function parseStreamSessionList(
  html: string,
  pageUrl: string
): { name: string; url: string }[] {
  return anchors(html, pageUrl)
    .filter((a) => a.url.includes("tpl=gikai_days_list"))
    .map((a) => ({ name: a.text, url: a.url }));
}

/**
 * 本会議録画のサイトの日程のページから、開会と閉会の日を読む（年は会期の年を使う）。
 * 見つからなければ null
 */
export function parseStreamSessionDays(
  html: string,
  year: number
): { startDate: string | null; endDate: string | null; days: string[] } {
  let startDate: string | null = null;
  let endDate: string | null = null;
  const days: string[] = [];
  for (const tr of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const text = stripTags(tr[1]);
    const m = text.match(/^(\d+)月(\d+)日/);
    if (!m) continue;
    const date = `${year}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
    days.push(date);
    if (text.includes("開会")) startDate ??= date;
    // 令和4年第1回定例会は「最終日」、それより後は「閉会」
    if (text.includes("閉会") || text.includes("最終日")) endDate = date;
  }
  return { startDate, endDate, days };
}

export interface MinutesLibraryTerm {
  /** 西暦の年（見出し「令和元年〔平成31年〕」は 2019） */
  year: number;
  /** 第何回か */
  number: number;
  kind: "定例会" | "臨時会";
  /** リンクの TermStart・TermEnd（本会議の会議録のある最初と最後の日） */
  startDate: string;
  endDate: string;
}

/**
 * 会議録（dbsr.jp）の「会議録一覧」（Template=search-library）から、年ごとの会期と
 * その期間（リンクの TermStart〜TermEnd）を読む
 */
export function parseMinutesLibrary(html: string): MinutesLibraryTerm[] {
  const terms: MinutesLibraryTerm[] = [];
  for (const dl of html.matchAll(/<dl[^>]*>([\s\S]*?)<\/dl>/gi)) {
    const dt = dl[1].match(/<dt[^>]*>([\s\S]*?)<\/dt>/i);
    if (!dt) continue;
    const y = stripTags(dt[1]).match(/^(令和|平成)\s*(元|\d+)\s*年/);
    if (!y) continue;
    const year = eraYear(y[1] as keyof typeof ERA_BASE, y[2]);
    for (const a of dl[1].matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const href = a[1].replace(/&amp;/g, "&");
      const start = href.match(/TermStart=(\d{4}-\d{2}-\d{2})/)?.[1];
      const end = href.match(/TermEnd=(\d{4}-\d{2}-\d{2})/)?.[1];
      const name = stripTags(a[2]).match(/^第\s*(\d+)\s*回\s*(定例会|臨時会)$/);
      if (!start || !end || !name) continue;
      terms.push({
        year,
        number: Number(name[1]),
        kind: name[2] as "定例会" | "臨時会",
        startDate: start,
        endDate: end,
      });
    }
  }
  return terms;
}

/** 会期キー（hitachi-r8-3-teirei）の西暦の年 */
export function slugYear(slug: string): number {
  const m = slug.match(/-([hr])(\d+)-/);
  if (!m) throw new Error(`会期キーを読めません: ${slug}`);
  return (m[1] === "r" ? 2018 : 1988) + Number(m[2]);
}

/** 会期のページ（議決結果の表と報告の表）を読む */
export function parseSessionPage(html: string, pageUrl: string): ScrapedSession {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1) throw new Error(`${pageUrl}: 題名がありません`);
  const sourceTitle = stripTags(h1[1]);
  const session = parseSessionTitle(sourceTitle);

  const bills: ScrapedBill[] = [];
  const reports: ScrapedReport[] = [];
  const elections: ScrapedElection[] = [];
  for (const t of html.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/gi)) {
    const caption = stripTags(t[1].match(/<caption[^>]*>([\s\S]*?)<\/caption>/i)?.[1] ?? "");
    const rows = tableRows(t[1], pageUrl);
    const header = [...t[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((c) => stripTags(c[1]));
    const isResultTable = header.some((h) => h.includes("議決結果")) || caption.includes("議決結果");
    const isElectionTable = !isResultTable && header.some((h) => h.includes("執行年月日"));
    const isReportTable =
      !isResultTable && !isElectionTable && (caption.includes("報告") || header.length === 2);
    const show = (row: Cell[]) => row.map((c) => c.text).join(" | ");
    if (isResultTable) {
      for (const row of rows) {
        if (row.length < 4) throw new Error(`${pageUrl}: 議決結果の行の列が足りません: ${show(row)}`);
        const decidedOn = parseWarekiDate(row[2].text);
        if (!decidedOn) throw new Error(`${pageUrl}: 議決年月日を読めません: ${row[2].text}`);
        const pdfUrl = row[1].href && /\.pdf$/i.test(row[1].href) ? row[1].href : undefined;
        bills.push({
          billNumberLabel: row[0].text.replace(/\s+/g, ""),
          title: row[1].text,
          decidedOn,
          resultLabel: row[3].text.replace(/\s+/g, ""),
          ...(pdfUrl ? { pdfUrl } : {}),
        });
      }
    } else if (isElectionTable) {
      for (const row of rows) {
        const heldOn = parseWarekiDate(row[2]?.text ?? "");
        if (!heldOn) throw new Error(`${pageUrl}: 執行年月日を読めません: ${show(row)}`);
        elections.push({
          billNumberLabel: row[0].text.replace(/\s+/g, ""),
          title: row[1].text,
          heldOn,
        });
      }
    } else if (isReportTable) {
      for (const row of rows) {
        reports.push({
          billNumberLabel: row[0].text.replace(/\s+/g, ""),
          title: row[1]?.text ?? "",
        });
      }
    } else {
      throw new Error(`${pageUrl}: 知らない表です（${caption || header.join("・")}）`);
    }
  }

  // 表の外（添付ファイルの欄）の PDF。表の中で件名からリンクしている PDF は各議案の pdfUrl に入れる
  const inTable = new Set(bills.map((b) => b.pdfUrl).filter(Boolean));
  const attachments = anchors(html, pageUrl)
    .filter((a) => /\.pdf$/i.test(a.url) && a.url.includes("/_page_/") && !inTable.has(a.url))
    .map((a) => ({ label: stripFileSize(a.text), url: a.url }));

  return { ...session, sourceUrl: pageUrl, sourceTitle, bills, reports, elections, attachments };
}
