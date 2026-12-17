import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HitachiCommitteeReportDetailPage } from "@/features/committees/server/components/hitachi-committee-report-pages";
import { HITACHI_COMMITTEE_REPORTS } from "@/features/committees/shared/data/hitachi-committee-reports";
import { routes } from "@/lib/routes";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

interface CommitteeReportRouteProps {
  params: Promise<{
    id: string;
  }>;
}

export const revalidate = 86400;

// 委員長報告は会議録から作った静的なデータなので、すべてビルド時に作る
export function generateStaticParams() {
  return HITACHI_COMMITTEE_REPORTS.map((report) => ({ id: report.id }));
}

export const dynamicParams = false;

function findReport(id: string) {
  return HITACHI_COMMITTEE_REPORTS.find((report) => report.id === id) ?? null;
}

export async function generateMetadata({
  params,
}: CommitteeReportRouteProps): Promise<Metadata> {
  const { id } = await params;
  const report = findReport(id);
  if (!report) {
    return { title: "委員長報告が見つかりません" };
  }

  const path = routes.committeeMeeting(report.id);
  const title = `${report.sessionName} ${report.committee}の${report.speakerTitle}報告（${report.subject}）`;
  const description = `${COUNCIL_NAME}の${report.sessionName}の本会議で、${report.committee}${report.speakerTitle}の${report.speaker}議員が報告した内容の全文です（会議録のとおり）。`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...buildPageShareMetadata({
      title,
      description,
      path,
      type: "article",
      publishedTime: report.reportedOn,
    }),
  };
}

export default async function CommitteeReportRoute({
  params,
}: CommitteeReportRouteProps) {
  const { id } = await params;
  const report = findReport(id);
  if (!report) {
    notFound();
  }

  return <HitachiCommitteeReportDetailPage report={report} />;
}
