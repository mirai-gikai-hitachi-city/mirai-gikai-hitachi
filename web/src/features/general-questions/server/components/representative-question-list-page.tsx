import { CalendarDays } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { routes } from "@/lib/routes";
import {
  formatQuestionPeriod,
  type QuestionSessionGroup,
} from "../../shared/utils/group-questions";
import {
  QuestionSourceNote,
  RepresentativeQuestionIntro,
} from "./question-intro";

interface RepresentativeQuestionListPageProps {
  groups: readonly QuestionSessionGroup[];
}

/**
 * 会派代表質問の一覧ページ（/representative-questions）。
 * 年に1回（3月、改選の年は6月）なので、定例会ごとに質問者と会派を並べ、会期ページへ送る
 */
export function RepresentativeQuestionListPage({
  groups,
}: RepresentativeQuestionListPageProps) {
  return (
    <div data-wide-column>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="py-8">
          <h1 className="text-2xl font-bold text-mirai-text">会派代表質問</h1>
          <div className="mt-2">
            <RepresentativeQuestionIntro />
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-12">
          {groups.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">
              会派代表質問の記録はまだありません
            </p>
          ) : (
            <section className="flex flex-col gap-3">
              <h2 className="text-base font-bold text-mirai-text">
                定例会ごとの会派代表質問
              </h2>
              <div className="flex flex-col gap-2">
                {groups.map((group) => (
                  <SessionRow key={group.sessionKey} group={group} />
                ))}
              </div>
            </section>
          )}
          <QuestionSourceNote />
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            { label: "会派代表質問" },
          ]}
        />
      </Container>
    </div>
  );
}

function SessionRow({ group }: { group: QuestionSessionGroup }) {
  return (
    <Link
      href={routes.representativeQuestionSession(group.sessionKey) as Route}
      className="flex flex-col gap-1.5 rounded-lg border border-mirai-border bg-white px-4 py-3 transition-colors hover:bg-muted/50"
    >
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-[15px] font-bold text-mirai-text">
          {group.sessionName}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-mirai-text-muted">
          <CalendarDays aria-hidden className="size-3.5" />
          {formatQuestionPeriod(group)}・{group.records.length}人
        </span>
      </span>
      <span className="text-xs leading-relaxed text-mirai-text-secondary">
        {group.records
          .map((record) =>
            record.faction
              ? `${record.memberName}（${record.faction}）`
              : record.memberName
          )
          .join("、")}
      </span>
    </Link>
  );
}
