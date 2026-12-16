import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Route } from "next";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import {
  countQuestionItems,
  formatQuestionPeriod,
  type QuestionSessionGroup,
} from "../../shared/utils/group-questions";
import type { QuestionLinkContext } from "../loaders/get-general-questions";
import { QuestionDaySections } from "./question-day-sections";
import {
  QuestionIntro,
  QuestionSourceNote,
  RepresentativeQuestionIntro,
} from "./question-intro";

/** 一般質問のページか、会派代表質問のページか */
export type QuestionKind = "general" | "representative";

const KIND_LABEL: Record<QuestionKind, string> = {
  general: "一般質問",
  representative: "会派代表質問",
};

const sessionHref = (kind: QuestionKind, sessionKey: string) =>
  (kind === "representative"
    ? routes.representativeQuestionSession(sessionKey)
    : routes.questionSession(sessionKey)) as Route;

interface GeneralQuestionSessionPageProps {
  kind?: QuestionKind;
  group: QuestionSessionGroup;
  /** ひとつ前（古い）会期 */
  older: QuestionSessionGroup | null;
  /** ひとつ後（新しい）会期 */
  newer: QuestionSessionGroup | null;
  context: QuestionLinkContext;
  /** 同じ定例会のもう一方（一般質問なら会派代表質問）の人数。0なら案内を出さない */
  otherKindCount?: number;
}

/**
 * 定例会1回分の一般質問ページ（/questions/[sessionKey]）と、
 * 会派代表質問のページ（/representative-questions/[sessionKey]）
 */
export function GeneralQuestionSessionPage({
  kind = "general",
  group,
  older,
  newer,
  context,
  otherKindCount = 0,
}: GeneralQuestionSessionPageProps) {
  const sessionId = context.sessionIdByKey.get(group.sessionKey);
  const label = KIND_LABEL[kind];
  const otherKind: QuestionKind =
    kind === "general" ? "representative" : "general";

  return (
    <div data-wide-column>
      <div className="bg-mirai-surface-key md:rounded-lg">
        <Container className="py-8">
          <p className="text-xs font-bold text-primary-accent">{label}</p>
          <h1 className="mt-1 text-2xl font-bold leading-[1.4] text-mirai-text">
            {group.sessionName}の{label}
          </h1>
          <p className="mt-2 text-sm font-medium text-mirai-text-muted">
            {formatQuestionPeriod(group)}・{group.records.length}人・
            {countQuestionItems(group.records)}項目
          </p>
          <div className="mt-3">
            {kind === "general" ? (
              <QuestionIntro />
            ) : (
              <RepresentativeQuestionIntro />
            )}
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            {otherKindCount > 0 && (
              <TextLink href={sessionHref(otherKind, group.sessionKey)}>
                この定例会の{KIND_LABEL[otherKind]}（{otherKindCount}人）
              </TextLink>
            )}
            {sessionId && (
              <TextLink href={routes.sessionSummary(sessionId) as Route}>
                この会期の議案と議決結果のまとめ
              </TextLink>
            )}
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="flex flex-col gap-10">
          <QuestionDaySections
            days={group.days}
            context={context}
            headingLevel="h2"
          />

          <nav
            aria-label="前後の定例会"
            className="flex flex-col gap-2 sm:flex-row sm:justify-between"
          >
            {older ? (
              <TextLink
                href={sessionHref(kind, older.sessionKey)}
                className="text-sm"
              >
                <ChevronLeft aria-hidden className="size-4" />
                {older.sessionName}
              </TextLink>
            ) : (
              <span />
            )}
            {newer && (
              <TextLink
                href={sessionHref(kind, newer.sessionKey)}
                className="text-sm sm:ml-auto"
              >
                {newer.sessionName}
                <ChevronRight aria-hidden className="size-4" />
              </TextLink>
            )}
          </nav>

          <QuestionSourceNote />
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "TOP", href: routes.home() },
            {
              label,
              href:
                kind === "representative"
                  ? routes.representativeQuestions()
                  : routes.questions(),
            },
            { label: group.sessionName },
          ]}
        />
      </Container>
    </div>
  );
}
