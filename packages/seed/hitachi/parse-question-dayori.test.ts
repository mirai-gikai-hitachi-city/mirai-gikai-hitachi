import { describe, expect, it } from "vitest";
import { normalizeDayoriText, type PdfTextRun, parseDayoriQuestionPage } from "./parse-question-dayori";

/** 縦書きの1列（x が列、y が列の頭） */
const col = (str: string, x: number, y: number, size = 11): PdfTextRun => ({
  str,
  size,
  x,
  y,
  width: 10.6,
  height: str.length * size,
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
