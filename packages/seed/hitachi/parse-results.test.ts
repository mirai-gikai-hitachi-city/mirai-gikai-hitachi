import { describe, expect, it } from "vitest";
import results from "./data/results.json" with { type: "json" };
import {
  parseMinutesLibrary,
  parseResultsIndex,
  parseSessionPage,
  parseSessionTitle,
  parseStreamSessionDays,
  parseWarekiDate,
} from "./parse-results";

const PAGE = "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/1015672/1016552.html";

describe("parseWarekiDate", () => {
  it("令和・平成・元年・全角の数字を読む", () => {
    expect(parseWarekiDate("令和8年9月30日")).toBe("2026-09-30");
    expect(parseWarekiDate("令和元年5月1日")).toBe("2019-05-01");
    expect(parseWarekiDate("平成31年３月２２日")).toBe("2019-03-22");
    expect(parseWarekiDate("9月30日")).toBeNull();
  });
});

describe("parseSessionTitle", () => {
  it("題名から会期キーと名前を作る", () => {
    expect(parseSessionTitle("令和8年第3回（9月）定例会議案議決結果")).toEqual({
      slug: "hitachi-r8-3-teirei",
      name: "令和8年第3回定例会",
      month: 9,
      kind: "定例会",
    });
    expect(parseSessionTitle("令和元年第1回（5月）臨時会議案議決結果")).toMatchObject({
      slug: "hitachi-r1-1-rinji",
      name: "令和元年第1回臨時会",
    });
  });
});

describe("parseResultsIndex", () => {
  it("会期のページと年の一覧を分ける", () => {
    const html = `
      <a href="../../../gikai/kaigi_annai/1003722/1018685/index.html">令和8年 議案議決結果</a>
      <a href="../../../gikai/kaigi_annai/1003722/1018685/1021276.html">令和8年第3回（9月）定例会議案議決結果</a>
      <a href="../../../gikai/index.html">日立市議会</a>`;
    const index = parseResultsIndex(html, "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/index.html");
    expect(index.sessionLinks).toEqual([
      {
        title: "令和8年第3回（9月）定例会議案議決結果",
        url: "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/1018685/1021276.html",
      },
    ]);
    expect(index.yearIndexLinks).toEqual([
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/1018685/index.html",
    ]);
  });
});

describe("parseSessionPage", () => {
  const html = `
    <h1>令和7年第2回（5月）臨時会議案議決結果</h1>
    <table><caption>審議した議案の議決結果</caption>
      <tr><th>議案番号</th><th>議案の名称</th><th>議決年月日</th><th>議決結果</th></tr>
      <tr><td>議案第45号</td><td><ul class="objectlink"><li class="pdf"><a href="../../../../_res/projects/default_project/_page_/001/016/552/202505_0045.pdf">日立市監査委員選任の同意を求めることについて （PDF 42.8 KB）<img alt=""></a></li></ul></td><td>令和7年5月16日</td><td>選任同意</td></tr>
    </table>
    <table class="w90"><caption>＜参考＞</caption>
      <thead><tr><th>議案番号</th><th>議案の名称</th><th>執行年月日</th></tr></thead>
      <tbody><tr><td>選挙第1号</td><td>日立市議会議長の選挙について</td><td>令和7年5月16日</td></tr></tbody>
    </table>`;

  it("議決結果・選挙の表を読み、件名の後ろのファイルの大きさを外す", () => {
    const session = parseSessionPage(html, PAGE);
    expect(session.slug).toBe("hitachi-r7-2-rinji");
    expect(session.bills).toEqual([
      {
        billNumberLabel: "議案第45号",
        title: "日立市監査委員選任の同意を求めることについて",
        decidedOn: "2025-05-16",
        resultLabel: "選任同意",
        pdfUrl: "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/016/552/202505_0045.pdf",
      },
    ]);
    expect(session.elections).toEqual([
      { billNumberLabel: "選挙第1号", title: "日立市議会議長の選挙について", heldOn: "2025-05-16" },
    ]);
    // 件名からリンクしている PDF は添付ファイルの欄に重ねない
    expect(session.attachments).toEqual([]);
  });

  it("知らない表があれば止める", () => {
    expect(() =>
      parseSessionPage(`<h1>令和8年第3回（9月）定例会議案議決結果</h1><table><caption>その他</caption><tr><th>a</th><th>b</th><th>c</th></tr></table>`, PAGE)
    ).toThrow("知らない表");
  });
});

describe("parseMinutesLibrary", () => {
  it("会議録一覧の年の見出しとリンクの期間を読む（令和元年〔平成31年〕は 2019）", () => {
    const html = `
      <dl class="cell">
        <dt class="cell__title">令和元年〔平成31年〕</dt>
        <dd class="cell__item"><a href="/index.php/9322474?Template=list&amp;QueryType=New&amp;Cabinet=1&amp;TermStart=2019-03-06&amp;TermEnd=2019-03-22">第１回定例会</a></dd>
        <dd class="cell__item"><a href="/index.php/9322474?Template=list&amp;QueryType=New&amp;Cabinet=2&amp;TermStart=2019-05-15&amp;TermEnd=2019-05-20">第１回臨時会</a></dd>
      </dl>`;
    expect(parseMinutesLibrary(html)).toEqual([
      { year: 2019, number: 1, kind: "定例会", startDate: "2019-03-06", endDate: "2019-03-22" },
      { year: 2019, number: 1, kind: "臨時会", startDate: "2019-05-15", endDate: "2019-05-20" },
    ]);
  });
});

describe("results.json の会期の初日・最終日", () => {
  it("録画か会議録一覧で確かめた日で、議決年月日は会期の中にある", () => {
    for (const s of results.sessions) {
      expect(["stream", "minutes"], s.slug).toContain(s.datesSource);
      for (const b of s.bills) {
        expect(b.decidedOn >= s.startDate && b.decidedOn <= s.endDate, `${s.slug} ${b.billNumberLabel}`).toBe(true);
      }
    }
    expect(results.sessions.find((s) => s.slug === "hitachi-h31-1-teirei")).toMatchObject({
      startDate: "2019-03-06",
      endDate: "2019-03-22",
      datesSource: "minutes",
    });
  });
});

describe("parseStreamSessionDays", () => {
  it("開会と閉会・最終日の日を読む", () => {
    const html = `<tr><td>3月2日（水）</td><td>本会議 開会</td></tr>
      <tr><td>3月8日（火）</td><td>本会議 一般質問</td></tr>
      <tr><td>3月23日（水）</td><td>本会議 最終日</td></tr>`;
    expect(parseStreamSessionDays(html, 2022)).toEqual({
      startDate: "2022-03-02",
      endDate: "2022-03-23",
      days: ["2022-03-02", "2022-03-08", "2022-03-23"],
    });
  });

  it("一般質問の日しか無ければ初日・最終日は null", () => {
    const html = `<tr><td>12月9日（月）</td><td>本会議 一般質問</td></tr>`;
    expect(parseStreamSessionDays(html, 2019)).toMatchObject({ startDate: null, endDate: null });
  });
});
