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

// 日立市版: 名簿があるのは平成23年5月からの4つの任期（今の任期と hitachi-member-terms.ts の3つ）。
// 笠間市の前の5期を前提にしたテストは、日立市のデータで書き直した（2026-12-16）

describe("TERM_ROSTERS", () => {
  it("今の任期と前の3つの任期（新しい順）", () => {
    expect(TERM_ROSTERS.map((t) => t.id)).toEqual([
      "2023-05",
      "2019-05",
      "2015-05",
      "2011-05",
    ]);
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

  it("前の任期の議長の期間（辞職の許可・逝去の日まで）", () => {
    const chair = (termId: string, key: string) =>
      getTermRoster(termId)?.members.find((m) => m.key === key)?.chairPeriods;
    expect(chair("2019-05", "茅根茂彦")).toEqual([
      { from: "2019-05-17", to: "2021-05-06" },
    ]);
    expect(chair("2019-05", "蛭田三雄")).toEqual([
      { from: "2021-05-18", to: "2023-04-30" },
    ]);
    expect(chair("2011-05", "飛田謙一")).toEqual([
      { from: "2011-05-17", to: "2013-05-15" },
      { from: "2013-05-17", to: "2015-04-30" },
    ]);
  });

  it("前の任期は28人から始まり、平成27年・令和元年の任期に退任が2人ずつ", () => {
    expect(
      TERM_ROSTERS.filter((t) => !t.isCurrent).map((t) => [
        t.id,
        countTermChanges(t),
      ])
    ).toEqual([
      ["2019-05", { initial: 28, joined: 0, left: 2 }],
      ["2015-05", { initial: 28, joined: 0, left: 2 }],
      ["2011-05", { initial: 28, joined: 0, left: 0 }],
    ]);
  });
});

describe("listMemberTerms / ALL_MEMBER_KEYS", () => {
  it("現職・今期の途中で退任した議員・前の任期の議員が議員ページのキーに入り、笠間市の議員は入らない", () => {
    expect(ALL_MEMBER_KEYS.has("吉田修一")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("照山晃央")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("茅根茂彦")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("樫村英紀")).toBe(true);
    expect(ALL_MEMBER_KEYS.has("畑岡洋二")).toBe(false);
    // 今の任期24人 + 前の任期だけの22人
    expect(ALL_MEMBER_KEYS.size).toBe(46);
  });

  it("出ていた任期を返す（新しい順）", () => {
    expect(listMemberTerms("佐藤三夫").map((e) => e.roster.id)).toEqual([
      "2023-05",
      "2019-05",
      "2015-05",
      "2011-05",
    ]);
    expect(listMemberTerms("藤森結花").map((e) => e.roster.id)).toEqual([
      "2023-05",
      "2019-05",
    ]);
    expect(listMemberTerms("畑岡洋二")).toEqual([]);
  });
});

describe("listPastMembersByLastJoined", () => {
  it("今の名簿の議員は入らず、最後の任期の新しい順・議席の順に並ぶ", () => {
    const keys = listPastMembersByLastJoined().map((m) => m.key);
    expect(keys).toEqual([
      "照山晃央",
      // 令和元年5月〜令和5年4月
      "千葉達夫",
      "杉本和子",
      "瀬谷幸伸",
      "伊藤健也",
      "青木俊一",
      "石井仁志",
      "白土仙三郎",
      "舘野清道",
      "茅根茂彦",
      // 平成27年5月〜平成31年4月
      "塚田明人",
      "髙安博明",
      "薄井五月",
      "大曽根勝正",
      "岡部光雄",
      "大庭弘美",
      "井上清",
      "内山英信",
      // 平成23年5月〜平成27年4月
      "樫村英紀",
      "黒澤信弘",
      "中川雅子",
      "村田悦雄",
      "助川吉洋",
    ]);
  });
});
