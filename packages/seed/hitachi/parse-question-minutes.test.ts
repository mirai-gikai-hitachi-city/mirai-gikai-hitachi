import { describe, expect, it } from "vitest";
import {
  formatFromMinutes,
  minutesHtmlToText,
  parseMinutesList,
  parseMinutesQuestionDay,
} from "./parse-question-minutes";

// 平成26年第1回定例会（第3日目）本文の書き方（会議録を短くしたもの）
const GENERAL_DAY = `
2014-03-11 | 平成26年第１回定例会（第３日目）　本文 | 日立市議会会議録
 日立市議会会議録
 2014-03-11 : 平成26年第１回定例会（第３日目）　本文
 ◯議長（飛田謙一君）　日程第１　市政に関する一般質問を行います。
　初めに、樫村議員に発言を許します。
　なお、質問は一括質問一括答弁方式により行います。
 ◯１４番（樫村英紀君）　◇登壇◇　おはようございます。
 ◯議長（飛田謙一君）　樫村議員の質問に対し、執行部からの御答弁を求めます。
 ◯都市建設部長（仙波義正君）　◇登壇◇　樫村議員の御質問にお答えいたします。
 ◯１４番（樫村英紀君）　◇登壇◇　要望を申し上げたいと思います。
 ◯議長（飛田謙一君）　以上で樫村議員の質問が終わりました。
　次に、大庭議員に発言を許します。
　なお、質問は分割質問分割答弁方式により行います。
 ◯１１番（大庭弘美君）　◇登壇◇　民主クラブの大庭弘美です。
 ◯議長（飛田謙一君）　以上で大庭議員の質問が終わりました。
　次に、添田議員に発言を許します。
　なお、質問は一問一答方式により行います。
 ◯５番（添田絹代君）　◇登壇◇　公明党の添田絹代です。
 ◯議長（飛田謙一君）　以上で添田議員の質問が終わりました。
 ◯議長（飛田謙一君）　日程第２　議案第１号についてを議題といたします。
 ◯１２番（薄井五月君）　◇登壇◇　公明党の薄井五月です。
`;

describe("parseMinutesQuestionDay", () => {
  it("一般質問の日程で発言を許された順と質問方式を読む（日程の外の発言は数えない）", () => {
    const day = parseMinutesQuestionDay(GENERAL_DAY);
    expect(day.date).toBe("2014-03-11");
    expect(day.kind).toBe("general");
    expect(day.speakers).toEqual([
      { name: "樫村英紀", seat: 14, format: "一括質問", formatText: "一括質問一括答弁" },
      { name: "大庭弘美", seat: 11, format: "分割質問", formatText: "分割質問分割答弁" },
      { name: "添田絹代", seat: 5, format: "一問一答", formatText: "一問一答" },
    ]);
  });

  it("会派代表質問の日（方式を言わない）", () => {
    const day = parseMinutesQuestionDay(`
 2014-03-10 : 平成26年第１回定例会（第２日目）　本文
 ◯議長（飛田謙一君）　日程第２　市政に関する会派代表質問を行います。
　初めに、ひたち未来、永山議員に発言を許します。
 ◯２５番（永山堯康君）　◇登壇◇　皆様おはようございます。
 ◯議長（飛田謙一君）　以上で永山議員の質問が終わりました。
　次に、民主クラブ、青木議員に発言を許します。
 ◯１９番（青木俊一君）　◇登壇◇　民主クラブの青木俊一です。
 ◯議長（飛田謙一君）　これをもちまして、市政に関する会派代表質問を終結いたします。
`);
    expect(day.kind).toBe("representative");
    expect(day.speakers.map((s) => [s.name, s.format])).toEqual([
      ["永山堯康", null],
      ["青木俊一", null],
    ]);
  });

  it("「方式によります」「方針により行います」の言い方も読む", () => {
    const day = parseMinutesQuestionDay(`
 2016-03-08 : 平成28年第１回定例会（第３日目）　本文
 ◯議長（佐藤三夫君）　日程第１　市政に関する一般質問を行います。
　次に、三代議員に発言を許します。
　なお、質問は分割質問分割答弁方式によります。
 ◯５番（三代勝也君）　◇登壇◇　公明党の三代勝也です。
 ◯議長（佐藤三夫君）　次に、三代議員に発言を許します。
　なお、質問は分割質問分割答弁方針により行います。
 ◯５番（三代勝也君）　◇登壇◇　公明党の三代勝也です。
`);
    expect(day.speakers.map((s) => s.format)).toEqual(["分割質問", "分割質問"]);
  });

  it("令和2年からの「日程第２、市政に関する一般質問を行います」（読点あり）も読む", () => {
    const day = parseMinutesQuestionDay(`
 2020-06-08 : 令和２年第２回定例会（第２日目）　本文
 ◯副議長（伊藤健也君）　日程第１、議案第５５号についてを議題といたします。
 ◯副議長（伊藤健也君）　日程第２、市政に関する一般質問を行います。
　初めに、藤森議員に発言を許します。なお、質問は一括質問により行います。
 ◯１番（藤森結花君）　◇登壇◇　市政に関する一般質問、発言通告に従いまして質問いたします。
`);
    expect(day.kind).toBe("general");
    expect(day.speakers.map((s) => s.name)).toEqual(["藤森結花"]);
  });

  it("一般質問の無い日は kind が null", () => {
    const day = parseMinutesQuestionDay(" 2014-03-13 : 平成26年第１回定例会（第５日目）　本文\n ◯議長（飛田謙一君）　日程第１　議案第１号…");
    expect(day).toEqual({ date: "2014-03-13", kind: null, speakers: [] });
  });
});

describe("formatFromMinutes", () => {
  it("議長の言った方式をデータの質問方式にする", () => {
    expect(formatFromMinutes("一問一答")).toBe("一問一答");
    expect(formatFromMinutes("一括質問一括答弁")).toBe("一括質問");
    expect(formatFromMinutes("分割質問分割答弁")).toBe("分割質問");
    expect(formatFromMinutes("総括質問")).toBeNull();
  });
});

describe("parseMinutesList", () => {
  it("文書の番号・開催日・題を読む", () => {
    const html = `<li><a href="/index.php/123?Template=document&amp;DocumentID=1120" class="x"><span>平成26年第１回定例会（第３日目）　本文</span></a>
<p>開催日: 2014-03-11</p></li>`;
    expect(parseMinutesList(html)).toEqual([
      { documentId: "1120", date: "2014-03-11", title: "平成26年第１回定例会（第３日目） 本文" },
    ]);
  });
});

describe("minutesHtmlToText", () => {
  it("タグを除き、段落ごとに改行する", () => {
    expect(minutesHtmlToText("<p>◯議長（飛田謙一君）&nbsp;日程第１</p><script>x</script><p>次に</p>")).toBe(
      "◯議長（飛田謙一君） 日程第１\n次に\n"
    );
  });
});
