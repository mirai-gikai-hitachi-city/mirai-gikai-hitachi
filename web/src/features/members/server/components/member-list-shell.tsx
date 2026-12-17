import {
  COUNCIL_NAME,
  OFFICIAL_SITE_NAME,
} from "@mirai-gikai/shared/municipality";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TextLink } from "@/components/ui/text-link";
import { COUNCIL_TERMS } from "@/features/general-questions/shared/utils/council-terms";
import { SourceBadge } from "@/features/sources/shared/components/source-badge";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  AFFILIATION_LABEL,
  AFFILIATION_NOTE,
  COUNCIL_SEATS,
  MEMBER_PROFILES,
  ROSTER_AS_OF,
  ROSTER_LATER_UPDATES,
  ROSTER_SOURCES,
  VACANT_SEATS,
} from "../../shared/data/member-profiles";
import { getPastTerm } from "../../shared/data/member-terms";
import {
  availableViews,
  type MemberListView,
  memberListHref,
} from "../../shared/utils/member-list-href";
import { CURRENT_TERM_ID, TERM_ROSTERS } from "../../shared/utils/term-rosters";

export type { MemberListView };

const VIEWS: { view: MemberListView; label: string; verb: string }[] = [
  { view: "seat", label: "議席番号順", verb: "並べています" },
  {
    view: "faction",
    label: `${AFFILIATION_LABEL}ごと`,
    verb: "まとめています",
  },
  { view: "committee", label: "所属委員会ごと", verb: "まとめています" },
];

/**
 * 「過去に在籍した議員」の中で選べる、前の任期（名簿のある任期だけ。日立市版は平成23年5月からの3つの任期）。
 * 今の任期は「現職の議員」で見る
 */
export const SELECTABLE_PAST_TERMS = COUNCIL_TERMS.filter(
  (term) =>
    term.id !== CURRENT_TERM_ID &&
    TERM_ROSTERS.some((roster) => roster.id === term.id)
);

/** 議員一覧のいちばん上の切り替え（現職の議員／過去に在籍した議員） */
export function MemberListTabs({ active }: { active: "current" | "past" }) {
  const tabs = [
    { key: "current", label: "現職の議員", href: routes.memberArchive() },
    { key: "past", label: "過去に在籍した議員", href: routes.memberPast() },
  ] as const;
  return (
    <nav aria-label="現職・過去の議員" className="mb-5">
      <ul className="flex border-b border-mirai-border">
        {tabs.map((tab) => {
          const current = tab.key === active;
          return (
            <li key={tab.key}>
              <Link
                href={tab.href as Route}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "-mb-px inline-flex border-b-2 px-4 py-2 text-sm font-bold transition-colors",
                  current
                    ? "border-primary-accent text-mirai-text"
                    : "border-transparent text-mirai-text-muted hover:text-mirai-text"
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** 前の任期を選ぶ欄（過去に在籍した議員のページと、前の任期の名簿のページ） */
export function PastTermChips({ termId }: { termId: string | null }) {
  return (
    <nav aria-label="任期" className="mb-3">
      <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
        任期ごとの名簿
      </p>
      <ul className="flex flex-wrap gap-2">
        {SELECTABLE_PAST_TERMS.map((term) => {
          const current = term.id === termId;
          return (
            <li key={term.id}>
              <Link
                href={memberListHref("seat", term.id) as Route}
                aria-current={current ? "page" : undefined}
                className={cn(CHIP_CLASS, current ? CHIP_CURRENT : CHIP_OTHER)}
              >
                {term.shortLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** 欠員の人数（定数 − 現職） */
const VACANCY_COUNT = COUNCIL_SEATS - Object.keys(MEMBER_PROFILES).length;

const CHIP_CLASS =
  "inline-flex rounded-full border px-3 py-1.5 text-xs font-medium transition-colors";
const CHIP_CURRENT = "border-primary-accent bg-primary-accent text-white";
const CHIP_OTHER =
  "border-mirai-border bg-white text-mirai-text hover:bg-muted/50";

interface MemberListShellProps {
  view: MemberListView;
  /** パンくずの最後に出す名前（見出しはどの見せ方でも「議員一覧」） */
  title: string;
  /** 冒頭の文の出だし（任期と並べ方）に続ける文。無ければ出だしだけ */
  lead?: string;
  /** 任期の id（既定は今の任期） */
  termId?: string;
  children: ReactNode;
}

/** 議員一覧の3つの見せ方に共通する枠（見出し・任期と見せ方の切り替え・注記・パンくず） */
export function MemberListShell({
  view,
  title,
  lead,
  termId = CURRENT_TERM_ID,
  children,
}: MemberListShellProps) {
  const isCurrent = termId === CURRENT_TERM_ID;
  const isTop = view === "seat" && isCurrent;
  const views = availableViews(termId);
  const pastTerm = isCurrent ? null : getPastTerm(termId);
  const termLabel =
    COUNCIL_TERMS.find((term) => term.id === termId)?.shortLabel ?? "";
  const viewItem = VIEWS.find((item) => item.view === view) ?? VIEWS[0];
  // 任期を切り替えるときは、その任期で出せる見せ方なら同じ見せ方のまま移る
  const hrefForTerm = (id: string) =>
    memberListHref(availableViews(id).includes(view) ? view : "seat", id);

  return (
    <div className="bg-mirai-surface-muted" data-wide-column>
      <Container className="py-8">
        <div className="pb-4">
          <h1 className="text-[22px] font-bold text-black leading-[1.48]">
            議員一覧
          </h1>
        </div>

        <MemberListTabs active={isCurrent ? "current" : "past"} />

        {/* 前の任期の名簿では、ほかの前の任期へ切り替えられるようにする（見せ方はそのまま） */}
        {!isCurrent && (
          <nav aria-label="任期" className="mb-3">
            <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
              任期を選ぶ
            </p>
            <ul className="flex flex-wrap gap-2">
              {SELECTABLE_PAST_TERMS.map((term) => {
                const current = term.id === termId;
                return (
                  <li key={term.id}>
                    <Link
                      href={hrefForTerm(term.id) as Route}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        CHIP_CLASS,
                        current ? CHIP_CURRENT : CHIP_OTHER
                      )}
                    >
                      {term.shortLabel}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <nav aria-label="議員一覧の見せ方" className="mb-4">
          <p className="mb-1.5 text-xs font-bold text-mirai-text-muted">
            並べ方
          </p>
          <ul className="flex flex-wrap gap-2">
            {VIEWS.filter((item) => views.includes(item.view)).map((item) => {
              const current = item.view === view;
              return (
                <li key={item.view}>
                  <Link
                    href={memberListHref(item.view, termId) as Route}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      CHIP_CLASS,
                      current ? CHIP_CURRENT : CHIP_OTHER
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {!views.includes("faction") && (
            <p className="mt-1.5 text-xs text-mirai-text-muted">
              この任期は会派を書いた資料がそろっていないため、党派・会派ごとの並べ方はありません。
            </p>
          )}
        </nav>

        {/* 冒頭の文は、任期と並べ方を選ぶ欄の下に置く。出だしは選んでいるタブの文字に合わせる */}
        <p className="mb-6 text-xs text-mirai-text-secondary">
          {COUNCIL_NAME}の<strong>「{termLabel}」</strong>の議員を、
          <strong>「{viewItem.label}」</strong>に{viewItem.verb}。{lead}
        </p>

        {children}

        <div className="mt-10 flex flex-col gap-1 rounded-md bg-white px-4 py-4 text-xs leading-[1.8] text-mirai-text-note">
          <SourceBadge
            kind="official"
            detail="議員名簿・議会だより・会議録"
            className="mb-1"
          />
          {isCurrent ? (
            <>
              <p>
                ※今の任期の議員を載せています（{ROSTER_AS_OF}
                現在の公式名簿より）。
                {SELECTABLE_PAST_TERMS.length > 0
                  ? "前の任期の議員は、上の「過去に在籍した議員」から見られます。"
                  : "前の任期の議員は、まだ載せていません。"}
                {VACANT_SEATS.length > 0
                  ? `議席${VACANT_SEATS.join("番・")}番は欠員です。`
                  : VACANCY_COUNT > 0
                    ? `定数${COUNCIL_SEATS}のうち欠員は${VACANCY_COUNT}人です。`
                    : ""}
              </p>
              <p>
                ※氏名・ふりがな・{AFFILIATION_LABEL}
                ・役職・所属委員会は公式名簿のとおりです。{ROSTER_LATER_UPDATES}
                。
              </p>
              <p>※{AFFILIATION_NOTE}</p>
            </>
          ) : (
            <>
              <p>
                ※前の任期の議員は、会議録（仮議席の指定、議長・副議長の選挙、議席の変更、委員の選任、辞職の報告、一般質問の冒頭の名乗りなど）と議会だより（「議員の賛否」の表の会派の見出し）から起こしています。資料に無い項目は「記録なし」としています。ふりがなは、この任期の公式資料に載っていないため出していません。
              </p>
              {pastTerm && (
                <>
                  <p>※出典：{pastTerm.sources.join("、")}</p>
                  {pastTerm.sourceLinks && pastTerm.sourceLinks.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {pastTerm.sourceLinks.map((source) => (
                        <a
                          key={source.url}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                        >
                          {source.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
          <p>
            ※賛否が分かれた議案での賛否は、議員ごとのページで確認できます（議会だよりから順に載せています）。一般質問・会派代表質問も、議員ごとのページで確認できます。
          </p>
          {isCurrent && (
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {ROSTER_SOURCES.map((source) => (
                <a
                  key={source.url}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-accent underline underline-offset-[3px] hover:opacity-70"
                >
                  {source.label}（{OFFICIAL_SITE_NAME}）
                </a>
              ))}
            </div>
          )}
          <TextLink href={routes.sources()} className="mt-1 text-xs">
            出典の種類と読み方について
          </TextLink>
        </div>
      </Container>

      <Container className="py-8">
        <Breadcrumb
          items={
            isTop
              ? [{ label: "TOP", href: routes.home() }, { label: "議員一覧" }]
              : isCurrent
                ? [
                    { label: "TOP", href: routes.home() },
                    { label: "議員一覧", href: routes.memberArchive() },
                    { label: title },
                  ]
                : [
                    { label: "TOP", href: routes.home() },
                    { label: "議員一覧", href: routes.memberArchive() },
                    { label: "過去に在籍した議員", href: routes.memberPast() },
                    { label: title },
                  ]
          }
        />
      </Container>
    </div>
  );
}
