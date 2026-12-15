import { describe, expect, it } from "vitest";
import { buildBillContent, buildCsvRows, buildMemberVotes, VOTES_NOT_YET_NOTE } from "./csv-rows";
import { buildHitachiSessions, HITACHI_SESSIONS } from "./sessions";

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
    const session = HITACHI_SESSIONS[0];
    expect(session.votesTranscribed).toBe(false);
    expect(buildMemberVotes(session, session.bills[0])?.notes).toEqual([VOTES_NOT_YET_NOTE]);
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
