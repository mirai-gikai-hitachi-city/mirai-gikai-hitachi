import { describe, expect, it } from "vitest";
import {
  findPresidingGaps,
  listPresidingOfficers,
  type PresidingOfficer,
  splitRoleDate,
} from "./presiding-officers";
import { ALL_MEMBER_KEYS } from "./term-rosters";

// 日立市版: 議長・副議長の記録があるのは今の任期（令和5年5月〜）だけ。
// 笠間市の6つの任期を前提にしたテストは、日立市のデータで書き直した（2026-12-16）

const terms = listPresidingOfficers();

describe("listPresidingOfficers", () => {
  it("今の任期だけ", () => {
    expect(terms.map((t) => t.roster.id)).toEqual(["2023-05"]);
  });

  it("副議長は切れ目なくつながる。議長は令和7年5月14日（辞職の許可）〜16日（選挙）の間だけ空く", () => {
    const [current] = terms;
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

  it("全員が議員ページを持ち、出典がある", () => {
    for (const term of terms) {
      for (const o of [...term.chairs, ...term.viceChairs]) {
        expect(ALL_MEMBER_KEYS.has(o.key), o.key).toBe(true);
        expect(o.sources.length, o.key).toBeGreaterThan(0);
        expect(o.fromDate, o.key).not.toBeNull();
      }
    }
  });

  it("途中で替わった人は辞職の許可、今務めている人は終わりが無い", () => {
    for (const term of terms) {
      for (const officers of [term.chairs, term.viceChairs]) {
        for (const o of officers.slice(0, -1)) {
          expect(o.endReason, o.key).toBe("辞職を許可");
        }
        expect(officers.at(-1)?.endReason, term.roster.id).toBeNull();
      }
    }
  });

  it("今の任期は令和5年5月17日の選挙と令和7年5月の交代", () => {
    const current = terms[0];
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
