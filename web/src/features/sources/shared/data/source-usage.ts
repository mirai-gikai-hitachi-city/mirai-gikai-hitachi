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
    usedFor: "議案の番号・件名・議決結果・議決日",
    page: { label: "会期一覧", href: routes.archive() },
  },
  {
    material: "日立市議会だより",
    usedFor: "議員別の賛否（賛否が分かれた議案）",
  },
  {
    material: "本会議の会議録",
    usedFor: "議案の解説（提案理由・討論）",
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
