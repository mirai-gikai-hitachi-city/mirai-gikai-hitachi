import { describe, expect, it } from "vitest";
import { buildBillContent, buildCsvRows, buildMemberVotes, VOTES_NOT_YET_NOTE } from "./csv-rows";
import { buildHitachiSessions, HITACHI_SESSIONS, MISSING_IN_FULL_VOTE_TABLES } from "./sessions";

describe("HITACHI_SESSIONS", () => {
  it("会期キーは hitachi- で始まり、重ならない", () => {
    const slugs = HITACHI_SESSIONS.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^hitachi-[hr]\d+-\d+-(teirei|rinji)$/);
  });

  it("会期の中で議案番号が重ならず、議決日は会期の中にある", () => {
    for (const session of HITACHI_SESSIONS) {
      const numbers = session.bills.map((b) => b.billNumberLabel);
      expect(new Set(numbers).size, session.slug).toBe(numbers.length);
      for (const bill of session.bills) {
        expect(bill.decidedOn >= session.startDate, `${session.slug} ${bill.billNumberLabel}`).toBe(true);
        expect(bill.decidedOn <= session.endDate, `${session.slug} ${bill.billNumberLabel}`).toBe(true);
      }
    }
  });

  it("賛否を転記していない会期の議案は、全会一致と言わない目印を持つ", () => {
    // 平成26年第1回定例会: 議会だより第187集に「議員の賛否」の表が無い
    const session = HITACHI_SESSIONS.find((s) => s.slug === "hitachi-h26-1-teirei")!;
    expect(session.votesTranscribed).toBe(false);
    const votes = buildMemberVotes(session, session.bills[0]);
    expect(votes?.entries).toEqual([]);
    expect(votes?.notes[0]).toMatch(/^議員ごとの賛否は、まだ載せていません/);
  });

  it("令和4年第1回臨時会は、会議録の「賛成全員」で全員賛成とし、出典は会議録", () => {
    // 第221集の表は第1回定例会だけが対象なので、会議録（電子採決）で確かめた
    const session = HITACHI_SESSIONS.find((s) => s.slug === "hitachi-r4-1-rinji")!;
    expect(session.votesTranscribed).toBe(true);
    expect(session.voteSourceUrl).toMatch(/dbsr\.jp.*DocumentID=1951$/);
    expect(buildMemberVotes(session, session.bills[0])).toBeNull();
  });

  it("議会だよりの賛否: 平成29年までのほかは転記済みで、全議案を載せた号の会期は全議案に表がある", () => {
    const notYet = HITACHI_SESSIONS.filter((s) => !s.votesTranscribed).map((s) => s.slug);
    // 第187〜203集（平成26年第1回定例会〜平成29年第4回定例会）には「議員の賛否」の表が無い
    expect(notYet.filter((slug) => !/^hitachi-h(2[6-9])-/.test(slug))).toEqual([]);
    expect(notYet).toHaveLength(18);
    expect(MISSING_IN_FULL_VOTE_TABLES).toEqual([]);
    // 第208集（平成31年第1回定例会）〜第216集（令和2年第4回定例会）は全議案を載せている
    const r24 = HITACHI_SESSIONS.find((s) => s.slug === "hitachi-r2-4-teirei")!;
    expect(r24.bills.every((b) => b.vote)).toBe(true);
    expect(r24.bills.find((b) => b.billNumberLabel === "議案第128号")?.title).toContain("指定管理者");
  });

  it("賛否が分かれた議案は議員別の表、表に載らない議案は全員賛成（member_votes 無し）", () => {
    const r83 = HITACHI_SESSIONS.find((s) => s.slug === "hitachi-r8-3-teirei")!;
    const bill52 = r83.bills.find((b) => b.billNumberLabel === "議案第52号")!;
    const votes = buildMemberVotes(r83, bill52)!;
    expect(votes.entries).toHaveLength(24);
    expect(votes.entries.find((e) => e.name === "小林真美子")?.vote).toBe("no");
    expect(votes.entries.find((e) => e.name === "吉田修一")?.vote).toBe("not_voting");
    expect(votes.notes[0]).toBe("出典は日立市議会だより第240集 3面「議員の賛否」");
    const other = r83.bills.find((b) => b.billNumberLabel !== "議案第52号")!;
    expect(buildMemberVotes(r83, other)).toBeNull();
  });

  it("否決された議案（令和7年第1回臨時会 議案第1号）にも議員別の表がある", () => {
    const session = HITACHI_SESSIONS.find((s) => s.slug === "hitachi-r7-1-rinji")!;
    const bill = session.bills.find((b) => b.billNumberLabel === "議案第1号")!;
    expect(bill.resultLabel).toBe("原案否決");
    const votes = buildMemberVotes(session, bill)!;
    expect(votes.entries.filter((e) => e.vote === "yes")).toHaveLength(4);
  });

  it("まだ載せていない会期が無いときの既定の注記", () => {
    expect(VOTES_NOT_YET_NOTE).toMatch(/^議員ごとの賛否は、まだ載せていません/);
  });

  it("本文の出典に市の議決結果のページが入る", () => {
    const session = HITACHI_SESSIONS[HITACHI_SESSIONS.length - 1];
    const content = buildBillContent(session, session.bills[0]);
    expect(content).toContain(`日立市議会「${session.sourceTitle}」](${session.sourceUrl})`);
    expect(content).not.toContain("## 解説");
  });

  it("CSV の行の数が議案の数と合う", () => {
    const rows = buildCsvRows(HITACHI_SESSIONS);
    const billCount = HITACHI_SESSIONS.reduce((n, s) => n + s.bills.length, 0);
    expect(rows.billRows).toHaveLength(billCount);
    expect(rows.contentRows).toHaveLength(billCount);
    expect(new Set(rows.billRows.map((r) => r.id)).size).toBe(billCount);
  });
});

describe("buildHitachiSessions（継続審査）", () => {
  const base = { sourceTitle: "", attachments: [], datesSource: "stream" as const };
  it("後の会期で結果が出た継続審査は前の会期から外し、経過を残す", () => {
    const sessions = buildHitachiSessions([
      {
        ...base,
        slug: "hitachi-r1-3-teirei",
        name: "令和元年第3回定例会",
        sourceUrl: "a",
        startDate: "2019-09-10",
        endDate: "2019-09-25",
        bills: [{ billNumberLabel: "議案第78号", title: "平成30年度決算の認定について", decidedOn: "2019-09-25", resultLabel: "継続審査" }],
      },
      {
        ...base,
        slug: "hitachi-r1-4-teirei",
        name: "令和元年第4回定例会",
        sourceUrl: "b",
        startDate: "2019-12-05",
        endDate: "2019-12-18",
        bills: [{ billNumberLabel: "議案第78号", title: "平成30年度決算の認定について", decidedOn: "2019-12-05", resultLabel: "原案認定" }],
      },
    ]);
    expect(sessions[0].bills).toEqual([]);
    expect(sessions[1].bills[0]).toMatchObject({ resultLabel: "原案認定", continuedFrom: "令和元年第3回定例会" });
  });
});
