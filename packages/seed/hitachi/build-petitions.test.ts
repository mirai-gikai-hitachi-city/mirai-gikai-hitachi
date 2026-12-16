import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildPetitions, formatSessionLabel, type PetitionSeed, type VotesIssueLite } from "./build-petitions";

const seeds = (
  JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "data/petitions.json"), "utf-8")) as {
    petitions: PetitionSeed[];
  }
).petitions;
// 生成と同じく、平成30年の号（votes-h30.json）も読む
const issues = ["data/votes-h30.json", "data/votes.json"].flatMap((file) => {
  const json = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, file), "utf-8")) as
    | { issues: VotesIssueLite[] }
    | VotesIssueLite[];
  return Array.isArray(json) ? json : json.issues;
});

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

  it("市のページの45件と会議録の55件で100件、うち29件に議員ごとの賛否がある", () => {
    expect(petitions).toHaveLength(100);
    expect(petitions.filter((p) => p.sourceKind === "city")).toHaveLength(45);
    expect(petitions.filter((p) => p.sourceKind === "minutes")).toHaveLength(55);
    expect(petitions.filter((p) => p.vote)).toHaveLength(29);
    expect(new Set(petitions.map((p) => p.id)).size).toBe(100);
  });

  it("会議録から写したのは、市のページに無い平成26〜30年・令和3年・令和8年第3回の会期だけ", () => {
    const sessions = new Set(petitions.filter((p) => p.sourceKind === "minutes").map((p) => p.session));
    for (const s of sessions) expect(s).toMatch(/^hitachi-(h2[6-9]-\d|h30-\d|r3-\d|r8-3)-teirei$/);
    const citySessions = new Set(petitions.filter((p) => p.sourceKind === "city").map((p) => p.session));
    for (const s of sessions) expect(citySessions.has(s)).toBe(false);
  });

  it("会議録から写したものは、付託先・受理番号・会議録の URL を持つ", () => {
    for (const p of petitions.filter((x) => x.sourceKind === "minutes")) {
      expect(p.committee).toMatch(/委員会$/);
      expect(p.number).not.toBeNull();
      expect(p.sourceUrl).toMatch(/^https:\/\/www\.city\.hitachi\.ibaraki\.dbsr\.jp\/index\.php\/9322474\?Template=doc-all-frame/);
      // 平成26年は会議録に請願文書表が無いので受理年月日が無い
      if (!p.session.startsWith("hitachi-h26-")) expect(p.receivedOn).not.toBeNull();
    }
  });

  it("平成28年の火葬場の陳情は、第4回で継続審査、平成29年第1回で採択（受理は平成28年）", () => {
    const list = petitions.filter((x) => x.title.includes("南部地区に火葬場"));
    expect(list.map((p) => [p.session, p.result, p.receivedOn])).toEqual([
      ["hitachi-h28-4-teirei", "継続審査", "平成28年11月28日"],
      ["hitachi-h29-1-teirei", "採択", "平成28年11月28日"],
    ]);
  });

  it("令和8年第3回の請願（受理番号3）は採択で、議案第58号の意見書につながる", () => {
    const p = petitions.find((x) => x.session === "hitachi-r8-3-teirei");
    expect(p?.number).toBe(3);
    expect(p?.result).toBe("採択");
    expect(p?.receivedOn).toBe("令和8年8月31日");
    expect(p?.title).toContain("教職員定数改善");
  });

  it("令和3年第2回の新産業廃棄物の請願・陳情5件は不採択で、議会だより第218集で○2・●24", () => {
    const list = petitions.filter((x) => x.session === "hitachi-r3-2-teirei" && x.committee?.includes("新産業廃棄物"));
    expect(list).toHaveLength(4);
    for (const p of list) {
      expect(p.result).toBe("不採択");
      expect(p.vote?.issue).toBe(218);
      expect(p.vote?.yes).toHaveLength(2);
      expect(p.vote?.no).toHaveLength(24);
    }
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
        "sourceKind",
        "committee",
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
    sourceKind: "city",
    sourceUrl: "https://example.test/",
    sourceUpdated: null,
    committee: null,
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
