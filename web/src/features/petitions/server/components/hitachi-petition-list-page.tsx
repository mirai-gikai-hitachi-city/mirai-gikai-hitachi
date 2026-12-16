import { CITY_NAME } from "@mirai-gikai/shared/municipality";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import {
  HITACHI_PETITION_SOURCE_URL,
  HITACHI_PETITIONS,
  type HitachiPetition,
  type PetitionVoteMember,
} from "../../shared/data/hitachi-petitions";
import { groupHitachiPetitions } from "../../shared/utils/hitachi-petitions";

const SUB_TEXT = "text-sm leading-relaxed text-mirai-text-secondary";

/** 結果の印の色（採択は強め、不採択・継続審査は落ち着いた色） */
function resultClass(result: string): string {
  if (result === "採択") return "bg-primary-accent text-white";
  if (result === "趣旨採択")
    return "border border-primary-accent text-primary-accent";
  if (result === "継続審査")
    return "border border-mirai-border text-mirai-text-secondary";
  return "bg-mirai-surface text-mirai-text";
}

function NameList({ members }: { members: readonly PetitionVoteMember[] }) {
  return (
    <span className="text-mirai-text">
      {members.map((m) => m.name).join("、")}
    </span>
  );
}

/** 議会だよりの「議員の賛否」の○●（賛否が載っている件だけ） */
function PetitionVote({
  vote,
}: {
  vote: NonNullable<HitachiPetition["vote"]>;
}) {
  return (
    <details className="group">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 text-xs text-mirai-text-secondary [&::-webkit-details-marker]:hidden">
        <ChevronRight
          aria-hidden
          className="h-3.5 w-3.5 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
        />
        議員ごとの賛否：採択に賛成 {vote.yes.length}人・反対 {vote.no.length}人
      </summary>
      <div className="mt-2 flex flex-col gap-1.5 rounded-md bg-mirai-surface px-3 py-2 text-xs leading-relaxed">
        <p>
          <span className="font-bold text-mirai-text-secondary">
            賛成（{vote.yes.length}人）：
          </span>
          {vote.yes.length > 0 ? <NameList members={vote.yes} /> : "なし"}
        </p>
        <p>
          <span className="font-bold text-mirai-text-secondary">
            反対（{vote.no.length}人）：
          </span>
          {vote.no.length > 0 ? <NameList members={vote.no} /> : "なし"}
        </p>
        {vote.others.length > 0 && (
          <p>
            <span className="font-bold text-mirai-text-secondary">
              そのほか：
            </span>
            {vote.others.map((m) => `${m.name}（${m.mark}）`).join("、")}
          </p>
        )}
        <p className="text-mirai-text-muted">
          議長は採決に加わりません。
          <TextLink external href={vote.issueUrl} className="ml-1 text-xs">
            議会だより第{vote.issue}集
          </TextLink>
          の「議員の賛否」より。
        </p>
      </div>
    </details>
  );
}

function PetitionRow({ petition }: { petition: HitachiPetition }) {
  return (
    <li className="flex flex-col gap-1.5 rounded-lg border border-mirai-border bg-white px-4 py-3">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded border border-mirai-border px-1.5 py-0.5 font-bold text-mirai-text-secondary">
          {petition.kind}
        </span>
        <span
          className={`rounded px-1.5 py-0.5 font-bold ${resultClass(petition.result)}`}
        >
          {petition.result}
        </span>
        <span className="text-mirai-text-muted">
          {petition.receivedOn
            ? `${petition.receivedOn} 受理`
            : petition.number !== null && `受理番号 ${petition.number}`}
        </span>
      </div>
      <p className="text-[15px] font-bold leading-snug text-mirai-text">
        {petition.title}
      </p>
      {petition.documentUrl && (
        <TextLink
          external
          href={petition.documentUrl}
          className="w-fit text-xs"
        >
          {petition.kind}の文書（PDF・{CITY_NAME}）
        </TextLink>
      )}
      {petition.vote && <PetitionVote vote={petition.vote} />}
    </li>
  );
}

/**
 * 請願・陳情の一覧（/petitions、日立市版）。
 * 市の「請願等審議結果」の表を写したもの（hitachi-petitions.ts）を、年ごと・会期ごとに並べる。
 * いちばん新しい年だけ開いておく
 */
export function HitachiPetitionListPage() {
  const years = groupHitachiPetitions(HITACHI_PETITIONS);
  return (
    <div data-wide-column>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="flex flex-col gap-2 py-8">
          <h1 className="text-2xl font-bold text-mirai-text">請願・陳情</h1>
          <p className={SUB_TEXT}>
            市民や団体などから市議会に出された要望と、その審議の結果です。請願は議員の紹介で出すもので、陳情には紹介議員が要りません。
            市の「請願等審議結果」をもとに、平成31年から並べています。
          </p>
          <TextLink
            href={routes.councilPetitions() as Route}
            className="flex text-sm"
          >
            請願・陳情の仕組みは「請願・陳情とは」へ
          </TextLink>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-3">
            {years.map((year, index) => (
              <details
                key={year.label}
                open={index === 0}
                className="group rounded-md border border-mirai-border bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <ChevronRight
                    aria-hidden
                    className="size-4 shrink-0 text-mirai-text-muted transition-transform group-open:rotate-90"
                  />
                  <span className="text-[15px] font-bold text-mirai-text">
                    {year.label}
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-xs text-mirai-text-muted">
                    {year.countLabel}
                  </span>
                </summary>
                <div className="flex flex-col gap-5 border-t border-mirai-border px-3 py-4">
                  {year.sessions.map((session) => (
                    <section
                      key={session.session}
                      className="flex flex-col gap-2"
                    >
                      <h3 className="px-1 text-[15px] font-bold text-mirai-text">
                        {session.label}
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {session.petitions.map((petition) => (
                          <PetitionRow key={petition.id} petition={petition} />
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </details>
            ))}
          </section>

          <section className="flex flex-col gap-3">
            <SectionHeading>このページについて</SectionHeading>
            <ul className={`list-disc pl-5 ${SUB_TEXT}`}>
              <li>
                件名・受理年月日・審議結果は、市の「請願等審議結果」の表のとおりです（令和8年は受理番号だけが載っています）。
              </li>
              <li>提出者の氏名は載せていません。市のページで見られます。</li>
              <li>
                令和3年の審議結果は、市のページに載っていないため、ここにもありません。継続審査になったものの、その後の結果が無いことがあります。
              </li>
              <li>
                議員ごとの賛否は、議会だよりの「議員の賛否」に載っている件だけです。紙面の番号の順と市のページの受理年月日の順、採択・不採択と○●の数が合うことを確かめて結びつけました。
              </li>
            </ul>
            <TextLink
              external
              href={HITACHI_PETITION_SOURCE_URL}
              className="text-sm"
            >
              請願等審議結果（{CITY_NAME}）
            </TextLink>
          </section>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "請願・陳情" },
          ]}
        />
      </Container>
    </div>
  );
}
