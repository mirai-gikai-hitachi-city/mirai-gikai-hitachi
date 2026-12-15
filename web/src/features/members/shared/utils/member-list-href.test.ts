import { describe, expect, it } from "vitest";
import { memberListHref } from "./member-list-href";

describe("memberListHref", () => {
  it("今の任期は /members のまま", () => {
    expect(memberListHref("seat", "2023-05")).toBe("/members");
    expect(memberListHref("faction", "2023-05")).toBe("/members/by-faction");
    expect(memberListHref("committee", "2023-05")).toBe(
      "/members/by-committee"
    );
  });

  it("前の任期は /members/terms/[任期]", () => {
    expect(memberListHref("seat", "2011-05")).toBe("/members/terms/2011-05");
    expect(memberListHref("faction", "2015-05")).toBe(
      "/members/terms/2015-05/by-faction"
    );
    expect(memberListHref("committee", "2019-05")).toBe(
      "/members/terms/2019-05/by-committee"
    );
  });
});
