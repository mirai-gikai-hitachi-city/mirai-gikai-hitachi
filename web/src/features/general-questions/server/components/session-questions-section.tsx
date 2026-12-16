import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { isVisibleHref } from "@/config/site-sections";
import { routes } from "@/lib/routes";
import {
  getQuestionLinkContext,
  type QuestionLinkContext,
  selectGeneralQuestionsForSession,
  selectRepresentativeQuestionsForSession,
} from "../loaders/get-general-questions";
import { QuestionCard } from "./question-card";

interface SessionQuestionsSectionProps {
  /** 会期のslug（diet_sessions.slug）。一般質問の会期キーと同じ形式 */
  sessionKey: string | null;
}

/**
 * 会期まとめページに載せる「この会期の会派代表質問」と「この会期の一般質問」。
 * 性質が違うので、別々の見出しで分けて並べる。
 * カードは質問事項と録画・記録への導線だけの簡易表示（要旨・PDFは会期ページで）
 */
export async function SessionQuestionsSection({
  sessionKey,
}: SessionQuestionsSectionProps) {
  if (!sessionKey) return null;
  // 一般質問のページ（/questions）を隠している間は、会期のまとめにも出さない
  const general = isVisibleHref(routes.questions())
    ? selectGeneralQuestionsForSession(sessionKey)
    : [];
  const representative = isVisibleHref(routes.representativeQuestions())
    ? selectRepresentativeQuestionsForSession(sessionKey)
    : [];
  if (general.length === 0 && representative.length === 0) return null;
  const context = await getQuestionLinkContext();

  return (
    <>
      {representative.length > 0 && (
        <QuestionGroupSection
          heading="この会期の会派代表質問"
          lead={`${representative.length}人の議員が会派を代表して質問しました`}
          records={representative}
          context={context}
          linkHref={routes.representativeQuestionSession(sessionKey)}
          linkLabel="この会期の会派代表質問のページを見る"
        />
      )}
      {general.length > 0 && (
        <QuestionGroupSection
          heading="この会期の一般質問"
          lead={`${general.length}人の議員が市政について質問しました`}
          records={general}
          context={context}
          linkHref={routes.questionSession(sessionKey)}
          linkLabel="この会期の一般質問のページを見る"
        />
      )}
    </>
  );
}

function QuestionGroupSection({
  heading,
  lead,
  records,
  context,
  linkHref,
  linkLabel,
}: {
  heading: string;
  lead: string;
  records: readonly GeneralQuestionRecord[];
  context: QuestionLinkContext;
  linkHref: string;
  linkLabel: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <SectionHeading>{heading}</SectionHeading>
        <p className="text-xs font-medium text-mirai-text-muted">{lead}</p>
      </div>
      <div className="flex flex-col gap-3">
        {records.map((record) => (
          <QuestionCard
            key={record.id}
            record={record}
            context={context}
            headingLevel="h3"
            compact
          />
        ))}
      </div>
      <TextLink href={linkHref as Route}>{linkLabel}</TextLink>
    </section>
  );
}
