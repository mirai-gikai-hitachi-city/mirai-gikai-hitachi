import { describe, expect, it } from "vitest";
import { buildSessionSummaryBreadcrumbItems } from "./session-breadcrumb";

describe("buildSessionSummaryBreadcrumbItems", () => {
  // 任期ごとのまとめ（/sessions）は日立市の任期の区切りで公開した（2026-12-16）ので、任期を挟む 4 段にする
  it("任期ごとのまとめ > 任期 > 会期のまとめ", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("令和8年第3回定例会", "2026-09-03")
    ).toEqual([
      { label: "TOP", href: "/" },
      { label: "任期ごとのまとめ", href: "/sessions" },
      { label: "今の任期（令和5年5月〜）", href: "/sessions/terms/2023-05" },
      { label: "令和8年第3回定例会のまとめ" },
    ]);
  });

  it("改選の年の5月の臨時会は新しい任期、3月の定例会は前の任期", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("令和5年第1回臨時会", "2023-05-16")[2]
    ).toEqual({
      label: "今の任期（令和5年5月〜）",
      href: "/sessions/terms/2023-05",
    });
    expect(
      buildSessionSummaryBreadcrumbItems("令和5年第1回定例会", "2023-03-01")[2]
    ).toEqual({
      label: "令和元年5月〜令和5年4月の任期",
      href: "/sessions/terms/2019-05",
    });
  });

  it("任期の表に無い日付（平成23年5月より前）は、任期を挟まない", () => {
    expect(
      buildSessionSummaryBreadcrumbItems("平成23年第1回定例会", "2011-03-01")
    ).toHaveLength(3);
  });
});
