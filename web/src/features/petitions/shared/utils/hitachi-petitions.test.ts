import { describe, expect, it } from "vitest";
import { HITACHI_PETITIONS } from "../data/hitachi-petitions";
import {
  formatPetitionCounts,
  groupHitachiPetitions,
} from "./hitachi-petitions";

describe("groupHitachiPetitions", () => {
  const years = groupHitachiPetitions(HITACHI_PETITIONS);

  it("年は新しい順で、平成31年は令和元年の後（いちばん下）", () => {
    expect(years.map((y) => y.label)).toEqual([
      "令和8年",
      "令和7年",
      "令和6年",
      "令和5年",
      "令和4年",
      "令和3年",
      "令和2年",
      "令和元年",
      "平成31年",
      "平成30年",
      "平成29年",
      "平成28年",
      "平成27年",
      "平成26年",
    ]);
  });

  it("会期は新しい順、全件が入る", () => {
    const r2 = years.find((y) => y.label === "令和2年");
    expect(r2?.sessions.map((s) => s.label)).toEqual([
      "令和2年第4回定例会",
      "令和2年第3回定例会",
      "令和2年第2回定例会",
      "令和2年第1回定例会",
    ]);
    expect(
      years.flatMap((y) => y.sessions.flatMap((s) => s.petitions))
    ).toHaveLength(HITACHI_PETITIONS.length);
  });

  it("年の件数を種類ごとに出す", () => {
    expect(years[0].countLabel).toBe("請願 1件・陳情 1件");
  });
});

describe("formatPetitionCounts", () => {
  it("0件の種類は書かない", () => {
    expect(formatPetitionCounts([{ kind: "陳情" }, { kind: "陳情" }])).toBe(
      "陳情 2件"
    );
  });
});
