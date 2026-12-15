import { describe, expect, it } from "vitest";
import { buildSessionSummaryBreadcrumbItems } from "./session-breadcrumb";

describe("buildSessionSummaryBreadcrumbItems", () => {
  // 日立市版は任期ごとのまとめ（/sessions）を隠しているので、会期一覧を挟む 3 段にする
  it("任期ごとのまとめを隠しているときは、会期一覧を挟む", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("令和8年第3回定例会", "2026-09-03")
    ).toEqual([
      { label: "TOP", href: "/" },
      { label: "会期一覧", href: "/archive" },
      { label: "令和8年第3回定例会のまとめ" },
    ]);
  });
});
