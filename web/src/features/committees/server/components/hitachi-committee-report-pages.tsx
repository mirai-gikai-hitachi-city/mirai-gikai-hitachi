import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import {
  HITACHI_COMMITTEE_REPORTS,
  HITACHI_COMMITTEE_REPORTS_NOTE,
  type HitachiCommitteeReport,
} from "../../shared/data/hitachi-committee-reports";
import { getHitachiCommitteeByName } from "../../shared/data/hitachi-committees";
import {
  adjacentReports,
  eraDate,
  sessionOrder,
  sortReportsNewestFirst,
} from "../../shared/utils/hitachi-committee-view";

const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";
const PAGE_TITLE = "委員長報告";

function reportTitle(report: HitachiCommitteeReport): string {
  return `${report.committee}の${report.speakerTitle}報告（${report.subject}）`;
}

/** 年ごと → 会期ごとに分ける（新しい順） */
function groupBySession(reports: readonly HitachiCommitteeReport[]) {
  const sessions = new Map<
    string,
    {
      sessionKey: string;
      sessionName: string;
      reports: HitachiCommitteeReport[];
    }
  >();
  for (const r of sortReportsNewestFirst(reports)) {
    const s = sessions.get(r.sessionKey) ?? {
      sessionKey: r.sessionKey,
      sessionName: r.sessionName,
      reports: [],
    };
    s.reports.push(r);
    sessions.set(r.sessionKey, s);
  }
  const list = [...sessions.values()].sort(
    (a, b) => sessionOrder(b.sessionKey) - sessionOrder(a.sessionKey)
  );
  const years = new Map<string, typeof list>();
  for (const s of list) {
    const year = s.sessionName.match(/^(.+?年)/)?.[1] ?? s.sessionName;
    years.set(year, [...(years.get(year) ?? []), s]);
  }
  return [...years.entries()].map(([year, sessions]) => ({ year, sessions }));
}

function ReportRow({ report }: { report: HitachiCommitteeReport }) {
  return (
    <li>
      <Link
        href={routes.committeeMeeting(report.id) as Route}
        className="flex items-start gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm font-bold text-mirai-text">
            {report.committee}
            <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
              {report.subject}・{report.speakerTitle} {report.speaker}
            </span>
          </span>
          {report.voteSentences[0] && (
            <span className="line-clamp-2 text-xs leading-relaxed text-mirai-text-secondary">
              {report.voteSentences[0]}
            </span>
          )}
        </span>
        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-mirai-text-muted" />
      </Link>
    </li>
  );
}

/** 委員長報告の一覧（/committees/meetings、日立市版） */
export function HitachiCommitteeReportListPage() {
  const years = groupBySession(HITACHI_COMMITTEE_REPORTS);
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">{PAGE_TITLE}</h1>
          <p className={SUB_TEXT}>
            定例会の最終日などに、委員長が本会議で「委員会でどんな審査をし、どう決めたか」を報告したものです。委員会の会議録は公開されていないので、委員会の中のやりとりを知る手がかりになります。本会議の会議録のとおりに載せています（要約はしていません）。
          </p>
          <TextLink href={routes.committees() as Route} className="text-sm">
            委員会の一覧へ
          </TextLink>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-3">
          {years.map(({ year, sessions }, index) => (
            <details
              key={year}
              open={index === 0}
              className="group rounded-md border border-mirai-border bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  aria-hidden
                  className="size-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                />
                <span className="text-[15px] font-bold text-mirai-text">
                  {year}
                </span>
                <span className="text-xs text-mirai-text-muted">
                  {sessions.reduce((n, s) => n + s.reports.length, 0)}件
                </span>
              </summary>
              <div className="flex flex-col gap-4 border-t border-mirai-border px-3 py-4">
                {sessions.map((s) => (
                  <section key={s.sessionKey} className="flex flex-col gap-2">
                    <h2 className="px-1 text-[15px] font-bold text-mirai-text">
                      {s.sessionName}
                      <span className="ml-2 text-xs font-normal text-mirai-text-muted">
                        {eraDate(s.reports[0].reportedOn)}
                      </span>
                    </h2>
                    <ul className="flex flex-col divide-y divide-mirai-border-muted rounded-md border border-mirai-border">
                      {s.reports.map((r) => (
                        <ReportRow key={r.id} report={r} />
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </details>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-mirai-text-note">
          ※{HITACHI_COMMITTEE_REPORTS_NOTE}
        </p>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "委員会", href: routes.committees() },
            { label: PAGE_TITLE },
          ]}
        />
      </Container>
    </div>
  );
}

/** 委員長報告1回分（/committees/meetings/[id]、日立市版） */
export function HitachiCommitteeReportDetailPage({
  report,
}: {
  report: HitachiCommitteeReport;
}) {
  const committee = getHitachiCommitteeByName(report.committee);
  const { older, newer } = adjacentReports(report, HITACHI_COMMITTEE_REPORTS);
  const sameDay = HITACHI_COMMITTEE_REPORTS.filter(
    (r) => r.sessionKey === report.sessionKey && r.id !== report.id
  );
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <span className="text-xs font-bold text-mirai-text-secondary">
            {report.sessionName}・{eraDate(report.reportedOn)}の本会議
          </span>
          <h1 className="text-2xl font-bold leading-relaxed text-mirai-text">
            {reportTitle(report)}
          </h1>
          <p className={SUB_TEXT}>
            報告した人：{report.committee}
            {report.speakerTitle} {report.speaker}
          </p>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-10">
          {report.voteSentences.length > 0 && (
            <section className="flex flex-col gap-3">
              <SectionHeading>採決についての言葉</SectionHeading>
              <ul className="flex flex-col gap-2">
                {report.voteSentences.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border-l-4 border-mirai-border bg-white px-3 py-2 text-sm leading-relaxed text-mirai-text"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-mirai-text-note">
                ※報告の本文から、「全会一致」「賛成多数」など採決について述べた文を抜き出したものです。
              </p>
            </section>
          )}

          <section className="flex flex-col gap-3">
            <SectionHeading>報告の全文</SectionHeading>
            <div className="flex flex-col gap-3 rounded-lg border border-mirai-border bg-white px-4 py-4">
              {report.paragraphs.map((p, i) => (
                <p
                  // 同じ文の段落が続くことがあるので、順番も key に入れる
                  key={`${i}-${p.slice(0, 20)}`}
                  className="text-[15px] leading-[1.9] text-mirai-text"
                >
                  {p}
                </p>
              ))}
            </div>
            <TextLink
              external
              href={report.minutesUrl}
              className="w-fit text-sm"
            >
              本会議の会議録（{eraDate(report.reportedOn)}）で確かめる
            </TextLink>
            <p className="text-xs leading-relaxed text-mirai-text-note">
              ※会議録の字のまま載せています（名乗りと「登壇」の印は外しました）。会議録のサイトは、正式な記録は会議録冊子で確かめるよう注意しています。
            </p>
          </section>

          {sameDay.length > 0 && (
            <section className="flex flex-col gap-3">
              <SectionHeading>同じ会期のほかの委員長報告</SectionHeading>
              <ul className="flex flex-col divide-y divide-mirai-border-muted rounded-md border border-mirai-border bg-white">
                {sameDay.map((r) => (
                  <ReportRow key={r.id} report={r} />
                ))}
              </ul>
            </section>
          )}

          <section className="flex flex-col gap-2">
            <SectionHeading>この委員会のほかの報告</SectionHeading>
            <div className="flex flex-col gap-1 text-sm">
              {newer && (
                <TextLink href={routes.committeeMeeting(newer.id) as Route}>
                  次の報告：{newer.sessionName}（{newer.subject}）
                </TextLink>
              )}
              {older && (
                <TextLink href={routes.committeeMeeting(older.id) as Route}>
                  前の報告：{older.sessionName}（{older.subject}）
                </TextLink>
              )}
              {committee && (
                <TextLink
                  href={routes.committeeDetail(committee.slug) as Route}
                >
                  {committee.name}のページへ
                </TextLink>
              )}
              <TextLink href={routes.committeeMeetings() as Route}>
                委員長報告の一覧へ
              </TextLink>
            </div>
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "委員会", href: routes.committees() },
            { label: PAGE_TITLE, href: routes.committeeMeetings() },
            { label: `${report.sessionName} ${report.committee}` },
          ]}
        />
      </Container>
    </div>
  );
}
