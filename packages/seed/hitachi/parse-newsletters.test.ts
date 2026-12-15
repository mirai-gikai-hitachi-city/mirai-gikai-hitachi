import { describe, expect, it } from "vitest";
import { parseNewsletterIndex, parseNewsletterIssuePage } from "./parse-newsletters";

const INDEX = "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/index.html";

describe("parseNewsletterIndex", () => {
  it("各号のページと、過去の年の一覧のページを取り出す", () => {
    const html = `
      <h2>令和8年日立市議会だより</h2>
      <ul class="listcard clearfix">
        <li><a href="../../../gikai/koho_kocho/1003750/1019771/1021320.html"><span class="listcardimg"><img src="x.jpg" alt=""></span>日立市議会だより第240集 </a></li>
        <li><a href="../../../gikai/koho_kocho/1003750/1019771/1020580.html"><span class="listcardimg"><img src="y.jpg" alt=""></span>日立市議会だより第２３９集 </a></li>
      </ul>
      <h2>過去の情報</h2>
      <ul><li><a href="../../../gikai/koho_kocho/1003750/1020965/1009869/index.html">令和2年日立市議会だより</a></li></ul>
      <a href="/gikai/koho_kocho/1003750/index.html">議会だより</a>`;
    const result = parseNewsletterIndex(html, INDEX);
    expect(result.issues).toEqual([
      { issue: 240, url: "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1019771/1021320.html" },
      { issue: 239, url: "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1019771/1020580.html" },
    ]);
    expect(result.yearIndexLinks).toEqual([
      "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/index.html",
    ]);
  });
});

describe("parseNewsletterIssuePage", () => {
  it("号・PDF・載っている会期を取り出す", () => {
    const url = "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1019771/1021320.html";
    const html = `<h1>日立市議会だより第240集</h1>
      <h2>日立市議会だより第240集の発行について</h2>
      <p>今号は、令和8年第3回定例会の内容を掲載しています。</p>
      <ul class="objectlink"><li class="pdf"><a href="../../../../_res/projects/default_project/_page_/001/021/320/20261021_0001.pdf" target="_blank">日立市議会だより第240集 （PDF 5.5 MB）</a></li></ul>`;
    expect(parseNewsletterIssuePage(html, url)).toEqual({
      issue: 240,
      pageUrl: url,
      pdfUrl: "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/021/320/20261021_0001.pdf",
      sessionNames: ["令和8年第3回定例会"],
    });
  });

  it("PDF が無ければエラー", () => {
    expect(() => parseNewsletterIssuePage("<h1>日立市議会だより第1集</h1>", "https://example.jp/")).toThrow(/PDF/);
  });
});
