import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { SEAT_HISTORY } from "../../shared/data/council-guide";
import { CouncilGuideLayout, GUIDE_TEXT } from "./council-guide-layout";

const GUIDE_SUB_TEXT = "text-xs leading-relaxed text-mirai-text-secondary";

/**
 * 「市議会の組織」ページ（/council/organization）。議員・議長と副議長・会派・議会事務局。
 * 日立市の「市議会の仕組み」の見出しの順（議員 → 議長・副議長 → 会派 → 議会事務局）。
 * 市のページにある会派ごとの人数は令和6年2月時点のものなので写さず、議員一覧（会派ごと）へ案内する
 */
export function CouncilOrganizationPage() {
  return (
    <CouncilGuideLayout
      pageKey="organization"
      lead="市議会には、誰がいて、どんな役目をしているのか。議員・議長と副議長・会派・議会事務局についてまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>議員</SectionHeading>
        <p className={GUIDE_TEXT}>
          議員は、4年ごとの選挙で選ばれます。人数（定数）は条例で決まっていて、いまは24人です。
          平成23年からの任期では、次のように変わってきました。
        </p>
        <table className="w-full border-collapse text-sm leading-relaxed">
          <thead>
            <tr className="text-xs text-mirai-text-secondary">
              <th scope="col" className="pb-2 text-left font-bold">
                任期
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                定数
              </th>
            </tr>
          </thead>
          <tbody>
            {SEAT_HISTORY.map((row) => (
              <tr
                key={row.period}
                className="border-t border-mirai-border-muted"
              >
                <td className="py-2 pr-2 align-top text-mirai-text">
                  {row.period}
                </td>
                <td className="py-2 text-right align-top font-bold text-mirai-text">
                  {row.seats}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={GUIDE_SUB_TEXT}>
          前の3つの任期は、市の選挙結果のページの定数です。
          任期の途中で議員が辞めると、定数より少なくなることがあります（令和8年10月31日現在は23人）。
        </p>
        <TextLink href={routes.memberArchive() as Route} className="text-sm">
          議員一覧を見る
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議長・副議長</SectionHeading>
        <p className={GUIDE_TEXT}>
          議長と副議長は、議会で、議員の中から選挙で選ばれます。
        </p>
        <p className={GUIDE_TEXT}>
          <strong>議長</strong>
          は議会を代表し、議事を整理したり、議会の事務を処理したりする権限を持っています。
        </p>
        <p className={GUIDE_TEXT}>
          <strong>副議長</strong>
          は、議長が病気などでいないときに、議長の代わりを務めます。
        </p>
        <TextLink href={routes.memberChairs() as Route} className="text-sm">
          議長・副議長一覧を見る
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>会派</SectionHeading>
        <p className={GUIDE_TEXT}>
          市政について同じ考えや意見を持つ議員が集まってつくるグループを、
          <strong>会派</strong>といいます。
          日立市議会では3人以上のグループを会派と認めていて、3人未満の議員は「無会派」と表示しています。
        </p>
        <TextLink href={routes.memberByFaction() as Route} className="text-sm">
          会派ごとの議員を見る
        </TextLink>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>議会事務局</SectionHeading>
        <p className={GUIDE_TEXT}>
          市議会の仕事を円滑に進めるために置かれている、市の職員の部署です。
          本会議・委員会の事務や、市議会での話し合いをまとめた会議録の作成など、議会の運営の事務をしています。
        </p>
        <p className={GUIDE_SUB_TEXT}>
          職員は10人です（市のページ「市議会の仕組み」、令和6年2月28日更新の時点）。
        </p>
      </section>
    </CouncilGuideLayout>
  );
}
