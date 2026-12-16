import {
  COUNCIL_NAME,
  NEWSLETTER_NAME,
} from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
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
        {withSearchGuide &&
          "ここでは一般質問の検索ができます。キーワード、テーマ、議員、任期・会期で探すことができます。"}
        会派を代表して行う会派代表質問は、
        <TextLink
          href={routes.representativeQuestions() as Route}
          className="mx-1"
        >
          会派代表質問のページ
        </TextLink>
        にまとめています。
      </p>
      <SourceBadge
        kind="official"
        detail="発言通告一覧・本会議の録画・会議録"
        className="bg-white"
      />
    </div>
  );
}

/** 会派代表質問とは何か（一覧・会期ページの冒頭で共通に使う説明） */
export function RepresentativeQuestionIntro() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        会派代表質問は、会派を代表する議員が行う質問です。市議会の説明では、原則として当初予算を審議する3月の定例会で、市長の施政方針を受けて行うものとされています（改選の年は6月の定例会）。
        議員が個人で通告する
        <TextLink href={routes.questions() as Route} className="mx-1">
          一般質問
        </TextLink>
        とは別のページにしています。
        会議録で確かめられるいちばん古い平成4年にも行われていて、ここには平成26年からの分を載せています。
      </p>
      <SourceBadge
        kind="official"
        detail="発言通告一覧・本会議の録画・会議録"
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
      質問日は録画のサイトの日付です。
      公式サイトの表と発言通告一覧が無い平成26年第2回〜平成30年第4回定例会は、質問者・質問事項を録画のサイトから、発言の順・質問方式を会議録から写しています。
      録画も無い平成26年第1回定例会は、質問者・質問日・質問方式を会議録から、質問事項を一般質問は会議録で議員が読み上げた題から、会派代表質問は
      {NEWSLETTER_NAME}
      第187集の「全質問項目」から写しています。
      載せているのは平成26年第1回定例会からの分です。
      {NEWSLETTER_NAME}
      の一般質問のページ（議会がまとめた問と答）は、第217集（令和3年第1回定例会）から第240集（令和8年第3回定例会）までのうち、PDFから文字を写せた分を、紙面の文字のまま載せています（AIによる要約ではありません）。評価はしていません。
      実際の質問・答弁の内容は、各質問のリンクから公式の録画をご確認ください。
      <TextLink href={routes.sources()} className="ml-1">
        出典の種類と読み方について
      </TextLink>
    </SourceNote>
  );
}
