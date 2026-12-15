import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { describe, expect, it } from "vitest";
import {
  groupByTerm,
  groupQuestionsByTerm,
  sessionKeyYear,
  termForDate,
  termForSessionKey,
} from "./council-terms";

describe("sessionKeyYear", () => {
  it("日立市の会期のキー（hitachi- 付き）も読み、元号の年を西暦にする", () => {
    expect(sessionKeyYear("hitachi-r8-3-teirei")).toBe(2026);
    expect(sessionKeyYear("hitachi-h31-1-teirei")).toBe(2019);
    expect(sessionKeyYear("r1-2")).toBe(2019);
    expect(sessionKeyYear("その他")).toBeNull();
  });
});

describe("termForSessionKey", () => {
  it("改選の年は、3月の定例会が前の任期、5月の臨時会と6月の定例会からが新しい任期", () => {
    expect(termForSessionKey("hitachi-r5-1-teirei")?.id).toBe("2019-05");
    expect(termForSessionKey("hitachi-r5-1-rinji")?.id).toBe("2023-05");
    expect(termForSessionKey("hitachi-r5-2-teirei")?.id).toBe("2023-05");
    expect(termForSessionKey("hitachi-h31-1-teirei")?.id).toBe("2015-05");
    expect(termForSessionKey("hitachi-r1-2-teirei")?.id).toBe("2019-05");
    // 平成27年の改選：3月の定例会までが平成23年5月からの任期
    expect(termForSessionKey("hitachi-h26-1-teirei")?.id).toBe("2011-05");
    expect(termForSessionKey("hitachi-h27-1-teirei")?.id).toBe("2011-05");
    expect(termForSessionKey("hitachi-h27-2-teirei")?.id).toBe("2015-05");
  });

  it("表に無い年は null", () => {
    expect(termForSessionKey("hitachi-h20-1-teirei")).toBeNull();
  });
});

describe("termForDate", () => {
  it("5月1日からは次の任期に入る", () => {
    expect(termForDate("2023-04-30")?.id).toBe("2019-05");
    expect(termForDate("2023-05-01")?.id).toBe("2023-05");
    expect(termForDate("2019-03-22")?.id).toBe("2015-05");
    expect(termForDate("2026-09-30")?.id).toBe("2023-05");
  });

  it("表に無い日付や読めない文字列は null", () => {
    expect(termForDate("2005-06-01")).toBeNull();
    expect(termForDate("不明")).toBeNull();
  });
});

describe("groupByTerm", () => {
  it("任期の分からない記録は入れない", () => {
    const groups = groupByTerm(
      ["2023-06-01", "2005-01-01", "2021-06-01"],
      (d) => termForDate(d)
    );
    expect(groups.map((g) => [g.term.id, g.records])).toEqual([
      ["2023-05", ["2023-06-01"]],
      ["2019-05", ["2021-06-01"]],
    ]);
  });
});

describe("groupQuestionsByTerm", () => {
  const record = (id: string, sessionKey: string) =>
    ({ id, sessionKey }) as GeneralQuestionRecord;

  it("新しい任期から並べ、記録の無い任期は出さない", () => {
    const groups = groupQuestionsByTerm([
      record("a", "hitachi-r8-3-teirei"),
      record("b", "hitachi-r2-1-teirei"),
      record("c", "hitachi-r7-1-teirei"),
    ]);
    expect(groups.map((g) => g.term.id)).toEqual(["2023-05", "2019-05"]);
    expect(groups[0].records.map((r) => r.id)).toEqual(["a", "c"]);
  });
});
