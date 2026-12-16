import { Disclosure } from "@/components/ui/disclosure";
import { isVisibleHref } from "@/config/site-sections";
import { routes } from "@/lib/routes";
import { groupQuestionsByTerm } from "../../shared/utils/council-terms";
import {
  countQuestionItems,
  groupQuestionsBySession,
  selectQuestionsByMember,
} from "../../shared/utils/group-questions";
import {
  getAllGeneralQuestions,
  getQuestionLinkContext,
} from "../loaders/get-general-questions";
import { QuestionCard } from "./question-card";

interface MemberQuestionsSectionProps {
  /** 議員の姓 */
  familyName: string;
  /** 公式名簿のフルネーム（同姓の別人の質問を混ぜないため。名簿に無ければ null） */
  fullName: string | null;
}

/**
 * 議員個人ページに載せる「一般質問で取り上げたこと」。
 * 任期 → 定例会の2段の折りたたみにする（新しい順。いちばん新しい任期だけ開いておく）
 */
export async function MemberQuestionsSection({
  familyName,
  fullName,
}: MemberQuestionsSectionProps) {
  // 一般質問のページ（/questions）を隠している間は、議員のページにも出さない
  if (!isVisibleHref(routes.questions())) return null;
  const records = selectQuestionsByMember(getAllGeneralQuestions(), {
    familyName,
    fullName,
  });
  if (records.length === 0) return null;
  const context = await getQuestionLinkContext();
  const termGroups = groupQuestionsByTerm(records);
  // 議員ごとのページなので、一般質問と会派代表質問の両方を並べる（カードに「会派代表質問」の印が付く）。
  // 回数は性質が違うので分けて数える
  const hasRepresentative = records.some((record) => record.isRepresentative);
  const formatCount = (list: typeof records) => {
    const representative = list.filter((r) => r.isRepresentative).length;
    const general = list.length - representative;
    return representative > 0
      ? `一般質問${general}回・会派代表質問${representative}回`
      : `${general}回`;
  };

  return (
    <section className="mb-8 flex flex-col gap-3">
      <h2 className="text-lg font-bold text-mirai-text">
        {hasRepresentative
          ? "一般質問・会派代表質問で取り上げたこと"
          : "一般質問で取り上げたこと"}
      </h2>
      {termGroups.map(({ term, records: termRecords }, termIndex) => (
        <Disclosure
          key={term.endYear}
          variant="outer"
          defaultOpen={termIndex === 0}
          summary={
            <h3 className="text-sm font-bold text-mirai-text">
              {term.label}
              <span className="ml-2 font-medium text-mirai-text-muted">
                {formatCount(termRecords)}
              </span>
            </h3>
          }
        >
          {groupQuestionsBySession(termRecords).map((session) => (
            <Disclosure
              key={session.sessionKey}
              variant="inner"
              summary={
                <h4 className="text-sm font-bold text-mirai-text">
                  {session.sessionName}
                  <span className="ml-2 text-xs font-medium text-mirai-text-muted">
                    質問事項{countQuestionItems(session.records)}件
                  </span>
                </h4>
              }
            >
              {session.records.map((record) => (
                <QuestionCard
                  key={record.id}
                  record={record}
                  context={context}
                  headingLevel="h4"
                  compact
                  headingBySession
                  hideHeading
                />
              ))}
            </Disclosure>
          ))}
        </Disclosure>
      ))}
    </section>
  );
}
