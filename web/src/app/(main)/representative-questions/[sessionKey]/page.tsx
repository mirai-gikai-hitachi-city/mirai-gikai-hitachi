import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeneralQuestionSessionPage } from "@/features/general-questions/server/components/general-question-session-page";
import {
  getQuestionLinkContext,
  getRepresentativeSessionGroups,
  selectGeneralQuestionsForSession,
} from "@/features/general-questions/server/loaders/get-general-questions";
import { routes } from "@/lib/routes";
import { describeQuestionSession } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

interface RepresentativeQuestionSessionPageProps {
  params: Promise<{ sessionKey: string }>;
}

// ISR: 静的データが主だが、リンク解決にキャッシュ済みのDBデータを使う
export const revalidate = 86400;

// 全パスをリクエスト時に生成してキャッシュする（オンデマンドISR）
export function generateStaticParams() {
  return [];
}

function findGroups(sessionKey: string) {
  const groups = getRepresentativeSessionGroups();
  const index = groups.findIndex((group) => group.sessionKey === sessionKey);
  if (index === -1) return null;
  return {
    group: groups[index],
    // groups は新しい順なので、次の要素が古い会期・前の要素が新しい会期
    older: groups[index + 1] ?? null,
    newer: groups[index - 1] ?? null,
  };
}

export async function generateMetadata({
  params,
}: RepresentativeQuestionSessionPageProps): Promise<Metadata> {
  const { sessionKey } = await params;
  const found = findGroups(sessionKey);
  if (!found) return { title: "会派代表質問が見つかりません" };
  const title = `${COUNCIL_NAME} ${found.group.sessionName}の会派代表質問`;
  const description = describeQuestionSession({
    sessionName: found.group.sessionName,
    memberNames: found.group.records.map((r) => r.memberName),
    kindLabel: "会派代表質問",
  });
  const path = routes.representativeQuestionSession(sessionKey);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...buildPageShareMetadata({ title, description, path }),
  };
}

export default async function RepresentativeQuestionSessionPage({
  params,
}: RepresentativeQuestionSessionPageProps) {
  const { sessionKey } = await params;
  const found = findGroups(sessionKey);
  if (!found) notFound();
  const context = await getQuestionLinkContext();
  return (
    <GeneralQuestionSessionPage
      kind="representative"
      group={found.group}
      older={found.older}
      newer={found.newer}
      context={context}
      otherKindCount={selectGeneralQuestionsForSession(sessionKey).length}
    />
  );
}
