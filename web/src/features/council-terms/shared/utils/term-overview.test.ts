import { describe, expect, it } from "vitest";
import type { SessionArchiveItem } from "@/features/diet-sessions/server/loaders/get-session-archive";
import { splitVoteCoverage, sumTermResults } from "./term-overview";

function item(
  name: string,
  summary: Partial<SessionArchiveItem["summary"]>
): SessionArchiveItem {
  const full = {
    total: 0,
    passed: 0,
    rejected: 0,
    other: 0,
    splitCount: 0,
    ...summary,
  };
  return {
    session: { name } as SessionArchiveItem["session"],
    billCount: full.total,
    splitVoteCount: full.splitCount,
    summary: full,
  };
}

describe("splitVoteCoverage", () => {
  it("平成30年より前に終わった任期は記録なし、またぐ任期は一部（日立市の任期）", () => {
    expect(
      splitVoteCoverage({ startsOn: "2011-05-01", endsOn: "2015-04-30" })
    ).toBe("none");
    expect(
      splitVoteCoverage({ startsOn: "2015-05-01", endsOn: "2019-04-30" })
    ).toBe("partial");
    expect(
      splitVoteCoverage({ startsOn: "2019-05-01", endsOn: "2023-04-30" })
    ).toBe("full");
  });
});

describe("sumTermResults", () => {
  it("会期ごとの数を足し、定例会の数を数える", () => {
    const result = sumTermResults(
      { startsOn: "2019-05-01", endsOn: "2023-04-30" },
      [
        item("令和元年第4回定例会", { total: 20, passed: 19, rejected: 1 }),
        item("令和元年第1回臨時会", { total: 3, passed: 3, splitCount: 1 }),
        item("令和2年第1回定例会", { total: 30, passed: 28, other: 2 }),
      ]
    );
    expect(result.summary).toEqual({
      total: 53,
      passed: 50,
      rejected: 1,
      other: 2,
      splitCount: 1,
    });
    expect(result.regularSessionCount).toBe(2);
    expect(result.splitVoteCoverage).toBe("full");
  });
});
