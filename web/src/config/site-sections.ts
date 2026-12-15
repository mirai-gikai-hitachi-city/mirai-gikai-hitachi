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
  // ここから下は日立市版の立ち上げで隠したもの（中身が笠間市のまま）
  // 委員会（笠間市の委員会と名簿）
  "/committees",
  // 一般質問（笠間市の通告と議会だよりの要約）
  "/questions",
  // 請願・陳情の一覧（笠間市の任期の区切りで並べている）
  "/petitions",
  // そもそもを知るページ（笠間市公式サイトの説明から書いたもの）
  "/council",
  // 議員（笠間市の名簿）
  "/members",
  // 任期ごとのまとめ（笠間市の任期の区切り）。会期ごとのまとめ（/sessions/[id]）は公開する
  "/sessions/terms",
] as const;

/** 下のページは公開しないが、その下のページは公開する */
const HIDDEN_EXACT_PATHS = [
  // 任期の一覧（笠間市の任期の区切り）
  "/sessions",
] as const;

/** 日立市のデータが無く、公開していないページかどうか */
export function isHiddenSectionPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return (
    (HIDDEN_EXACT_PATHS as readonly string[]).includes(path) ||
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
