import { describe, expect, it } from "vitest";
import {
  compactForCompare,
  compactName,
  parseQuestionIndexPage,
  parseQuestionText,
  parseSessionName,
  parseStreamQuestionDay,
} from "./parse-questions";

describe("parseSessionName", () => {
  it("会期キーと西暦の年", () => {
    expect(parseSessionName("令和8年第3回定例会")).toEqual({
      sessionKey: "hitachi-r8-3-teirei",
      year: 2026,
      name: "令和8年第3回定例会",
    });
    expect(parseSessionName("令和元年第2回定例会").sessionKey).toBe(
      "hitachi-r1-2-teirei"
    );
    expect(parseSessionName("平成31年第1回定例会")).toMatchObject({
      sessionKey: "hitachi-h31-1-teirei",
      year: 2019,
    });
  });
});

describe("compactName", () => {
  it("空白と「議員」を除く", () => {
    expect(compactName("篠田　砂江子　議員")).toBe("篠田砂江子");
    expect(compactName("篠田砂江子　議員　")).toBe("篠田砂江子");
  });
});

const INDEX_HTML = `<main id="page"><h1>令和8年　定例会の一般質問・会派代表質問</h1>
<h2 id="group1">令和8年第1回定例会の会派代表質問</h2><p>…</p>
<ul class="objectlink"><li class="pdf"><a href="../../../_res/a/20260309_0002.pdf" target="_blank">会派代表質問発言通告一覧<img src="x.gif"></a></li></ul>
<table><caption>3月9日（月曜日）午前10時から</caption><thead><tr><th scope="col">発言順序</th><th scope="col">質問者</th><th scope="col">会派名</th></tr></thead>
<tbody><tr><td>1</td><td>蛭田　三雄　議員</td><td>日立市政クラブ</td></tr></tbody></table>
<h2 id="group2">令和8年第1回定例会の一般質問</h2>
<table class="w80"><caption>3月10日（火曜日）午前10時から</caption><thead><tr><th scope="col">発言順序</th><th scope="col">質問者</th><th scope="col">質問方式</th><th scope="col">質問予定時間</th></tr></thead>
<tbody><tr><td>1</td><td>篠田砂江子　議員</td><td>一問一答</td><td><p>40分（10時00分～10時40分）</p></td></tr></tbody></table>
<h2 id="group3">議会中継について</h2><p>…</p>
<div id="pagequest"><h2>このページについて</h2></div></main>`;

describe("parseQuestionIndexPage", () => {
  it("会期ごとの会派代表質問・一般質問の表と PDF を読む", () => {
    const sections = parseQuestionIndexPage(
      INDEX_HTML,
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html"
    );
    expect(sections).toHaveLength(2);
    expect(sections[0]).toMatchObject({
      kind: "representative",
      sessionKey: "hitachi-r8-1-teirei",
      pdfUrl: "https://www.city.hitachi.lg.jp/_res/a/20260309_0002.pdf",
      days: [
        {
          date: "2026-03-09",
          rows: [
            { order: 1, name: "蛭田　三雄", format: null, faction: "日立市政クラブ" },
          ],
        },
      ],
    });
    expect(sections[1]).toMatchObject({
      kind: "general",
      pdfUrl: null,
      days: [
        {
          date: "2026-03-10",
          rows: [{ order: 1, name: "篠田砂江子", format: "一問一答", faction: null }],
        },
      ],
    });
  });
});

const STREAM_HTML = `<table class="vodsearch resultlist">
<caption>令和8年第3回定例会　令和8年9月7日<small>（月）</small>　　本会議 一般質問</caption>
<tr class="font-90"><td><ul><li>　</li><li>　　</li></ul></td>
<td class="font-tt left pre-wrap">日程第１　議案第５５号から議案第５７号までについて</td>
<td><a href="/?tpl=play_vod&amp;inquiry_id=648" class="btn-base btn-play">再生</a></td></tr>
<tr class="font-90"><td><ul><li>日立市政クラブ</li><li>赤津　光司　議員</li></ul></td>
<td class="font-tt left pre-wrap">日程第２　市政に関する一般質問

１　未来を見据えた久慈地区の活性化について
 (1)　道の駅日立おさかなセンター周辺地区再整備を契機とした久慈地区の活性化の方向性について
３　学習障害を含む学習上の困難を抱える児童生徒の把握と適切な支援について
 (2)　支援の質の向上について
　　ア　教育的ニーズに応じた支援の在り方について
　　イ　ＩＣＴやＡＩを活用した支援について</td>
<td><a href="/?tpl=play_vod&amp;inquiry_id=649" class="btn-base btn-play">再生</a></td></tr>
</table>`;

describe("parseStreamQuestionDay", () => {
  it("質問者の行だけを読む（日程の説明の行は飛ばす）", () => {
    const day = parseStreamQuestionDay(
      STREAM_HTML,
      "https://hitachi-city.stream.jfit.co.jp/?tpl=gikai_result&gikai_day_id=219"
    );
    expect(day).toMatchObject({
      sessionName: "令和8年第3回定例会",
      date: "2026-09-07",
      kind: "general",
    });
    expect(day.rows).toHaveLength(1);
    expect(day.rows[0]).toMatchObject({
      faction: "日立市政クラブ",
      name: "赤津　光司",
      videoUrl:
        "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=649",
    });
  });
});

describe("parseQuestionText", () => {
  it("題・内容・細目に分ける", () => {
    const { outline, unreadLines } = parseQuestionText(
      [
        "日程第２　市政に関する一般質問",
        "",
        "１　未来を見据えた久慈地区の活性化について",
        " (1)　交流人口の拡大について",
        "２　支援について",
        "(1)　支援の質の向上について",
        "　　ア　教育的ニーズに応じた支援の在り方について",
        "　イ　ＩＣＴの活用について",
      ].join("\n")
    );
    expect(unreadLines).toEqual([]);
    expect(outline).toEqual([
      {
        title: "未来を見据えた久慈地区の活性化について",
        points: [{ text: "交流人口の拡大について", subPoints: [] }],
      },
      {
        title: "支援について",
        points: [
          {
            text: "支援の質の向上について",
            subPoints: [
              "教育的ニーズに応じた支援の在り方について",
              "ＩＣＴの活用について",
            ],
          },
        ],
      },
    ]);
  });

  it("印の無い行は前の行の続きとしてつなぎ、知らせる", () => {
    const { outline, unreadLines } = parseQuestionText(
      "１　長い題の\nつづき\n (1)　内容"
    );
    expect(outline[0].title).toBe("長い題のつづき");
    expect(unreadLines).toHaveLength(1);
  });
});

describe("compactForCompare", () => {
  it("空白・全角半角・(1) の印・日程の行の違いを除く", () => {
    expect(
      compactForCompare("日程第２　市政に関する一般質問\n１　題\n (1)　内容")
    ).toBe(compactForCompare("1 題 内容"));
  });
});
