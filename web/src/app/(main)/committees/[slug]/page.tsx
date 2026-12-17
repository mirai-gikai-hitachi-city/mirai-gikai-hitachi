import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HitachiCommitteeDetailPage } from "@/features/committees/server/components/hitachi-committee-detail-page";
import {
  getHitachiCommittee,
  HITACHI_COMMITTEES,
} from "@/features/committees/shared/data/hitachi-committees";
import { routes } from "@/lib/routes";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

interface CommitteeDetailRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 86400;

// 委員会は決まった数だけなので、すべてビルド時に作る
export function generateStaticParams() {
  return HITACHI_COMMITTEES.map((committee) => ({ slug: committee.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: CommitteeDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const committee = getHitachiCommittee(slug);
  if (!committee) {
    return { title: "委員会が見つかりません" };
  }

  const path = routes.committeeDetail(committee.slug);
  const title = `${committee.name}（${COUNCIL_NAME}）の委員と審査`;
  const description = `${COUNCIL_NAME}の${committee.name}の受け持つ事柄、今とこれまでの委員、定例会ごとに任された議案・請願の審査結果と委員長報告を、会議録をもとにまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...buildPageShareMetadata({ title, description, path }),
  };
}

export default async function CommitteeDetailRoute({
  params,
}: CommitteeDetailRouteProps) {
  const { slug } = await params;
  const committee = getHitachiCommittee(slug);
  if (!committee) {
    notFound();
  }

  return <HitachiCommitteeDetailPage committee={committee} />;
}
