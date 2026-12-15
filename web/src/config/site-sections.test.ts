import { describe, expect, it } from "vitest";
import { isHiddenSectionPath, isVisibleHref } from "./site-sections";

describe("isHiddenSectionPath", () => {
  it.each([
    "/mayor",
    "/elections",
    "/attendance",
    "/committees",
    "/committees/meetings",
    "/committees/meetings/abc",
    "/committees/group/abc",
    "/proposers/mayor",
    "/questions",
    "/questions/hitachi-r8-3-teirei",
    "/petitions",
    "/council",
    "/council/petitions",
    "/members",
    "/members/%E7%94%B0%E6%9D%91%E5%B9%B8%E5%AD%90",
    "/sessions",
    "/sessions/",
    "/sessions/terms/2023-05",
  ])("%s は公開しない", (pathname) => {
    expect(isHiddenSectionPath(pathname)).toBe(true);
  });

  it.each([
    "/",
    "/bills/abc",
    "/archive",
    "/archive/hitachi-r8-3-teirei/bills",
    "/sessions/abc",
    "/search",
    "/tags/abc",
    "/sources",
    "/terms",
    "/privacy",
    "/mayors-note",
    "/membership",
  ])("%s は公開する", (pathname) => {
    expect(isHiddenSectionPath(pathname)).toBe(false);
  });
});

describe("isVisibleHref", () => {
  it("クエリやアンカーを外して判定する", () => {
    expect(isVisibleHref("/#about")).toBe(true);
    expect(isVisibleHref("/committees/meetings?topic=a")).toBe(false);
    expect(isVisibleHref("/search?q=予算")).toBe(true);
  });
});
