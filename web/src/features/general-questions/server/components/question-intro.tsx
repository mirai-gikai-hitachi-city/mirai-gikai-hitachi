import {
  COUNCIL_NAME,
  NEWSLETTER_NAME,
} from "@mirai-gikai/shared/municipality";
import { SourceNote } from "@/components/ui/source-note";
import { TextLink } from "@/components/ui/text-link";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";

/**
 * 一般質問とは何か（一覧・会期ページの冒頭で共通に使う説明）と、このページのもとの資料。
 * withSearchGuide は検索のある一覧ページだけで使う（会期ページには検索が無い）
 */
export function QuestionIntro({
  withSearchGuide = false,
}: {
  withSearchGuide?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        一般質問は、定例会ごとに設けられている場で、議員が市長や市の担当部署に対して市政全般について質問できます。
        会派代表質問は、会派を代表する議員が行う質問で、令和元年からは3月の定例会（改選の年は6月の定例会）で行われています。
        {withSearchGuide &&
          "ここでは一般質問と会派代表質問の検索ができます。キーワード、テーマ、議員、任期・会期で探すことができます。"}
      </p>
      <SourceBadge
        kind="official"
        detail="発言通告一覧・本会議の録画"
        className="bg-white"
      />
    </div>
  );
}

/** 出典と注意書き */
export function QuestionSourceNote() {
  return (
    <SourceNote>
      質問する内容は事前に「通告」されます。 質問者・発言順序・質問方式は、
      {COUNCIL_NAME}
      が公式サイトで公開している「定例会の一般質問・会派代表質問」の表から、質問事項（題と内容）は「発言通告一覧」と、本会議の録画のサイト（日立市議会映像配信）に載っている文から、そのまま写しています。
      質問日は録画のサイトの日付です。載せているのは令和元年（平成31年第1回定例会）からの分です。
      {NEWSLETTER_NAME}
      の一般質問のページ（議会がまとめた問と答）は、第217集（令和3年第1回定例会）から第240集（令和8年第3回定例会）までのうち、PDFから文字を写せた分を、紙面の文字のまま載せています（AIによる要約ではありません）。評価はしていません。
      実際の質問・答弁の内容は、各質問のリンクから公式の録画をご確認ください。
      <TextLink href={routes.sources()} className="ml-1">
        出典の種類と読み方について
      </TextLink>
    </SourceNote>
  );
}
