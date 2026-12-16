import { describe, expect, it } from "vitest";
import { isBeforeSplitVoteRecords } from "./split-vote-availability";

describe("isBeforeSplitVoteRecords", () => {
  it("平成29年第4回定例会までは、議員ごとの賛否の記録が無い時期", () => {
    expect(isBeforeSplitVoteRecords("2014-03-05")).toBe(true);
    expect(isBeforeSplitVoteRecords("2017-12-05")).toBe(true);
  });

  it("平成30年第1回定例会（議会だより第204集の分）からは記録がある", () => {
    expect(isBeforeSplitVoteRecords("2018-02-27")).toBe(false);
    expect(isBeforeSplitVoteRecords("2026-09-02")).toBe(false);
  });
});
