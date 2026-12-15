/**
 * 日立市議会だより（市の公式サイトの「議会だより」のページ）を読み取る部品（純粋関数）。
 * 取得と書き出しは scrape-newsletters.ts が行う
 */
import { normalizeText } from "./parse-results";

export interface NewsletterLink {
  /** 号（第○集の○） */
  issue: number;
  /** その号のページ */
  url: string;
}

export interface NewsletterIndex {
  issues: NewsletterLink[];
  /** 「過去の情報」の年ごとの一覧のページ */
  yearIndexLinks: string[];
}

export interface NewsletterIssue {
  issue: number;
  pageUrl: string;
  pdfUrl: string;
  /** 「今号は、令和8年第3回定例会の内容を掲載しています」の会期の名前（臨時会を含むことがある） */
  sessionNames: string[];
}

/** 一覧のページから、各号のページと年ごとの一覧のページを取り出す */
export function parseNewsletterIndex(html: string, pageUrl: string): NewsletterIndex {
  const issues: NewsletterLink[] = [];
  const yearIndexLinks: string[] = [];
  const linkRe = /<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  for (const m of html.matchAll(linkRe)) {
    const href = m[1];
    if (!href.includes("koho_kocho/1003750/")) continue;
    const text = normalizeText(m[2].replace(/<[^>]+>/g, ""));
    const url = new URL(href, pageUrl).toString();
    const issueMatch = text.match(/議会だより第(\d+)集/);
    if (issueMatch) {
      const issue = Number(issueMatch[1]);
      if (!issues.some((i) => i.issue === issue)) issues.push({ issue, url });
      continue;
    }
    if (/日立市議会だより$/.test(text) && url.endsWith("/index.html") && url !== pageUrl) {
      if (!yearIndexLinks.includes(url)) yearIndexLinks.push(url);
    }
  }
  return { issues, yearIndexLinks };
}

/** 号のページから、PDF と載っている会期の名前を取り出す */
export function parseNewsletterIssuePage(html: string, pageUrl: string): NewsletterIssue {
  const title = html.match(/<h1>([\s\S]*?)<\/h1>/);
  const issueMatch = title ? normalizeText(title[1]).match(/第(\d+)集/) : null;
  if (!issueMatch) throw new Error(`${pageUrl}: 号が読み取れません`);
  const pdf = [...html.matchAll(/<a [^>]*href="([^"]+\.pdf)"[^>]*>([\s\S]*?)<\/a>/g)].find((m) =>
    /議会だより/.test(m[2])
  );
  if (!pdf) throw new Error(`${pageUrl}: PDF のリンクがありません`);
  const body = normalizeText(html.replace(/<[^>]+>/g, " "));
  const sentence = body.match(/今号は、?([^。]*?)の内容を掲載/);
  const sessionNames = sentence
    ? [...sentence[1].matchAll(/(令和|平成)(\d+|元)年第(\d+)回(定例会|臨時会)/g)].map((m) => m[0])
    : [];
  return {
    issue: Number(issueMatch[1]),
    pageUrl,
    pdfUrl: new URL(pdf[1], pageUrl).toString(),
    sessionNames,
  };
}
