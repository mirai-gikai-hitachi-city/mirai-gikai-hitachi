/**
 * 平成26年第1回定例会〜平成30年第4回定例会（results-h26-h30.json・votes-h30.json）のテスト
 */
import { describe, expect, it } from "vitest";
import resultsH26H30 from "./data/results-h26-h30.json" with { type: "json" };
import votesH30 from "./data/votes-h30.json" with { type: "json" };
import { buildBillContent, buildMemberVotes } from "./csv-rows";
import { HITACHI_SESSIONS } from "./sessions";

const OLD = HITACHI_SESSIONS.filter((s) => /^hitachi-h(2[6-9]|30)-/.test(s.slug));
const find = (slug: string) => HITACHI_SESSIONS.find((s) => s.slug === slug)!;

describe("平成26〜30年の会期", () => {
  it("22会期（定例会20・臨時会2）で、平成31年第1回定例会より前に並ぶ", () => {
    expect(OLD).toHaveLength(22);
    expect(OLD.filter((s) => s.slug.endsWith("-rinji")).map((s) => s.slug)).toEqual([
      "hitachi-h27-1-rinji",
      "hitachi-h29-1-rinji",
    ]);
    expect(HITACHI_SESSIONS[0].slug).toBe("hitachi-h26-1-teirei");
    expect(HITACHI_SESSIONS[22].slug).toBe("hitachi-h31-1-teirei");
  });

  it("会期の初日・最終日は会議録の期間（平成26年第1回定例会は3月5日〜25日）", () => {
    const s = find("hitachi-h26-1-teirei");
    expect([s.startDate, s.endDate]).toEqual(["2014-03-05", "2014-03-25"]);
    expect(s.datesNote).toBeUndefined();
    const r = find("hitachi-h27-1-rinji");
    expect([r.startDate, r.endDate]).toEqual(["2015-05-14", "2015-05-19"]);
  });

  it("議案番号は会期の中で1つずつ続き、年の初めの定例会は議案第1号から", () => {
    for (const s of OLD) {
      const nums = s.bills.map((b) => Number(b.billNumberLabel.match(/^議案第(\d+)号$/)![1]));
      for (let k = 1; k < nums.length; k++) expect(nums[k], `${s.slug} ${nums[k]}`).toBe(nums[k - 1] + 1);
      if (s.slug.endsWith("-1-teirei")) expect(nums[0], s.slug).toBe(1);
    }
  });

  it("年の中で番号が前の会期から続く（平成29年: 第1回定例会〜第27号、臨時会28〜33号、第2回定例会34号〜）", () => {
    const n = (slug: string) => find(slug).bills.map((b) => b.billNumberLabel);
    expect(n("hitachi-h29-1-teirei").at(-1)).toBe("議案第27号");
    expect(n("hitachi-h29-1-rinji")).toEqual(["議案第28号", "議案第29号", "議案第30号", "議案第31号", "議案第32号", "議案第33号"]);
    expect(n("hitachi-h29-2-teirei")[0]).toBe("議案第34号");
  });

  it("件名は議会だよりのとおり（抜き取り）", () => {
    const title = (slug: string, label: string) => find(slug).bills.find((b) => b.billNumberLabel === label)?.title;
    expect(title("hitachi-h26-1-teirei", "議案第1号")).toBe("平成26年度日立市一般会計予算");
    expect(title("hitachi-h26-1-teirei", "議案第39号")).toBe("日立市副市長選任の同意を求めることについて");
    expect(title("hitachi-h27-1-rinji", "議案第36号")).toBe(
      "専決処分について（日立市市税条例等の一部を改正する条例の制定について）"
    );
    // 第193集の紙面は「議案第46条」（誤植）
    expect(title("hitachi-h27-2-teirei", "議案第46号")).toBe("市道路線の認定について");
    expect(title("hitachi-h30-4-teirei", "議案第93号")).toBe("人権擁護委員候補者の推薦につき意見を求めることについて");
  });

  it("議決日は会期の中で、結果は決まった言葉", () => {
    for (const s of OLD) {
      for (const b of s.bills) {
        expect(b.decidedOn >= s.startDate && b.decidedOn <= s.endDate, `${s.slug} ${b.billNumberLabel}`).toBe(true);
      }
    }
    const labels = new Set(OLD.flatMap((s) => s.bills.map((b) => b.resultLabel)));
    for (const l of labels) expect(["原案可決", "原案承認", "原案認定", "選任同意", "任命同意", "推薦同意", "同意"]).toContain(l);
  });

  it("平成26〜29年は議決結果の出典が会議録、平成30年は議会だよりの表", () => {
    for (const s of OLD) {
      expect(s.resultSource, s.slug).toBe(s.slug.startsWith("hitachi-h30-") ? undefined : "minutes");
      expect(s.sourceTitle).toMatch(/^日立市議会だより第\d+集$/);
      for (const b of s.bills) expect(b.titleSource?.url, `${s.slug} ${b.billNumberLabel}`).toMatch(/\.pdf$/);
    }
    const content = buildBillContent(find("hitachi-h26-1-teirei"), find("hitachi-h26-1-teirei").bills[0]);
    expect(content).toContain("番号・件名の出典**: [日立市議会だより第187集 2面（PDF）]");
    expect(content).toContain("本会議録から自動抽出");
    // 議決結果の行にも、会議録から読み取ったことを添える（平成30年の会期は議会だよりの表なので添えない）
    expect(content).toMatch(/\*\*議決結果\*\*: .+（本会議の会議録の採決から読み取った結果です。/);
    const h30 = find("hitachi-h30-1-teirei");
    expect(buildBillContent(h30, h30.bills[0])).not.toContain("採決から読み取った");
  });

  it("平成26〜29年の会期は賛否を載せず、理由を出す（全会一致とは言わない）", () => {
    for (const s of OLD.filter((x) => !x.slug.startsWith("hitachi-h30-"))) {
      expect(s.votesTranscribed, s.slug).toBe(false);
      const v = buildMemberVotes(s, s.bills[0])!;
      expect(v.entries).toEqual([]);
      expect(v.notes[0]).toMatch(/^議員ごとの賛否は、まだ載せていません（日立市議会だより第\d+集には「議員の賛否」の表が無く/);
    }
  });

  it("平成30年の4定例会は全議案の賛否が議会だよりの表にある", () => {
    for (const s of OLD.filter((x) => x.slug.startsWith("hitachi-h30-"))) {
      expect(s.votesTranscribed, s.slug).toBe(true);
      expect(s.bills.every((b) => b.vote), s.slug).toBe(true);
    }
    // 第204集 議案第1号: 小林真美子・大曽根勝正議員が反対、岡部光雄議長は採決に加わらない
    const h301 = find("hitachi-h30-1-teirei");
    const v = buildMemberVotes(h301, h301.bills[0])!;
    expect(v.entries).toHaveLength(27);
    expect(v.entries.filter((e) => e.vote === "no").map((e) => e.name)).toEqual(["小林真美子", "大曽根勝正"]);
    expect(v.entries.find((e) => e.name === "岡部光雄")?.vote).toBe("not_voting");
    expect(v.notes[0]).toBe("出典は日立市議会だより第204集 2面「議員の賛否」");
    // 第205集 議案第43号: 髙安博明・茅根茂彦・石井仁志議員が除斥
    const h302 = find("hitachi-h30-2-teirei");
    const b43 = h302.bills.find((b) => b.billNumberLabel === "議案第43号")!;
    const v43 = buildMemberVotes(h302, b43)!;
    expect(v43.entries.filter((e) => e.vote === "not_voting").map((e) => e.name)).toEqual([
      "髙安博明",
      "岡部光雄",
      "茅根茂彦",
      "石井仁志",
    ]);
    expect(v43.notes.some((n) => n.startsWith("「除斥」とは"))).toBe(true);
    // 第207集は髙安博明議員の列が無い（26人）
    const h304 = find("hitachi-h30-4-teirei");
    expect(buildMemberVotes(h304, h304.bills[0])!.entries).toHaveLength(26);
  });

  it("データファイルの形: 号の PDF と、会議録の採決の文が議案ごとにある", () => {
    expect(resultsH26H30.sessions).toHaveLength(22);
    for (const s of resultsH26H30.sessions) {
      for (const b of s.bills) {
        expect(b.minutes?.phrase, `${s.slug} ${b.billNumberLabel}`).toMatch(/決しました/);
      }
    }
    expect(votesH30.issues.map((i) => i.issue)).toEqual([204, 205, 206, 207]);
  });
});
