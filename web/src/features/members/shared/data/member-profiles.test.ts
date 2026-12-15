import { describe, expect, it } from "vitest";
import { KASAMA_MEMBER_PROFILES } from "./kasama-member-profiles";
import {
  affiliationOf,
  COMMITTEE_ORDER,
  COUNCIL_SEATS,
  CURRENT_TERM_PRESIDING_OFFICERS,
  DEPARTED_MEMBERS,
  formatPresidingOfficerTerm,
  getMemberProfile,
  MEMBER_PROFILES,
  presidingOfficerTermsOf,
  ROSTER_SOURCES,
  toMemberKey,
  VACANT_SEATS,
} from "./member-profiles";

// 画面が使う名簿は日立市議会（hitachi-member-profiles.ts）。笠間市の名簿のテストは日立市のデータで書き直した（2026-12-16）

describe("CURRENT_TERM_PRESIDING_OFFICERS（今期の議長・副議長）", () => {
  const labels = (key: string) =>
    presidingOfficerTermsOf(key).map(formatPresidingOfficerTerm);

  it("期間は「役職（から〜まで）」の形で、今も務めていれば「まで」が空", () => {
    expect(labels("蛭田三雄")).toEqual([
      "議長（令和5年5月17日〜令和7年5月14日）",
    ]);
    expect(labels("白石敦")).toEqual([
      "副議長（令和5年5月17日〜令和7年5月16日）",
    ]);
    expect(labels("吉田修一")).toEqual(["議長（令和7年5月16日〜）"]);
    expect(labels("今野幸樹")).toEqual(["副議長（令和7年5月16日〜）"]);
  });

  it("今も務めている人は、名簿の役職（role）と一致する", () => {
    const now = CURRENT_TERM_PRESIDING_OFFICERS.filter((t) => t.to === null);
    expect(now.map((t) => t.role).sort()).toEqual(["副議長", "議長"].sort());
    for (const term of now) {
      expect(getMemberProfile(term.memberKey)?.role).toBe(term.role);
    }
    const withRole = Object.values(MEMBER_PROFILES).filter((p) => p.role);
    expect(withRole).toHaveLength(now.length);
  });

  it("どの期間にも出典がある", () => {
    for (const term of CURRENT_TERM_PRESIDING_OFFICERS) {
      expect(term.sources.length).toBeGreaterThan(0);
    }
  });
});

describe("MEMBER_PROFILES（日立市議会）", () => {
  const entries = Object.entries(MEMBER_PROFILES);

  it("議員名簿（令和8年10月31日現在）のとおり23人", () => {
    expect(entries).toHaveLength(23);
    expect(COUNCIL_SEATS).toBe(24);
  });

  it("キーは空白を除いたフルネームと一致する（賛否データの氏名と同じ形）", () => {
    for (const [key, profile] of entries) {
      expect(toMemberKey(profile.fullName)).toBe(key);
    }
  });

  it("フルネームとふりがなは「姓 名」の形", () => {
    for (const [, profile] of entries) {
      expect(profile.fullName).toMatch(/^\S+ \S+$/);
      expect(profile.reading).toMatch(/^\S+ \S+$/);
    }
  });

  it("字体は公式の記載どおり（堯・毅）", () => {
    expect(getMemberProfile("永山堯康")?.fullName).toBe("永山 堯康");
    expect(getMemberProfile("伊藤智毅")?.fullName).toBe("伊藤 智毅");
  });

  it("議席は1〜定数の中で重ならない（議席の欠けは退任した照山晃央議員の11番だけ）", () => {
    const seats = entries.map(([, p]) => p.seat).sort((a, b) => a - b);
    expect(new Set(seats).size).toBe(seats.length);
    const missing = Array.from(
      { length: COUNCIL_SEATS },
      (_, i) => i + 1
    ).filter((seat) => !seats.includes(seat));
    expect(missing).toEqual([11]);
    // 欠員の議席番号は公式名簿で確かめられないので VACANT_SEATS には入れていない
    expect(VACANT_SEATS).toEqual([]);
  });

  it("会派ごとの人数は会派及び所属議員名簿（令和8年10月30日現在）と同じ", () => {
    const count = new Map<string, number>();
    for (const [, p] of entries) {
      const label = affiliationOf(p) ?? "";
      count.set(label, (count.get(label) ?? 0) + 1);
    }
    expect(Object.fromEntries(count)).toEqual({
      日立市政クラブ: 8,
      民主クラブ: 7,
      公明党: 4,
      "無会派（政友会）": 1,
      "無会派（市民ネットワーク風）": 1,
      "無会派（日本共産党）": 1,
      "無会派（アクティブひたち）": 1,
    });
  });

  it("所属委員会は名簿の委員会名だけで、委員会ごとの人数は所属委員会別議員名簿（令和8年12月3日現在）と同じ", () => {
    const count = new Map<string, number>();
    for (const [, p] of entries) {
      for (const text of p.committees) {
        const name = text.replace(/（(委員長|副委員長)）$/, "");
        expect(COMMITTEE_ORDER, text).toContain(name);
        count.set(name, (count.get(name) ?? 0) + 1);
      }
    }
    // 教育福祉委員会は照山議員の退任で7人。環境建設委員会は吉田議長（名簿ではかっこ書き）を含めて8人
    expect(Object.fromEntries(count)).toEqual({
      総務産業委員会: 8,
      教育福祉委員会: 7,
      環境建設委員会: 8,
      議会運営委員会: 8,
      幹線道路整備促進特別委員会: 8,
      ジャイアントパンダ誘致推進特別委員会: 8,
      新産業廃棄物最終処分場整備調査特別委員会: 8,
      共創プロジェクト推進特別委員会: 8,
      日立市基本計画特別委員会: 8,
      広報広聴委員会: 8,
    });
  });

  it("委員長・副委員長は委員会ごとに1人ずつ", () => {
    for (const position of ["委員長", "副委員長"]) {
      const names = Object.values(MEMBER_PROFILES).flatMap((p) =>
        p.committees
          .filter((c) => c.endsWith(`（${position}）`))
          .map((c) => c.replace(`（${position}）`, ""))
      );
      expect(new Set(names).size, position).toBe(names.length);
      expect(names.length, position).toBe(COMMITTEE_ORDER.length);
    }
  });

  it("出典はすべて日立市公式ウェブサイトのページ", () => {
    for (const source of ROSTER_SOURCES) {
      expect(source.url).toMatch(/^https:\/\/www\.city\.hitachi\.lg\.jp\//);
    }
  });

  it("名簿に無い人やプロトタイプのプロパティ名は null", () => {
    expect(getMemberProfile("照山晃央")).toBeNull();
    expect(getMemberProfile("constructor")).toBeNull();
  });

  it("笠間市の議員は画面の名簿に入らない", () => {
    for (const key of Object.keys(KASAMA_MEMBER_PROFILES)) {
      expect(getMemberProfile(key), key).toBeNull();
    }
  });
});

describe("DEPARTED_MEMBERS（今期の途中で退任した議員）", () => {
  it("照山晃央議員（議席11番・日立市政クラブ）。退任の日は未確認と書く", () => {
    expect(DEPARTED_MEMBERS.map((m) => m.fullName)).toEqual(["照山 晃央"]);
    const [teruyama] = DEPARTED_MEMBERS;
    expect(teruyama.seat).toBe(11);
    expect(affiliationOf(teruyama)).toBe("日立市政クラブ");
    expect(teruyama.leftOn).toContain("未確認");
    expect(teruyama.sources.length).toBeGreaterThan(0);
  });
});
