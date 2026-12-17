import type { Metadata } from "next";
import { PastMemberListPage } from "@/features/members/server/components/past-member-list-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// 中身は名簿の静的なデータだけ
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.memberPast.title,
  description: PAGE_COPY.memberPast.description,
  alternates: {
    canonical: routes.memberPast(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.memberPast,
    path: routes.memberPast(),
  }),
};

export default function PastMembersPage() {
  return <PastMemberListPage />;
}
