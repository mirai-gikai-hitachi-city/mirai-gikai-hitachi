import { routes } from "@/lib/routes";

/** サイトのどこで何に使っているか */
export interface SourceUsage {
  /** 何の資料か */
  material: string;
  /** サイトのどの内容のもとになっているか */
  usedFor: string;
  /** その内容が載っているページ（無ければリンクなし） */
  page?: { label: string; href: string };
}

/** もとの資料を自分で確かめるための入口 */
export interface SourceOrigin {
  label: string;
  url: string;
}

export const SOURCE_USAGES: readonly SourceUsage[] = [
  {
    material: "日立市議会「議案等の議決結果」",
    usedFor: "議案の番号・件名・議決結果・議決日（令和元年から）",
    page: { label: "会期一覧", href: routes.archive() },
  },
  {
    material: "日立市議会だより",
    usedFor:
      "議案の番号・件名（平成26〜30年）、議員別の賛否（第204集・平成30年から）、一般質問の問と答（第217集・令和3年から）",
  },
  {
    material: "本会議の会議録",
    usedFor:
      "会期の初日・最終日、平成26〜29年の議案の議決結果、一般質問の発言順・質問方式（平成26〜30年）、議長・副議長の就任と退任",
  },
  {
    material: "日立市議会「定例会の一般質問・会派代表質問」と発言通告一覧",
    usedFor:
      "一般質問・会派代表質問の質問者・発言順・質問方式・質問事項（平成31年から）",
    page: { label: "一般質問", href: "/questions" },
  },
  {
    material: "本会議の録画",
    usedFor: "一般質問・会派代表質問の質問事項と日付、議員ごとの録画へのリンク",
    page: { label: "一般質問", href: "/questions" },
  },
  {
    material: "日立市議会の議員名簿・所属委員会別議員名簿・会派等別議員名簿",
    usedFor: "議員の会派・所属委員会・役職",
    page: { label: "議員一覧", href: "/members" },
  },
];

export const SOURCE_ORIGINS: readonly SourceOrigin[] = [
  {
    label: "日立市議会（日立市公式ウェブサイト）",
    url: "https://www.city.hitachi.lg.jp/gikai/index.html",
  },
  {
    label: "日立市議会 議案等の議決結果",
    url: "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003722/index.html",
  },
  {
    label: "日立市議会だより",
    url: "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/index.html",
  },
  {
    label: "日立市議会 会議録",
    url: "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/",
  },
  {
    label: "日立市議会 本会議録画",
    url: "https://hitachi-city.stream.jfit.co.jp/",
  },
];
