import { describe, expect, it } from "vitest";
import {
  normalizeDayoriText,
  type PdfTextRun,
  parseDayoriQuestionPage,
  parseDayoriRepresentativePage,
} from "./parse-question-dayori";

/** 縦書きの1列（x が列、y が列の頭） */
const col = (str: string, x: number, y: number, size = 11, font?: string): PdfTextRun => ({
  str,
  size,
  x,
  y,
  width: 10.6,
  height: str.length * size,
  font,
});
/** 横組みの1行 */
const row = (str: string, x: number, y: number, size: number): PdfTextRun => ({
  str,
  size,
  x,
  y,
  width: str.length * size,
  height: size,
});

describe("normalizeDayoriText", () => {
  it("縦書き用のかっこをふつうのかっこにし、半角の空白を除く", () => {
    expect(normalizeDayoriText("﹁ま ち﹂︵仮称︶")).toBe("「まち」（仮称）");
  });
});

describe("parseDayoriQuestionPage", () => {
  // 第240集7面の上半分を小さくしたもの（紙面を読む順に並んでいる）
  const runs: PdfTextRun[] = [
    col("議員", 410, 724),
    col("道の駅の再整備に", 410, 691),
    col("ついて伺う。", 396, 734),
    col("産業経済部長", 169, 724),
    col("回遊性の向上を", 169, 645),
    col("図る。", 155, 734),
    { str: "道の駅の様子", size: 9, x: 180, y: 410, width: 60, height: 8.5 },
    col("●脱炭素社会の実現と地域価値の", 98, 563),
    col("向上", 84, 552),
    col("その他の質問", 123, 552),
    col("赤津", 517, 724, 14),
    col("光司", 517, 686, 14),
    col("議員", 517, 649, 14),
    col("（日立市政クラブ）", 517, 618),
    col("未来を見据えた", 476, 725),
  ];

  it("議員ごとに、問と答・その他の質問を紙面の順で読む", () => {
    const [block] = parseDayoriQuestionPage(runs);
    expect(block.name).toBe("赤津光司");
    expect(block.heading).toBe("未来を見据えた");
    expect(block.entries).toEqual([
      { kind: "問", speaker: "議員", text: "道の駅の再整備について伺う。" },
      { kind: "答", speaker: "産業経済部長", text: "回遊性の向上を図る。" },
    ]);
    expect(block.otherQuestions).toEqual(["脱炭素社会の実現と地域価値の向上"]);
    // 小さくした紙面なので列の頭の高さを見分けられず「並びが外れた字」も出るが、ここでは写真の説明だけ確かめる
    expect(block.warnings).toContain("横組みの字を外した: 道の駅の様子");
  });

  it("一般質問のページでなければ空", () => {
    expect(parseDayoriQuestionPage([col("委員会審査の概要", 371, 780, 25)])).toEqual([]);
  });
});

describe("parseDayoriRepresentativePage", () => {
  // 第238集7面（会派代表質問）を小さくしたもの。PDF の中では下の段が先に出てくる。
  // 字体：L=印、Q=問、A=答、H=題（題は本文と同じ大きさ）
  const s = 10.63;
  const runs: PdfTextRun[] = [
    // 下の段（段の頭 208.4）
    col("議員", 496.4, 197.7, s, "L"),
    col("行政経営改革プランの", 496.4, 165.0, s, "Q"),
    col("スタートに当たり伺う。", 482.3, 208.4, s, "Q"),
    col("市長", 454.0, 197.7, s, "L"),
    col("デジタル化を", 454.0, 165.0, s, "A"),
    col("加速させていく。", 439.8, 208.4, s, "A"),
    col("成し遂げたい。", 425.6, 208.4, s, "A"),
    // 上の段（段の頭 551.4）。縦書きの中に横組みの「12」がある
    col("議員", 482.4, 540.7, s, "L"),
    col("通算", 482.4, 508.0, s, "Q"),
    { str: "12", size: 8.5, x: 478.0, y: 492.0, width: 9.0, height: 8.5, font: "N" },
    col("年目の節目を迎", 482.2, 473.3, s, "Q"),
    col("えるに当たり伺う。", 468.1, 551.4, s, "Q"),
    col("市長", 340.5, 540.7, s, "L"),
    col("これまでを", 340.5, 508.6, s, "A"),
    col("振り返ると、", 326.3, 551.4, s, "A"),
    col("取り組んでいく。", 312.2, 551.4, s, "A"),
    // 題（右端の枠）
    col("行政経営改革", 528.6, 197.7, s, "H"),
    col("小川市政", 535.0, 540.7, s, "H"),
    // 面の頭・質問者・会派名・質問項目・名簿（本文に入れない）
    row("会派代表質問", 19.8, 780.0, 25),
    row("各会派３項目を選定し、質問と答弁を要約して掲載しています。ＱＲコードを読み取ると…", 19.8, 752.6, 8.5),
    row("日立市政クラブ", 36.0, 716.1, 17.72),
    row("質問は、蛭田 三雄 議員が行いました。", 181.4, 723.2, 9.92),
    row("1", 181.4, 691.5, 9.21),
    row("小川市政3期11年間の振り返りと", 196.7, 691.5, 9.21),
    row("佐藤 三夫（代表）", 36.9, 690.1, 9.92),
  ];

  it("段（上から）→列（右から）→列の中（上から）の順に並べ直し、印ごとに問と答に分ける", () => {
    const page = parseDayoriRepresentativePage(runs);
    expect(page).not.toBeNull();
    expect(page?.faction).toBe("日立市政クラブ");
    expect(page?.questioner).toBe("蛭田三雄");
    expect(page?.lead).toBe("各会派３項目を選定し、質問と答弁を要約して掲載しています。");
    expect(page?.headings).toEqual(["小川市政", "行政経営改革"]);
    expect(page?.entries).toEqual([
      { kind: "問", speaker: "議員", text: "通算12年目の節目を迎えるに当たり伺う。" },
      { kind: "答", speaker: "市長", text: "これまでを振り返ると、取り組んでいく。" },
      { kind: "問", speaker: "議員", text: "行政経営改革プランのスタートに当たり伺う。" },
      { kind: "答", speaker: "市長", text: "デジタル化を加速させていく。成し遂げたい。" },
    ]);
    expect(page?.warnings).toEqual([]);
  });

  it("一般質問の読み方では、この面から議員を読まない", () => {
    expect(parseDayoriQuestionPage(runs)).toEqual([]);
  });

  it("質問者の行が無い面は会派代表質問の面ではない（null）", () => {
    expect(parseDayoriRepresentativePage(runs.filter((r) => !r.str.startsWith("質問は、")))).toBeNull();
  });
});
