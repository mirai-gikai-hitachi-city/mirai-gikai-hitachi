import { COUNCIL_NAME } from "@mirai-gikai/shared/municipality";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";
import { listPastMemberGroups } from "../../shared/utils/past-members";
import { MemberListTabs, PastTermChips } from "./member-list-shell";

/**
 * 過去に在籍した議員の一覧（/members/past）。
 * 今は議員でない人（前の任期までの議員と、今の任期の途中で退任した人）を、
 * 最後に在籍した任期ごとにまとめる。名簿は前の任期の名簿（hitachi-member-terms.ts）と今の名簿の退任者から
 */
export function PastMemberListPage() {
  const groups = listPastMemberGroups();
  const total = groups.reduce((n, g) => n + g.members.length, 0);
  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="pb-4">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            議員一覧
          </h1>
        </div>

        <MemberListTabs active="past" />
        <PastTermChips termId={null} />

        <p className="mb-6 text-xs leading-relaxed text-mirai-text-secondary">
          {COUNCIL_NAME}
          に在籍し、今は議員でない人を、最後に在籍した任期ごとにまとめています（
          {total}
          人）。任期の途中で就任・退任した人も入っています。名前を押すと、在籍した任期や一般質問、議案への賛否が見られます。上の「任期ごとの名簿」からは、その任期の議員全員（今も議員の人を含む）を見られます。
        </p>

        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <section key={group.termId} className="flex flex-col gap-3">
              <h2 className="flex flex-wrap items-baseline gap-x-2 text-[17px] font-bold text-mirai-text">
                {group.heading}
                <span className="text-xs font-normal text-mirai-text-muted">
                  {group.members.length}人
                </span>
              </h2>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {group.members.map((member) => (
                  <li key={member.key}>
                    <Link
                      href={routes.memberDetail(member.key) as Route}
                      className="flex items-center gap-2 rounded-md border border-mirai-border bg-white px-4 py-3 transition-colors hover:bg-muted/50"
                    >
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-[15px] font-bold text-mirai-text">
                          {member.fullName}
                        </span>
                        <span className="text-xs leading-relaxed text-mirai-text-secondary">
                          在籍した任期：{member.termLabels.join("、")}
                        </span>
                        {member.note && (
                          <span className="text-xs leading-relaxed text-mirai-text-muted">
                            {member.note}
                          </span>
                        )}
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-mirai-text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-1 rounded-md bg-white px-4 py-4 text-xs leading-[1.8] text-mirai-text-note">
          <SourceBadge
            kind="official"
            detail="議員名簿・議会だより・会議録"
            className="mb-1"
          />
          <p>
            ※このサイトに名簿がある任期（平成23年5月から）の議員だけを載せています。それより前の任期だけに在籍した人は入っていません。
          </p>
          <p>
            ※前の任期の議員は、会議録（仮議席の指定、議長・副議長の選挙、議席の変更、委員の選任、辞職の報告など）と議会だよりから起こしています。
          </p>
          <TextLink href={routes.sources()} className="mt-1 text-xs">
            出典の種類と読み方について
          </TextLink>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "議員一覧", href: routes.memberArchive() },
            { label: "過去に在籍した議員" },
          ]}
        />
      </Container>
    </div>
  );
}
