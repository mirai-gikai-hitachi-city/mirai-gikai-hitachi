import { describe, expect, it } from "vitest";
import {
  findPresidingGaps,
  listPresidingOfficers,
  type PresidingOfficer,
  splitRoleDate,
} from "./presiding-officers";
import { ALL_MEMBER_KEYS } from "./term-rosters";

// 日立市版: 議長・副議長の記録は平成23年5月からの4つの任期（今の任期と hitachi-member-terms.ts の3つ）。
// 笠間市の6つの任期を前提にしたテストは、日立市のデータで書き直した（2026-12-16）

const terms = listPresidingOfficers();
const termOf = (id: string) => {
  const term = terms.find((t) => t.roster.id === id);
  if (!term) throw new Error(`${id} が無い`);
  return term;
};

describe("listPresidingOfficers", () => {
  it("今の任期と前の3つの任期（新しい順）", () => {
    expect(terms.map((t) => t.roster.id)).toEqual([
      "2023-05",
      "2019-05",
      "2015-05",
      "2011-05",
    ]);
  });

  it("副議長は切れ目なくつながる。議長は令和7年5月14日（辞職の許可）〜16日（選挙）の間だけ空く", () => {
    const current = termOf("2023-05");
    expect(
      findPresidingGaps(
        current.viceChairs,
        current.firstSittingOn,
        current.roster
      )
    ).toEqual([]);
    expect(
      findPresidingGaps(current.chairs, current.firstSittingOn, current.roster)
    ).toEqual(["蛭田 三雄 の退任 2025-05-14 ≠ 吉田 修一 の就任 2025-05-16"]);
  });

  it("前の任期の副議長は切れ目なくつながり、議長は辞職・逝去から次の選挙までだけ空く", () => {
    const gaps = (id: string, role: "chairs" | "viceChairs") => {
      const term = termOf(id);
      return findPresidingGaps(term[role], term.firstSittingOn, term.roster);
    };
    for (const id of ["2019-05", "2015-05", "2011-05"]) {
      expect(gaps(id, "viceChairs"), id).toEqual([]);
    }
    expect(gaps("2019-05", "chairs")).toEqual([
      "茅根 茂彦 の退任 2021-05-06 ≠ 蛭田 三雄 の就任 2021-05-18",
    ]);
    expect(gaps("2015-05", "chairs")).toEqual([
      "岡部 光雄 の退任 2017-05-16 ≠ 岡部 光雄 の就任 2017-05-18",
    ]);
    expect(gaps("2011-05", "chairs")).toEqual([
      "飛田 謙一 の退任 2013-05-15 ≠ 飛田 謙一 の就任 2013-05-17",
    ]);
  });

  it("前の任期の議長・副議長（会議録の選挙・辞職・逝去の記録）", () => {
    const list = (id: string, role: "chairs" | "viceChairs") =>
      termOf(id)[role].map((o) => [o.key, o.from, o.to, o.endReason]);
    expect(list("2019-05", "chairs")).toEqual([
      ["茅根茂彦", "令和元年5月17日", "令和3年5月6日", "逝去"],
      ["蛭田三雄", "令和3年5月18日", "令和5年4月30日", "任期満了"],
    ]);
    expect(list("2019-05", "viceChairs")).toEqual([
      ["伊藤健也", "令和元年5月17日", "令和3年5月18日", "辞職を許可"],
      ["吉田修一", "令和3年5月18日", "令和5年4月30日", "任期満了"],
    ]);
    expect(list("2015-05", "viceChairs")).toEqual([
      ["青木俊一", "平成27年5月18日", "平成29年5月18日", "辞職を許可"],
      ["青木俊一", "平成29年5月18日", "平成31年4月30日", "任期満了"],
    ]);
    expect(list("2011-05", "chairs")).toEqual([
      ["飛田謙一", "平成23年5月17日", "平成25年5月15日", "辞職を許可"],
      ["飛田謙一", "平成25年5月17日", "平成27年4月30日", "任期満了"],
    ]);
  });
  it("全員が議員ページを持ち、出典がある", () => {
    for (const term of terms) {
      for (const o of [...term.chairs, ...term.viceChairs]) {
        expect(ALL_MEMBER_KEYS.has(o.key), o.key).toBe(true);
        expect(o.sources.length, o.key).toBeGreaterThan(0);
        expect(o.fromDate, o.key).not.toBeNull();
      }
    }
  });

  it("今の任期は、途中で替わった人は辞職の許可、今務めている人は終わりが無い", () => {
    for (const term of terms.filter((t) => t.roster.isCurrent)) {
      for (const officers of [term.chairs, term.viceChairs]) {
        for (const o of officers.slice(0, -1)) {
          expect(o.endReason, o.key).toBe("辞職を許可");
        }
        expect(officers.at(-1)?.endReason, term.roster.id).toBeNull();
      }
    }
  });

  it("今の任期は令和5年5月17日の選挙と令和7年5月の交代", () => {
    const current = termOf("2023-05");
    expect(current.chairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["蛭田三雄", "令和5年5月17日", "令和7年5月14日"],
      ["吉田修一", "令和7年5月16日", null],
    ]);
    expect(current.viceChairs.map((o) => [o.key, o.from, o.to])).toEqual([
      ["白石敦", "令和5年5月17日", "令和7年5月16日"],
      ["今野幸樹", "令和7年5月16日", null],
    ]);
  });
});

describe("splitRoleDate", () => {
  it("日付と、かっこ書きの理由に分ける", () => {
    expect(splitRoleDate("平成20年12月16日（辞職を許可）")).toEqual({
      date: "平成20年12月16日",
      note: "辞職を許可",
    });
    expect(splitRoleDate("令和2年12月16日")).toEqual({
      date: "令和2年12月16日",
      note: null,
    });
  });
});

describe("findPresidingGaps", () => {
  const officer = (
    fullName: string,
    fromDate: string,
    toDate: string | null
  ): PresidingOfficer => ({
    role: "議長",
    key: fullName,
    fullName,
    from: fromDate,
    to: toDate,
    fromDate,
    toDate,
    endReason: null,
    sources: ["会議録"],
  });
  const past = { endsOn: "2010-12-23", isCurrent: false };

  it("つながっていれば空", () => {
    expect(
      findPresidingGaps(
        [
          officer("甲", "2007-01-05", "2008-12-16"),
          officer("乙", "2008-12-16", "2010-12-23"),
        ],
        "2007-01-05",
        past
      )
    ).toEqual([]);
  });

  it("前の人の退任と次の人の就任がずれていれば知らせる", () => {
    expect(
      findPresidingGaps(
        [
          officer("甲", "2007-01-05", "2008-12-10"),
          officer("乙", "2008-12-16", "2010-12-23"),
        ],
        "2007-01-05",
        past
      )
    ).toHaveLength(1);
  });

  it("最初の会議の日に就任していない・任期の終わりまで届かない・誰もいないときも知らせる", () => {
    expect(
      findPresidingGaps(
        [officer("甲", "2007-02-01", "2010-12-01")],
        "2007-01-05",
        past
      )
    ).toHaveLength(2);
    expect(findPresidingGaps([], "2007-01-05", past)).toEqual(["記録なし"]);
  });

  it("今の任期は、最後の人が務めている途中（退任の日が無い）ならつながっている", () => {
    expect(
      findPresidingGaps([officer("甲", "2022-12-27", null)], "2022-12-27", {
        endsOn: "2026-12-23",
        isCurrent: true,
      })
    ).toEqual([]);
  });
});
