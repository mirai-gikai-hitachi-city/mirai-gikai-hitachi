import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { isVisibleHref } from "@/config/site-sections";
import { routes } from "@/lib/routes";
import {
  COUNCIL_POWERS,
  OTHER_COUNCIL_POWERS,
} from "../../shared/data/council-guide";
import {
  CouncilGuideLayout,
  GUIDE_TEXT,
  SUB_TEXT,
} from "./council-guide-layout";

/**
 * 「市議会の権限」ページ（/council/powers）。
 * 日立市の公式サイトに権限の説明ページが無いので、地方自治法をもとにする。
 * 見出しの順は 議決権 → 調査権 → 検閲検査及び監査請求権 → その他の権限
 */
export function CouncilPowersPage() {
  return (
    <CouncilGuideLayout
      pageKey="powers"
      lead="議会が市の考えを決める場（議決機関）としてしっかり働けるよう、地方自治法でいくつかの権限が与えられています。"
    >
      {COUNCIL_POWERS.map((power) => (
        <section key={power.name} className="flex flex-col gap-4">
          <SectionHeading>{power.name}</SectionHeading>
          <p className={GUIDE_TEXT}>{power.body}</p>
        </section>
      ))}

      <section className="flex flex-col gap-4">
        <SectionHeading>その他の権限</SectionHeading>
        <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
          {OTHER_COUNCIL_POWERS.map((power) => (
            <li key={power.name} className="flex flex-col gap-1 py-3">
              <span className="text-sm font-bold text-mirai-text">
                {power.name}
              </span>
              <span className={SUB_TEXT}>{power.body}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <TextLink
            href={routes.councilPetitions() as Route}
            className="text-sm"
          >
            請願・陳情とは
          </TextLink>
          {/* 請願・陳情の一覧（/petitions）は日立市のデータを用意するまで隠しているので出さない */}
          {isVisibleHref(routes.petitions()) && (
            <TextLink href={routes.petitions() as Route} className="text-sm">
              請願・陳情を見る
            </TextLink>
          )}
        </div>
      </section>
    </CouncilGuideLayout>
  );
}
