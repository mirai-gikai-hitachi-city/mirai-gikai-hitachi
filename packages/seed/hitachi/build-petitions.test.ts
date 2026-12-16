import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildPetitions, formatSessionLabel, type PetitionSeed, type VotesIssueLite } from "./build-petitions";

const seeds = (
  JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "data/petitions.json"), "utf-8")) as {
    petitions: PetitionSeed[];
  }
).petitions;
const issues = (
  JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "data/votes.json"), "utf-8")) as {
    issues: VotesIssueLite[];
  }
).issues;

describe("formatSessionLabel", () => {
  it("令和元年・平成31年の書き方にする", () => {
    expect(formatSessionLabel("hitachi-r1-3-teirei")).toBe("令和元年第3回定例会");
    expect(formatSessionLabel("hitachi-h31-1-teirei")).toBe("平成31年第1回定例会");
  });
});

describe("buildPetitions（実データ）", () => {
  const { petitions, problems } = buildPetitions(seeds, issues);

  it("審議結果と議会だよりの○●が食い違わない", () => {
    expect(problems).toEqual([]);
  });

  it("平成31年〜令和8年の45件、うち18件に議員ごとの賛否がある", () => {
    expect(petitions).toHaveLength(45);
    expect(petitions.filter((p) => p.vote)).toHaveLength(18);
    expect(new Set(petitions.map((p) => p.id)).size).toBe(45);
  });

  it("令和7年第2回の核兵器禁止条約の請願は、紙面の請願第4号（○3・●19）", () => {
    const p = petitions.find((x) => x.session === "hitachi-r7-2-teirei" && x.title.includes("核兵器"));
    expect(p?.result).toBe("不採択");
    expect(p?.vote?.yes).toHaveLength(3);
    expect(p?.vote?.no).toHaveLength(19);
  });

  it("提出者の氏名は持たない", () => {
    // 件名に「提出者」を含むものがあるので、欄の名前で確かめる
    const keys = new Set(seeds.flatMap((s) => Object.keys(s)));
    expect([...keys].sort()).toEqual(
      [
        "documentUrl",
        "kind",
        "number",
        "receivedOn",
        "result",
        "session",
        "sourceUpdated",
        "sourceUrl",
        "title",
        "vote",
      ].sort()
    );
  });
});

describe("buildPetitions（食い違いを見つける）", () => {
  const table = {
    session: "hitachi-r9-1-teirei",
    kind: "請願・陳情",
    members: [
      { name: "甲", faction: "A" },
      { name: "乙", faction: "A" },
      { name: "丙", faction: "B" },
    ],
    rows: [
      { label: "1", marks: "○○●" },
      { label: "2", marks: null, text: "継続審査" },
    ],
  };
  const issue: VotesIssueLite = { issue: 999, pageUrl: "https://example.test/999", tables: [table] };
  const base: PetitionSeed = {
    session: "hitachi-r9-1-teirei",
    receivedOn: null,
    number: 1,
    kind: "請願",
    title: "テストの請願",
    result: "採択",
    documentUrl: null,
    sourceUrl: "https://example.test/",
    sourceUpdated: null,
    vote: { issue: 999, label: "1" },
  };

  it("合っていれば賛否を添える", () => {
    const { petitions, problems } = buildPetitions([base], [issue]);
    expect(problems).toEqual([]);
    expect(petitions[0].vote?.yes.map((m) => m.name)).toEqual(["甲", "乙"]);
    expect(petitions[0].vote?.no.map((m) => m.name)).toEqual(["丙"]);
  });

  it("不採択なのに○が多いと知らせる", () => {
    const { problems } = buildPetitions([{ ...base, result: "不採択" }], [issue]);
    expect(problems).toHaveLength(1);
  });

  it("紙面が継続審査なのに結果が違うと知らせる", () => {
    const { problems } = buildPetitions([{ ...base, vote: { issue: 999, label: "2" } }], [issue]);
    expect(problems).toHaveLength(1);
  });

  it("行が無いと知らせる", () => {
    const { problems } = buildPetitions([{ ...base, vote: { issue: 999, label: "9" } }], [issue]);
    expect(problems).toHaveLength(1);
  });
});
