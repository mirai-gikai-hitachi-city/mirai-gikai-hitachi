import { CITY_NAME, COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { isVisibleHref } from "@/config/site-sections";
import { routes } from "@/lib/routes";
import { COUNCIL_GUIDE_PAGES } from "../../shared/data/council-guide";
import { PetitionFlowDiagram } from "./council-guide-diagrams";
import {
  CouncilGuideLayout,
  GUIDE_TEXT,
  SUB_TEXT,
} from "./council-guide-layout";

/** 市の「請願・陳情」のページ（出し方のくわしい案内・書式・提出期限はこちらに任せる） */
const CITY_PETITION_PAGE = COUNCIL_GUIDE_PAGES.find(
  (page) => page.key === "petitions"
)?.source.url;

/** これまでの請願・陳情の審議結果（市のページ） */
const CITY_PETITION_RESULTS_URL =
  "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/index.html";

/** 請願・陳情の対象になる事項（市のページの記載のまま） */
const SUBJECTS = [
  "日立市の公益に関する事項",
  "国や茨城県に意見書の提出を求める事項",
  "その他市政に関する要望",
] as const;

/** 出し方（市のページの「提出方法」） */
const WAYS = [
  {
    name: "持参",
    body: "平日の午前8時30分から午後5時まで、市役所本庁舎7階の議会事務局で受け付けます。",
    reviewed: true,
  },
  {
    name: "郵送",
    body: "日立市議会事務局あてに送ります。郵送された陳情は審査せず、参考として全議員に配られます。",
    reviewed: false,
  },
  {
    name: "オンライン",
    body: "市の電子申請システムで出せます（署名簿を付けるものは出せません）。オンラインで出された陳情は審査せず、参考として全議員に配られます。",
    reviewed: false,
  },
] as const;

/**
 * 「請願・陳情とは」ページ（/council/petitions。日立市の「請願・陳情」に対応）。
 * 市のページに書いてあることだけを載せる。提出期限は会ごとに変わるので数字は書かず、市のページへ案内する
 */
export function CouncilPetitionsPage() {
  const petitionsHref = routes.petitions();
  return (
    <CouncilGuideLayout
      pageKey="petitions"
      lead="市政などについての要望を市議会に出し、その実現を求めるものに、請願と陳情があります。請願と陳情の違い、出し方、出したあとの流れをまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>請願と陳情</SectionHeading>
        <p className={GUIDE_TEXT}>
          市政や市の仕事などについて、市議会に要望を出し、その実現を求めるものです。
          違いは、市議会議員の紹介があるかどうかです。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1 rounded-lg border-2 border-mirai-border bg-white px-3 py-3">
            <span className="text-base font-bold text-mirai-text">請願</span>
            <span className={SUB_TEXT}>
              紹介議員（1人以上）の署名または記名押印が必要です。
            </span>
          </div>
          <div className="flex flex-col gap-1 rounded-lg border-2 border-mirai-border bg-white px-3 py-3">
            <span className="text-base font-bold text-mirai-text">陳情</span>
            <span className={SUB_TEXT}>紹介議員は要りません。</span>
          </div>
        </div>
        <h3 className="text-base font-bold text-mirai-text">対象になる事項</h3>
        <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
          {SUBJECTS.map((item) => (
            <li key={item} className={`py-2.5 ${GUIDE_TEXT}`}>
              {item}
            </li>
          ))}
        </ul>
        <p className={SUB_TEXT}>
          身近な困りごとは、市役所の担当の課か市民相談室への相談が案内されています。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>出し方</SectionHeading>
        <p className={GUIDE_TEXT}>
          出す前に、必ず議会事務局に電話などで相談するよう案内されています（書類に不備があると受け付けられないことがあります）。
          提出の期限は、原則として各定例会の開会日の翌日の午後5時までです。
        </p>
        <h3 className="text-base font-bold text-mirai-text">出す書類</h3>
        <ul className={`list-disc pl-5 ${GUIDE_TEXT}`}>
          <li>請願書（陳情書）</li>
          <li>
            請願・陳情に係る氏名等の公開に関する確認書（令和8年第4回定例会の分から）
          </li>
          <li>必要なときは、署名簿や案内図など</li>
        </ul>
        <p className={SUB_TEXT}>
          請願書（陳情書）は、A4の用紙に原則として横書き・左とじで、提出年月日・住所・氏名と、件名・趣旨（理由）・請願（陳情）項目を書きます。
          記名押印か、署名（押印は要りません）をします。
          請願書には、紹介議員1人以上の署名または記名押印が要ります。
        </p>
        <p className={SUB_TEXT}>
          出された請願・陳情の氏名（団体は名称と代表者の役職・氏名）は、市議会のホームページや会議録検索システムで公開されます。
          住所は町名まで公開され、番地や連絡先は公開されません。
        </p>
        <h3 className="text-base font-bold text-mirai-text">出す方法</h3>
        <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
          {WAYS.map((way) => (
            <li key={way.name} className="flex flex-col gap-1 py-3">
              <span className="text-sm font-bold text-mirai-text">
                {way.name}
              </span>
              <span className={SUB_TEXT}>{way.body}</span>
            </li>
          ))}
        </ul>
        {CITY_PETITION_PAGE && (
          <TextLink external href={CITY_PETITION_PAGE} className="text-sm">
            出し方の案内・書式・提出期限（{CITY_NAME}）
          </TextLink>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>出したあとの流れ</SectionHeading>
        <p className={GUIDE_TEXT}>
          請願・陳情は、原則として所管の委員会に付託し、審査します。
          本会議で委員長が審査の結果を報告し、採択か不採択かを議決します。
          結果は提出者に知らされ、採択されたものは関係機関に送られます。
        </p>
        <PetitionFlowDiagram />
        <p className={SUB_TEXT}>
          郵送やオンラインで出された陳情は、この流れでは審査せず、参考として全議員に配られます。
          定例会は原則として年4回なので、受け付けた時期によっては次の定例会での審議になります。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>これまでの請願・陳情を見る</SectionHeading>
        <p className={GUIDE_TEXT}>
          {COUNCIL_NAME}
          に出された請願・陳情と、その審議の結果は、市のページで見られます。
        </p>
        <TextLink external href={CITY_PETITION_RESULTS_URL} className="text-sm">
          請願等審議結果（{CITY_NAME}）
        </TextLink>
        {isVisibleHref(petitionsHref) && (
          <TextLink href={petitionsHref as Route} className="text-sm">
            請願・陳情の一覧を見る
          </TextLink>
        )}
      </section>
    </CouncilGuideLayout>
  );
}
