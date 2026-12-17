import {
  CITY_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { COUNCIL_GUIDE_PAGES } from "@/features/council-guide/shared/data/council-guide";
import {
  affiliationOf,
  MEMBER_PROFILES,
  ROSTER_AS_OF,
  ROSTER_LATER_UPDATES,
} from "@/features/members/shared/data/member-profiles";
import { NO_FACTION_LABEL } from "@/features/members/shared/utils/group-members";
import { routes } from "@/lib/routes";
import {
  HITACHI_COMMITTEE_DUTIES,
  HITACHI_COMMITTEE_REFERRALS,
  HITACHI_COMMITTEE_REPORTS,
  HITACHI_COMMITTEE_REPORTS_NOTE,
} from "../../shared/data/hitachi-committee-reports";
import {
  HITACHI_COMMITTEE_KIND_LABELS,
  HITACHI_COMMITTEES,
  type HitachiCommittee,
} from "../../shared/data/hitachi-committees";
import {
  eraDate,
  formatHitachiSessionKey as formatSessionLabel,
  latestDuties,
  listCommitteeSessions,
  listPastRosters,
} from "../../shared/utils/hitachi-committee-view";
import { listCommitteeMembers } from "../../shared/utils/kasama-committee-view";
import {
  RosterDetails,
  RosterNote,
  RosterRowList,
} from "./committee-roster-blocks";

const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";
const NOTE_BOX =
  "rounded-lg border border-dashed border-mirai-border bg-white px-4 py-4 text-sm leading-relaxed text-mirai-text-secondary";

const OPERATION_PAGE = COUNCIL_GUIDE_PAGES.find(
  (page) => page.key === "operation"
);

/** 受け持つ事柄（「市議会の運営」の表）と、いちばん新しい所管事務調査一覧表 */
function DutiesSection({ committee }: { committee: HitachiCommittee }) {
  const duties = latestDuties(committee.name, HITACHI_COMMITTEE_DUTIES);
  if (!committee.scope && !duties) return null;
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>受け持つ事柄</SectionHeading>
      {typeof committee.scope === "string" && (
        <p className="text-sm leading-relaxed text-mirai-text">
          {committee.scope}
        </p>
      )}
      {Array.isArray(committee.scope) && (
        <ul className="list-disc pl-5 text-sm leading-relaxed text-mirai-text">
          {committee.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {committee.scope && (
        <p className="text-xs text-mirai-text-note">
          ※{OFFICIAL_SITE_NAME}の「市議会の運営」の表のとおりです。
        </p>
      )}
      {duties && (
        <RosterDetails
          open={!committee.scope}
          summary={
            <>
              <span className="text-sm font-bold text-mirai-text">
                所管事務調査の事柄
              </span>
              <span className="text-xs text-mirai-text-secondary">
                {duties.items.length}項目・
                {duties.sessionKey &&
                  `${formatSessionLabel(duties.sessionKey)}の一覧表`}
              </span>
            </>
          }
        >
          <p className={SUB_TEXT}>
            委員会が、議案などのほかに調べることにしている事柄です。定例会ごとに会議録の資料の「所管事務調査一覧表」に載っています。
          </p>
          <ol className="list-decimal pl-6 text-sm leading-relaxed text-mirai-text">
            {duties.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <TextLink external href={duties.sourceUrl} className="w-fit text-xs">
            会議録の資料（{formatSessionLabel(duties.sessionKey)}）
          </TextLink>
        </RosterDetails>
      )}
    </section>
  );
}

/** 今の委員（議員名簿の所属委員会から） */
function CurrentMembersSection({ committee }: { committee: HitachiCommittee }) {
  const members = listCommitteeMembers(MEMBER_PROFILES, committee.name);
  // 議長は常任委員会の名簿にかっこ書きで載るが、常任委員を辞退しているので人数に数えない
  const count = members.filter(
    (m) => !(committee.kind === "standing" && m.profile.role === "議長")
  ).length;
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>
        今の委員
        {count > 0 && (
          <span className="ml-2 text-sm font-medium text-mirai-text-muted">
            {count}人
          </span>
        )}
      </SectionHeading>
      {members.length === 0 ? (
        <p className={NOTE_BOX}>
          公式名簿に、この委員会の委員の記載がありません。
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-3 overflow-hidden rounded-md border border-mirai-border bg-white sm:grid-cols-2">
          {members.map(({ key, profile, position }) => (
            <li key={key} className="border-b border-mirai-border">
              <Link
                href={routes.memberDetail(key) as Route}
                className="flex items-center gap-2 px-4 py-2.5 transition-colors hover:bg-muted/50"
              >
                <span className="w-14 shrink-0 text-xs text-mirai-text-muted">
                  議席{profile.seat}番
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-mirai-text">
                    {profile.fullName}
                    {position && (
                      <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 text-xs font-medium">
                        {position}
                      </span>
                    )}
                    {committee.kind === "standing" &&
                      profile.role === "議長" && (
                        <span className="text-xs font-normal text-mirai-text-secondary">
                          （議長。常任委員を辞退）
                        </span>
                      )}
                  </span>
                  <span className="text-xs text-mirai-text-secondary">
                    {affiliationOf(profile) ?? NO_FACTION_LABEL}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs leading-relaxed text-mirai-text-note">
        ※{ROSTER_AS_OF}現在の公式名簿のとおりです（{ROSTER_LATER_UPDATES}
        ）。
        {committee.kind === "standing" &&
          "議長は、先例・申し合わせにより常任委員を辞退しています。"}
      </p>
    </section>
  );
}

/** 前の任期の委員（任期ごとに畳む） */
function PastRosterSection({ committee }: { committee: HitachiCommittee }) {
  const terms = listPastRosters(committee.name);
  if (terms.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>これまでの委員</SectionHeading>
      <p className={SUB_TEXT}>
        前の任期の委員を、会議録の選任・改選の時点ごとに載せています。任期を押すと開きます。
      </p>
      <div className="flex flex-col gap-2">
        {terms.map((term) => (
          <RosterDetails
            key={term.termId}
            open={false}
            summary={
              <span className="text-sm font-bold text-mirai-text">
                {term.termLabel}
              </span>
            }
          >
            {term.snapshots.map((snap) => (
              <div key={snap.date} className="flex flex-col gap-2">
                <h3 className="text-sm font-bold text-mirai-text">
                  {snap.heading}
                </h3>
                <RosterRowList rows={snap.rows} />
                {snap.note && <RosterNote>{snap.note}</RosterNote>}
                <p className="text-xs leading-[1.7] text-mirai-text-note">
                  出典：{snap.sources.join("、")}
                </p>
              </div>
            ))}
          </RosterDetails>
        ))}
      </div>
    </section>
  );
}

/** 定例会ごとの、任された議案・請願の審査結果と委員長報告 */
function SessionsSection({ committee }: { committee: HitachiCommittee }) {
  const sessions = listCommitteeSessions(
    committee.name,
    HITACHI_COMMITTEE_REFERRALS,
    HITACHI_COMMITTEE_REPORTS
  );
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>定例会ごとの審査と委員長報告</SectionHeading>
      <p className={SUB_TEXT}>
        本会議からこの委員会に任された（付託された）議案・請願などと審査の結果（委員会の審査報告書）、最終日の本会議での委員長の報告です。どちらも本会議の会議録に載っています。会期を押すと開きます。
      </p>
      {sessions.length === 0 ? (
        <p className={NOTE_BOX}>
          今載せている範囲の会議録には、この委員会の審査報告書・委員長報告がありません。
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {sessions.map((session, index) => (
            <RosterDetails
              key={session.sessionKey}
              open={index === 0}
              summary={
                <>
                  <span className="text-sm font-bold text-mirai-text">
                    {session.sessionLabel}
                  </span>
                  <span className="text-xs text-mirai-text-muted">
                    {session.referrals.length > 0 &&
                      `審査${session.referrals.length}件`}
                    {session.referrals.length > 0 &&
                      session.reports.length > 0 &&
                      "・"}
                    {session.reports.length > 0 &&
                      `委員長報告${session.reports.length}回`}
                  </span>
                </>
              }
            >
              {session.reports.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {session.reports.map((report) => (
                    <li key={report.id}>
                      <Link
                        href={routes.committeeMeeting(report.id) as Route}
                        className="flex items-start gap-2 rounded-md border border-mirai-border px-3 py-2.5 transition-colors hover:bg-muted/50"
                      >
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="text-sm font-bold text-mirai-text">
                            {report.subject}についての{report.speakerTitle}報告
                            <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
                              {eraDate(report.reportedOn)}・{report.speaker}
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
                  ))}
                </ul>
              )}
              {session.referrals.length > 0 && (
                <ul className="flex flex-col divide-y divide-mirai-border-muted rounded-md border border-mirai-border">
                  {session.referrals.map((item) => (
                    <li
                      key={`${item.documentTitle}-${item.number}-${item.title}`}
                      className="flex flex-col gap-1 px-3 py-2.5"
                    >
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-mirai-text-muted">
                        <span>{item.number}</span>
                        <span className="rounded bg-mirai-surface-key px-1.5 py-0.5 font-bold text-mirai-text">
                          {item.result}
                        </span>
                        {item.note && <span>{item.note}</span>}
                      </span>
                      <span className="text-sm leading-relaxed text-mirai-text">
                        {item.title}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {session.referrals[0] && (
                <TextLink
                  external
                  href={session.referrals[0].sourceUrl}
                  className="w-fit text-xs"
                >
                  審査報告書の載った会議録（{session.sessionLabel}）
                </TextLink>
              )}
            </RosterDetails>
          ))}
        </div>
      )}
      <p className="text-xs leading-relaxed text-mirai-text-note">
        ※{HITACHI_COMMITTEE_REPORTS_NOTE}
      </p>
    </section>
  );
}

/** 委員会ごとのページ（/committees/[slug]、日立市版） */
export function HitachiCommitteeDetailPage({
  committee,
}: {
  committee: HitachiCommittee;
}) {
  const others = HITACHI_COMMITTEES.filter((c) => c.slug !== committee.slug);
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          {HITACHI_COMMITTEE_KIND_LABELS[committee.kind] !== committee.name && (
            <span className="w-fit rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-mirai-text">
              {HITACHI_COMMITTEE_KIND_LABELS[committee.kind]}
              {committee.statusLabel && `（${committee.statusLabel}）`}
            </span>
          )}
          <h1 className="text-2xl font-bold text-mirai-text">
            {committee.name}
          </h1>
          {committee.seats !== null && (
            <p className={SUB_TEXT}>定数{committee.seats}人</p>
          )}
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          <DutiesSection committee={committee} />
          {!committee.past && <CurrentMembersSection committee={committee} />}
          <PastRosterSection committee={committee} />
          <SessionsSection committee={committee} />

          <section className="flex flex-col gap-3">
            <SectionHeading>ほかの委員会</SectionHeading>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <TextLink
                    href={routes.committeeDetail(other.slug) as Route}
                    className="text-sm"
                  >
                    {other.name}
                  </TextLink>
                </li>
              ))}
            </ul>
            <TextLink href={routes.committees() as Route} className="text-sm">
              委員会の一覧へ
            </TextLink>
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeading>このページのもと</SectionHeading>
            <p className={SUB_TEXT}>
              受け持つ事柄と定数は{OFFICIAL_SITE_NAME}
              の「市議会の運営」、委員は公式の名簿と会議録（選任・改選）、審査の結果と委員長報告は本会議の会議録をもとにしました。委員会の会議録は公開されていないため、委員会の中でのやりとりは、委員長報告に書かれていることだけです。正確な内容は、市のページと会議録で確かめてください。
            </p>
            {OPERATION_PAGE && (
              <TextLink
                external
                href={OPERATION_PAGE.source.url}
                className="w-fit text-sm"
              >
                市議会の運営（{CITY_NAME}）
              </TextLink>
            )}
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "委員会", href: routes.committees() },
            { label: committee.name },
          ]}
        />
      </Container>
    </div>
  );
}
