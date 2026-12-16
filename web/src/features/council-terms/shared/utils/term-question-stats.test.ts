import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { describe, expect, it } from "vitest";
import { GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-data";
import { MINUTES_GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-minutes";
import { PENDING_GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/general-questions-pending";
import { HITACHI_GENERAL_QUESTIONS } from "@/features/general-questions/shared/data/hitachi-general-questions";
import { matchKeyOfMemberName } from "@/features/general-questions/shared/utils/group-questions";
import {
  getTermRoster,
  TERM_ROSTERS,
  type TermRoster,
} from "@/features/members/shared/utils/term-rosters";
import {
  countTermQuestions,
  type MemberQuestionCount,
  questionGaugePercent,
  sortByQuestionCount,
} from "./term-question-stats";

// 読み込み側（get-general-questions.ts）と同じ合わせ方。同じ会期が自動生成のほうにあればそちらを使う
const scraped = new Set(GENERAL_QUESTIONS.map((r) => r.sessionKey));
const ALL: readonly GeneralQuestionRecord[] = [
  ...PENDING_GENERAL_QUESTIONS.filter((r) => !scraped.has(r.sessionKey)),
  ...GENERAL_QUESTIONS,
  ...MINUTES_GENERAL_QUESTIONS,
];

function roster(id: string): TermRoster {
  const found = getTermRoster(id);
  if (!found) throw new Error(`${id} が無い`);
  return found;
}

function countOf(id: string, key: string) {
  const found = countTermQuestions(roster(id), ALL).members.find(
    (m) => m.member.key === key
  );
  if (!found) throw new Error(`${id} に ${key} が無い`);
  return found;
}

// 笠間市の一般質問と議員の任期のデータで確かめるテスト。日立市版は任期を日立市のものにしたので合わない。
// 一般質問（/questions）は隠している。日立市の一般質問と議員の任期を入れたら、日立市のデータで書き直す
describe.skip("countTermQuestions（笠間市のデータ。日立市のデータで書き直すまで止める）", () => {
  it("分母は、その任期に一般質問があった定例会の数", () => {
    expect(countTermQuestions(roster("2022-12"), ALL).sessions).toHaveLength(
      16
    );
    expect(countTermQuestions(roster("2006-03"), ALL).sessions).toHaveLength(3);
  });

  it("平成23年第1回定例会（震災で一般質問が中止）は数に入らない", () => {
    const sessions = countTermQuestions(roster("2010-12"), ALL).sessions;
    expect(sessions.map((s) => s.sessionKey)).not.toContain(
      "kasama-h23-1-teirei"
    );
    expect(sessions).toHaveLength(15);
    expect(sessions[0].sessionKey).toBe("kasama-h23-2-teirei");
  });

  it("任期の全員が、質問した回数 ≦ 分母になっている（在任期間と議長の期間の確かめ）", () => {
    for (const term of TERM_ROSTERS) {
      for (const m of countTermQuestions(term, ALL).members) {
        expect(m.asked, `${term.id} ${m.member.key}`).toBeLessThanOrEqual(
          m.possible
        );
      }
    }
  });

  it("任期の一般質問の記録は、すべてその任期の議員のもの", () => {
    for (const term of TERM_ROSTERS) {
      const stats = countTermQuestions(term, ALL);
      const total = stats.members.reduce((sum, m) => sum + m.asked, 0);
      const sessionsByMember = new Set(
        ALL.filter((r) =>
          stats.sessions.some((s) => s.sessionKey === r.sessionKey)
        ).map((r) => `${r.sessionKey}/${r.memberName.replace(/\s+/g, "")}`)
      );
      expect(total, term.id).toBe(sessionsByMember.size);
    }
  });

  it("在任特例の期の議長（大関久義）は、全部の定例会が議長の期間", () => {
    expect(countOf("2006-03", "大関久義")).toMatchObject({
      asked: 0,
      possible: 0,
      chairSkipped: 3,
    });
  });

  it("期の途中で議長が替わったら、議長だった定例会だけ分母から外す", () => {
    // 石﨑勝三: 平成19年1月〜平成20年12月16日まで議長
    const ishizaki = countOf("2006-12", "石﨑勝三");
    expect(ishizaki.chairSkipped).toBe(8);
    expect(ishizaki.possible).toBe(8);
  });

  it("今期: 大関久義は令和4年12月27日〜令和6年12月13日、畑岡洋二はそれ以後が議長", () => {
    // 令和6年第4回定例会の一般質問（12月9〜11日）は、議長交代（12月13日）より前なので大関議長の期間
    const ozeki = countOf("2022-12", "大関久義");
    expect(ozeki.chairSkipped).toBe(8); // 令和5年第1回〜令和6年第4回
    expect(ozeki.possible).toBe(8); // 令和7年第1回〜令和8年第4回
    const hataoka = countOf("2022-12", "畑岡洋二");
    expect(hataoka.chairSkipped).toBe(8); // 令和7年第1回〜令和8年第4回
    expect(hataoka.possible).toBe(8); // 令和5年第1回〜令和6年第4回
  });

  it("補欠選挙で入った人は、投票日より後の定例会だけを分母にする", () => {
    // 飯田正憲: 平成22年4月11日（無投票）→ 平成22年第2〜4回
    expect(countOf("2006-12", "飯田正憲").possible).toBe(3);
    // 長沼恵: 令和8年4月12日 → 令和8年第2〜4回
    expect(countOf("2022-12", "長沼恵").possible).toBe(3);
  });

  it("途中で退任した人は、退任の日までの定例会だけを分母にする", () => {
    // 内桶克之: 令和8年1月31日に辞職 → 令和5年第1回〜令和7年第4回の12回
    expect(countOf("2022-12", "内桶克之").possible).toBe(12);
  });
});

// 日立市の一般質問のデータで確かめる。議員の名簿（members）は別の作業で入れている途中なので、
// 名簿に頼らない「任期に一般質問があった定例会の数」だけを、議員のいない名簿で確かめる
describe("countTermQuestions（日立市のデータ）", () => {
  const emptyRoster = (id: string, endsOn: string) =>
    ({ id, endsOn, members: [] }) as unknown as TermRoster;

  it("令和5年5月からの任期に一般質問があった定例会は14（令和5年第3回定例会は一般質問が無い）", () => {
    const sessions = countTermQuestions(
      emptyRoster("2023-05", "2027-04-30"),
      HITACHI_GENERAL_QUESTIONS
    ).sessions;
    expect(sessions).toHaveLength(14);
    expect(sessions[0].sessionKey).toBe("hitachi-r5-2-teirei");
    expect(sessions.map((s) => s.sessionKey)).not.toContain(
      "hitachi-r5-3-teirei"
    );
  });

  it("令和元年5月からの任期は16、平成31年第1回定例会は前の任期", () => {
    expect(
      countTermQuestions(
        emptyRoster("2019-05", "2023-04-30"),
        HITACHI_GENERAL_QUESTIONS
      ).sessions
    ).toHaveLength(16);
    const previous = countTermQuestions(
      emptyRoster("2015-05", "2019-04-30"),
      HITACHI_GENERAL_QUESTIONS
    ).sessions.map((s) => s.sessionKey);
    // 平成27年第2回定例会（改選後の6月）〜平成31年第1回定例会
    expect(previous).toHaveLength(16);
    expect(previous[0]).toBe("hitachi-h27-2-teirei");
    expect(previous[previous.length - 1]).toBe("hitachi-h31-1-teirei");
  });

  it("平成23年5月からの任期は、載せている平成26年第1回〜平成27年第1回定例会の5つ", () => {
    expect(
      countTermQuestions(
        emptyRoster("2011-05", "2015-04-30"),
        HITACHI_GENERAL_QUESTIONS
      ).sessions.map((s) => s.sessionKey)
    ).toEqual([
      "hitachi-h26-1-teirei",
      "hitachi-h26-2-teirei",
      "hitachi-h26-3-teirei",
      "hitachi-h26-4-teirei",
      "hitachi-h27-1-teirei",
    ]);
  });

  it("任期の一般質問・会派代表質問の記録は、すべてその任期の名簿の議員に結びつく（字体の違いはそろえる）", () => {
    for (const term of TERM_ROSTERS) {
      const stats = countTermQuestions(term, HITACHI_GENERAL_QUESTIONS);
      const inTerm = HITACHI_GENERAL_QUESTIONS.filter((r) =>
        stats.sessions.some((s) => s.sessionKey === r.sessionKey)
      );
      const pairs = (representative: boolean) =>
        new Set(
          inTerm
            .filter((r) => r.isRepresentative === representative)
            .map((r) => `${r.sessionKey}/${matchKeyOfMemberName(r.memberName)}`)
        ).size;
      const asked = stats.members.reduce((sum, m) => sum + m.asked, 0);
      const representative = stats.members.reduce(
        (sum, m) => sum + m.representative,
        0
      );
      expect(asked, `${term.id} 一般質問`).toBe(pairs(false));
      expect(representative, `${term.id} 会派代表質問`).toBe(pairs(true));
    }
  });

  it("名簿の議員の一般質問の回数は、分母を超えない", () => {
    for (const term of TERM_ROSTERS) {
      for (const m of countTermQuestions(term, HITACHI_GENERAL_QUESTIONS)
        .members) {
        expect(m.asked, `${term.id} ${m.member.key}`).toBeLessThanOrEqual(
          m.possible
        );
      }
    }
  });

  it("議会だよりの「髙安」と会議録の「高安」を同じ人として数える", () => {
    const takayasu = countTermQuestions(
      roster("2015-05"),
      HITACHI_GENERAL_QUESTIONS
    ).members.find((m) => m.member.fullName.includes("安 博明"));
    expect(takayasu?.asked).toBeGreaterThan(0);
  });

  it("会派代表質問は数えない（会期の最初の日も一般質問の日）", () => {
    const sessions = countTermQuestions(
      emptyRoster("2023-05", "2027-04-30"),
      HITACHI_GENERAL_QUESTIONS
    ).sessions;
    // 令和8年第1回定例会：会派代表質問は3月9日、一般質問は3月10日から
    expect(
      sessions.find((s) => s.sessionKey === "hitachi-r8-1-teirei")?.firstDate
    ).toBe("2026-03-10");
  });
});

describe("sortByQuestionCount と questionGaugePercent", () => {
  const count = (
    key: string,
    asked: number,
    possible: number,
    chairSkipped = 0
  ): MemberQuestionCount =>
    ({
      member: { key } as MemberQuestionCount["member"],
      asked,
      possible,
      chairSkipped,
    }) as MemberQuestionCount;

  it("回数の多い順。同じ回数なら機会の少ない人、それも同じなら元の並び。機会の無い人は最後", () => {
    const sorted = sortByQuestionCount([
      count("議長", 0, 0, 16),
      count("a", 10, 16),
      count("b", 12, 16),
      count("c", 10, 12),
      count("d", 10, 16),
      count("e", 0, 16),
    ]);
    expect(sorted.map((c) => c.member.key)).toEqual([
      "b",
      "c",
      "a",
      "d",
      "e",
      "議長",
    ]);
  });

  it("ゲージは「〇回中〇回」の割合。機会が無ければ 0", () => {
    expect(questionGaugePercent(count("a", 8, 16))).toBe(50);
    expect(questionGaugePercent(count("b", 16, 16))).toBe(100);
    expect(questionGaugePercent(count("c", 0, 0, 16))).toBe(0);
  });

  // 笠間市の一般質問のデータと笠間市の今期（2022-12）の名簿で確かめていた。
  // 名簿が日立市（今期 2023-05）になり、一般質問は笠間市のままなので止める。日立市の一般質問を入れたら書き直す（2026-12-16）
  it.skip("実データでも元の人数のまま並べ替わる", () => {
    const stats = countTermQuestions(roster("2022-12"), ALL);
    const sorted = sortByQuestionCount(stats.members);
    expect(sorted).toHaveLength(stats.members.length);
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i].possible === 0) continue;
      expect(sorted[i - 1].asked).toBeGreaterThanOrEqual(sorted[i].asked);
    }
  });
});
