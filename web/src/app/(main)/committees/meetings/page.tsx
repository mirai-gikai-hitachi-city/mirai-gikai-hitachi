import type { Metadata } from "next";
import { HitachiCommitteeReportListPage } from "@/features/committees/server/components/hitachi-committee-report-pages";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// 中身は会議録から作った静的なデータだけ
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.committeeMeetings.title,
  description: PAGE_COPY.committeeMeetings.description,
  alternates: {
    canonical: routes.committeeMeetings(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.committeeMeetings,
    path: routes.committeeMeetings(),
  }),
};

export default function CommitteeReportsPage() {
  return <HitachiCommitteeReportListPage />;
}
