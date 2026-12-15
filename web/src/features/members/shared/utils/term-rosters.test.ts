import { describe, expect, it } from "vitest";
import {
  ALL_MEMBER_KEYS,
  CURRENT_TERM_ID,
  countTermChanges,
  getTermRoster,
  listMemberTerms,
  listPastMembersByLastJoined,
  TERM_ROSTERS,
} from "./term-rosters";

// 日立市版: 名簿があるのは今の任期（令和5年5月〜令和9年4月）だけ。
// 笠間市の前の5期を前提にしたテストは、日立市のデータで書き直した（2026-12-16）

describe("TERM_ROSTERS", () => {
  it("今の任期だけ（日立市の前の任期の名簿はまだ無い）", () => {
    expect(TERM_ROSTERS.map((t) => t.id)).toEqual(["2023-05"]);
    expect(TERM_ROSTERS[0].id).toBe(CURRENT_TERM_ID);
    expect(TERM_ROSTERS[0].isCurrent).toBe(true);
    expect(TERM_ROSTERS[0].startsOn).toBe("2023-05-01");
    expect(TERM_ROSTERS[0].endsOn).toBe("2027-04-30");
  });

  it("在任の始まり・終わりは任期の中にあり、始まり ≦ 終わり", () => {
    for (const term of TERM_ROSTERS) {
      for (const m of term.members) {
        expect(m.servedFrom >= term.startsOn, `${term.id} ${m.key}`).toBe(true);
        expect(m.servedTo <= term.endsOn, `${term.id} ${m.key}`).toBe(true);
        expect(m.servedFrom <= m.servedTo, `${term.id} ${m.key}`).toBe(true);
      }
    }
  });

  it("今期は期の初めからの24人（うち退任1人）、補欠選挙は無い", () => {
    const current = getTermRoster(CURRENT_TERM_ID);
    if (!current) throw new Error("今期が無い");
    expect(countTermChanges(current)).toEqual({
      initial: 24,
      joined: 0,
      left: 1,
    });
    // 今の議長も議長になった日が分かっているので、断りの印は立たない
    expect(current.members.some((m) => m.isChairNow)).toBe(false);
  });

  it("今期の議長の期間を会議録の日付から読む（蛭田→吉田）", () => {
    const current = getTermRoster(CURRENT_TERM_ID);
    const chair = (key: string) =>
      current?.members.find((m) => m.key === key)?.chairPeriods;
    expect(chair("蛭田三雄")).toEqual([
      { from: "2023-05-17", to: "2025-05-14" },
    ]);
    expect(chair("吉田修一")).toEqual([
      { from: "2025-05-16", to: "2027-04-30" },
    ]);
    // 副議長は議長の期間に入れない
    expect(chair("白石敦")).toEqual([]);
    expect(chair("今野幸樹")).toEqual([]);
  });

  it("退任の日が分からない人は、表示用の文の最初の日付で区切る", () => {
    const teruyama = getTermRoster(CURRENT_TERM_ID)?.members.find(
      (m) => m.key === "照山晃央"
    );
    expect(teruyama?.seat).toBe(11);
    expect(teruyama?.servedTo).toBe("2026-09-30");
  });
});

describe("listMemberTerms / ALL_MEMBER_KEYS", () => {
  it("現職と今期の途中で退任した議員が議員ページのキーに入り、笠間市の議員は入らない", () => {
    expect(ALL_MEMBER_KEYS.has("吉田修一")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("照山晃央")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("畑岡洋二")).toBe(false);
    expect(ALL_MEMBER_KEYS.size).toBe(24);
  });

  it("出ていた任期を返す", () => {
    expect(listMemberTerms("佐藤三夫").map((e) => e.roster.id)).toEqual([
      "2023-05",
    ]);
    expect(listMemberTerms("畑岡洋二")).toEqual([]);
  });
});

describe("listPastMembersByLastJoined", () => {
  it("今の名簿の議員は入らず、今期の途中で退任した人は入る", () => {
    const keys = listPastMembersByLastJoined().map((m) => m.key);
    expect(keys).toEqual(["照山晃央"]);
  });
});
