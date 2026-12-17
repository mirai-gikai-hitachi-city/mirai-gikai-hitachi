import { describe, expect, it } from "vitest";
import {
  HITACHI_COMMITTEE_DUTIES,
  HITACHI_COMMITTEE_REFERRALS,
  HITACHI_COMMITTEE_REPORTS,
} from "../data/hitachi-committee-reports";
import {
  getHitachiCommitteeByName,
  HITACHI_COMMITTEES,
} from "../data/hitachi-committees";
import {
  adjacentReports,
  formatHitachiSessionKey,
  latestDuties,
  listCommitteeSessions,
  listPastRosters,
  sessionOrder,
} from "./hitachi-committee-view";

describe("日立市の委員会のページ", () => {
  it("会議録に出てくる委員会は、どれも委員会のページがある", () => {
    const names = new Set([
      ...HITACHI_COMMITTEE_REPORTS.map((r) => r.committee),
      ...HITACHI_COMMITTEE_REFERRALS.map((r) => r.committee),
      ...HITACHI_COMMITTEE_DUTIES.map((d) => d.committee),
    ]);
    const missing = [...names].filter((n) => !getHitachiCommitteeByName(n));
    expect(missing).toEqual([]);
  });

  it("slug と委員長報告の id は重ならない", () => {
    const slugs = HITACHI_COMMITTEES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const ids = HITACHI_COMMITTEE_REPORTS.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("会期の名前と並び", () => {
    expect(formatHitachiSessionKey("hitachi-r7-1-teirei")).toBe(
      "令和7年第1回定例会"
    );
    expect(formatHitachiSessionKey("hitachi-r1-1-rinji")).toBe(
      "令和元年第1回臨時会"
    );
    expect(formatHitachiSessionKey("hitachi-h26-3-teirei")).toBe(
      "平成26年第3回定例会"
    );
    expect(sessionOrder("hitachi-r1-2-teirei")).toBeGreaterThan(
      sessionOrder("hitachi-h31-1-teirei")
    );
  });

  it("総務産業委員会は、平成26年から令和8年第3回までの会期が新しい順に並ぶ", () => {
    const sessions = listCommitteeSessions(
      "総務産業委員会",
      HITACHI_COMMITTEE_REFERRALS,
      HITACHI_COMMITTEE_REPORTS
    );
    expect(sessions[0].sessionKey).toBe("hitachi-r8-3-teirei");
    expect(sessions.at(-1)?.sessionKey).toBe("hitachi-h26-1-teirei");
    const r71 = sessions.find((s) => s.sessionKey === "hitachi-r7-1-teirei");
    expect(r71?.reports.some((r) => r.speaker === "下山田幹子")).toBe(true);
    expect(r71?.referrals.some((r) => r.number === "議案第3号")).toBe(true);
  });

  it("所管事務調査は、いちばん新しい会期の一覧表を出す", () => {
    const duties = latestDuties("総務産業委員会", HITACHI_COMMITTEE_DUTIES);
    expect(duties?.sessionKey).toBe("hitachi-r8-1-teirei");
    expect(duties?.items.length).toBeGreaterThan(0);
  });

  it("同じ委員会の前後の報告", () => {
    const report = HITACHI_COMMITTEE_REPORTS.find(
      (r) =>
        r.sessionKey === "hitachi-r7-1-teirei" &&
        r.committee === "総務産業委員会"
    );
    if (!report) throw new Error("R7-1 の総務産業委員会の報告がない");
    const { older, newer } = adjacentReports(report, HITACHI_COMMITTEE_REPORTS);
    expect(older?.committee).toBe("総務産業委員会");
    expect(newer?.committee).toBe("総務産業委員会");
    expect(older && older.reportedOn <= report.reportedOn).toBe(true);
    expect(newer && newer.reportedOn >= report.reportedOn).toBe(true);
  });

  it("前の任期の名簿は、委員長を先頭に出す", () => {
    const terms = listPastRosters("総務産業委員会");
    expect(terms.length).toBeGreaterThan(0);
    const first = terms[0].snapshots[0];
    expect(first.rows[0].position).toBe("委員長");
  });
});
