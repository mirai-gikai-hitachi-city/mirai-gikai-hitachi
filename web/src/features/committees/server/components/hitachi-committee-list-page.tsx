import {
  CITY_NAME,
  COUNCIL_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import {
  COUNCIL_GUIDE_PAGES,
  SPECIAL_COMMITTEES,
  STANDING_COMMITTEES,
  STEERING_COMMITTEE,
} from "@/features/council-guide/shared/data/council-guide";
import {
  MEMBER_PROFILES,
  ROSTER_LATER_UPDATES,
  ROSTER_SOURCES,
} from "@/features/members/shared/data/member-profiles";
import type { CommitteeMemberEntry } from "@/features/members/shared/utils/group-members";
import { routes } from "@/lib/routes";
import { getHitachiCommitteeByName } from "../../shared/data/hitachi-committees";
import { listCommitteeMembers } from "../../shared/utils/kasama-committee-view";

const PAGE_TITLE = "委員会一覧";

const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";

/** 委員会の説明（定数・所管）は「市議会の運営」から */
const OPERATION_PAGE = COUNCIL_GUIDE_PAGES.find(
  (page) => page.key === "operation"
);

/** 広報広聴委員会（所属委員会別議員名簿に載っている。所管は「市議会の運営」の表に無い） */
const PUBLICITY_COMMITTEE_NAME = "広報広聴委員会";

interface CommitteeInfo {
  name: string;
  seats: number | null;
  scope: string | readonly string[] | null;
}

/**
 * 所属委員会別議員名簿では、議長は常任委員会の欄にかっこ書きで載り、
 * 「先例・申し合わせに基づき、常任委員を辞退しています」と注記されている。
 * 名前は出すが、委員の人数には数えない
 */
function isDeclinedChair(member: CommitteeMemberEntry): boolean {
  return member.profile.role === "議長";
}

/** 委員長・副委員長を先に、あとは議席番号の順（名簿から引いた順のまま） */
function MemberNames({
  members,
}: {
  members: readonly CommitteeMemberEntry[];
}) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
      {members.map((member) => (
        <li key={member.key}>
          <Link
            href={routes.memberDetail(member.key) as Route}
            className="text-mirai-text underline-offset-2 hover:underline"
          >
            {member.profile.fullName}
          </Link>
          {member.position && (
            <span className="ml-0.5 text-xs text-mirai-text-secondary">
              （{member.position}）
            </span>
          )}
          {isDeclinedChair(member) && (
            <span className="ml-0.5 text-xs text-mirai-text-secondary">
              （議長。常任委員を辞退）
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function CommitteeCard({ committee }: { committee: CommitteeInfo }) {
  const members = listCommitteeMembers(MEMBER_PROFILES, committee.name);
  const memberCount = members.filter((m) => !isDeclinedChair(m)).length;
  const page = getHitachiCommitteeByName(committee.name);
  return (
    <li className="flex flex-col gap-2 rounded-lg border border-mirai-border bg-white px-4 py-3">
      <span className="text-base font-bold text-mirai-text">
        {page ? (
          <TextLink
            href={routes.committeeDetail(page.slug) as Route}
            className="text-base font-bold"
          >
            {committee.name}
          </TextLink>
        ) : (
          committee.name
        )}
        <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
          {committee.seats !== null && `定数${committee.seats}人・`}
          委員{memberCount}人
        </span>
      </span>
      {typeof committee.scope === "string" && (
        <span className={SUB_TEXT}>{committee.scope}</span>
      )}
      {Array.isArray(committee.scope) && (
        <ul className={`list-disc pl-5 ${SUB_TEXT}`}>
          {committee.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {members.length > 0 && <MemberNames members={members} />}
    </li>
  );
}

function CommitteeSection({
  title,
  note,
  committees,
}: {
  title: string;
  note: string;
  committees: readonly CommitteeInfo[];
}) {
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading>{title}</SectionHeading>
      <p className={SUB_TEXT}>{note}</p>
      <ul className="flex flex-col gap-3">
        {committees.map((committee) => (
          <CommitteeCard key={committee.name} committee={committee} />
        ))}
      </ul>
    </section>
  );
}

/**
 * 委員会の一覧（/committees、日立市版）。
 * 委員会の種類・定数・所管は「市議会の運営」（council-guide.ts に写したもの）、
 * 委員は所属委員会別議員名簿（議員名簿の所属委員会）から引く。
 * 委員会の名前から、委員会ごとのページ（/committees/[slug]）へ。委員長報告の一覧（/committees/meetings）へのリンクも置く
 */
export function HitachiCommitteeListPage() {
  return (
    <div>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">{PAGE_TITLE}</h1>
          <p className={SUB_TEXT}>
            {COUNCIL_NAME}
            にどんな委員会があり、何を受け持っているのか、所属の議員は誰なのか、をまとめました。委員会の名前を押すと、これまでの委員や、定例会ごとの審査の結果・委員長報告が見られます。
          </p>
          <TextLink
            href={routes.committeeMeetings() as Route}
            className="w-fit text-sm"
          >
            委員長報告（本会議での委員会の報告）の一覧へ
          </TextLink>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          <CommitteeSection
            title="常任委員会"
            note="分野ごとに、本会議から任された（付託された）議案や請願などを審査します。議長は、先例により常任委員を辞退しています。"
            committees={STANDING_COMMITTEES}
          />
          <CommitteeSection
            title="議会運営委員会"
            note="議会の進め方や、次の定例会の会期・日程などを決める委員会です。"
            committees={[STEERING_COMMITTEE]}
          />
          <CommitteeSection
            title="特別委員会"
            note="特定の事柄を審査・調査するために、議会の議決で置かれる委員会です。"
            committees={SPECIAL_COMMITTEES}
          />
          <CommitteeSection
            title="そのほかの委員会"
            note="所属委員会別議員名簿に載っている委員会です。受け持つ事柄は「市議会の運営」のページに載っていないため、ここでは書いていません。"
            committees={[
              { name: PUBLICITY_COMMITTEE_NAME, seats: null, scope: null },
            ]}
          />

          <p className="text-xs leading-relaxed text-mirai-text-note">
            ※委員の名前は、{ROSTER_LATER_UPDATES}。
            議長は、名簿のとおり常任委員会の欄に名前を出していますが、先例・申し合わせにより常任委員を辞退しているため、委員の人数には数えていません。{" "}
            <TextLink
              href={routes.memberByCommittee() as Route}
              className="ml-1 text-xs"
            >
              所属委員会ごとの議員を見る
            </TextLink>
          </p>

          <section className="flex flex-col gap-3">
            <SectionHeading>このページのもと</SectionHeading>
            <p className={SUB_TEXT}>
              委員会の種類・定数・受け持つ事柄は{OFFICIAL_SITE_NAME}
              の「市議会の運営」
              {OPERATION_PAGE &&
                "updated" in OPERATION_PAGE.source &&
                `（${OPERATION_PAGE.source.updated}）`}
              、委員は公式の名簿をもとにしました。正確な内容は、市のページで確かめてください。
            </p>
            <ul className="flex flex-col gap-1">
              {OPERATION_PAGE && (
                <li>
                  <TextLink
                    external
                    href={OPERATION_PAGE.source.url}
                    className="text-sm"
                  >
                    市議会の運営（{CITY_NAME}）
                  </TextLink>
                </li>
              )}
              {ROSTER_SOURCES.map((source) => (
                <li key={source.url}>
                  <TextLink external href={source.url} className="text-sm">
                    {source.label}（{CITY_NAME}）
                  </TextLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[{ label: "TOP", href: routes.home() }, { label: PAGE_TITLE }]}
        />
      </Container>
    </div>
  );
}
