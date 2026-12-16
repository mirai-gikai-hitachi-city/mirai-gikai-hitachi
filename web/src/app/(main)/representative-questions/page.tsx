import type { Metadata } from "next";
import { RepresentativeQuestionListPage } from "@/features/general-questions/server/components/representative-question-list-page";
import { getRepresentativeSessionGroups } from "@/features/general-questions/server/loaders/get-general-questions";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// ISR: 質問データは静的（デプロイで更新）
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.representativeQuestions.title,
  description: PAGE_COPY.representativeQuestions.description,
  alternates: {
    canonical: routes.representativeQuestions(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.representativeQuestions,
    path: routes.representativeQuestions(),
  }),
};

export default function RepresentativeQuestionsPage() {
  return (
    <RepresentativeQuestionListPage groups={getRepresentativeSessionGroups()} />
  );
}
