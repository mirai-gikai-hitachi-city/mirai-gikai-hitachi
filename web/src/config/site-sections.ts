/**
 * まだ日立市のデータが無いページ。
 * フォーク元（笠間市・田川市）の内容が出ないよう、ミドルウェア・メニュー・サイトマップから外している。
 * 日立市のデータを用意できたページは、ここから消して公開する
 */
const HIDDEN_SECTION_PREFIXES = [
  "/mayor",
  "/elections",
  "/attendance",
  "/proposers",
  // 委員会の記録を委員会名ごとにまとめるページ（田川市版の DB の会議の記録。日立市では使わない）
  "/committees/group",
  // ここから下は日立市版の立ち上げで隠したもの（中身が笠間市のまま）
  // 委員会の一覧（/committees）は日立市の委員会と名簿で公開（2026-12-16）。
  // 委員会ごとのページ（/committees/[slug]）と委員長報告（/committees/meetings）は、本会議の会議録の審査報告書・委員長報告で公開（2026-12-16）
  // 一般質問（/questions）は日立市のデータ（平成31年〜）で公開（2026-12-16）
  // 請願・陳情の一覧（/petitions）は市の「請願等審議結果」で公開（2026-12-16）
  // そもそもを知るページ（/council）は日立市議会の公式サイトの説明で書き直して公開（2026-12-16）
  // 議員一覧（/members と前の任期の /members/terms）・議員ごとのページは日立市の名簿で公開（2026-12-16）
  // 任期の一覧（/sessions）と任期ごとのまとめ（/sessions/terms/〜）は日立市の任期の区切りと名簿で公開（2026-12-16）
] as const;

/** 下のページは公開しないが、その下のページは公開する */
const HIDDEN_EXACT_PATHS = [] as const;

/** 下のページは公開するが、その下のページは公開しない */
const HIDDEN_CHILD_PREFIXES = [] as const;

/** 日立市のデータが無く、公開していないページかどうか */
export function isHiddenSectionPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return (
    (HIDDEN_EXACT_PATHS as readonly string[]).includes(path) ||
    HIDDEN_CHILD_PREFIXES.some((prefix) => path.startsWith(`${prefix}/`)) ||
    HIDDEN_SECTION_PREFIXES.some(
      (prefix) => path === prefix || path.startsWith(`${prefix}/`)
    )
  );
}

/** リンク先（クエリやアンカー付きでもよい）が、隠しているページでないか */
export function isVisibleHref(href: string): boolean {
  const pathname = href.split(/[?#]/)[0] || "/";
  return !isHiddenSectionPath(pathname);
}
