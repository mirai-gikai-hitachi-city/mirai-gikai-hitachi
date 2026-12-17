import { describe, expect, it } from "vitest";
import { isHiddenSectionPath, isVisibleHref } from "./site-sections";

describe("isHiddenSectionPath", () => {
  it.each([
    "/mayor",
    "/elections",
    "/attendance",
    "/committees/group",
    "/committees/group/abc",
    "/proposers/mayor",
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
    // 今の任期の議員一覧と議員ごとのページは日立市の名簿で公開（2026-12-16）
    "/members",
    "/members/by-faction",
    "/members/by-committee",
    "/members/chairs",
    "/members/%E5%90%89%E7%94%B0%E4%BF%AE%E4%B8%80",
    // 前の任期の議員一覧も日立市の名簿（平成23年5月〜令和5年4月）で公開（2026-12-16）
    "/members/terms",
    "/members/terms/2019-05",
    "/members/terms/2019-05/by-faction",
    "/members/terms/2011-05/by-committee",
    // 一般質問は日立市のデータで公開（2026-12-16）
    "/questions",
    "/questions/hitachi-r8-3-teirei",
    // そもそもを知るページは日立市議会の公式サイトの説明で書き直して公開（2026-12-16）
    "/council",
    "/council/organization",
    "/council/operation",
    "/council/powers",
    "/council/petitions",
    // 委員会の一覧は日立市の委員会と名簿で公開（2026-12-16）
    "/committees",
    "/committees/",
    // 委員会ごとのページと委員長報告は本会議の会議録で公開（2026-12-16）
    "/committees/somu-sangyo",
    "/committees/meetings",
    "/committees/meetings/hitachi-r7-1-teirei-1",
    // 請願・陳情の一覧は市の「請願等審議結果」で公開（2026-12-16）
    "/petitions",
    // 任期の一覧と任期ごとのまとめは日立市の任期の区切りと名簿で公開（2026-12-16）
    "/sessions",
    "/sessions/",
    "/sessions/terms/2023-05",
    "/sessions/terms/2011-05",
  ])("%s は公開する", (pathname) => {
    expect(isHiddenSectionPath(pathname)).toBe(false);
  });
});

describe("isVisibleHref", () => {
  it("クエリやアンカーを外して判定する", () => {
    expect(isVisibleHref("/#about")).toBe(true);
    expect(isVisibleHref("/committees/group/abc?x=1")).toBe(false);
    expect(isVisibleHref("/search?q=予算")).toBe(true);
  });
});
