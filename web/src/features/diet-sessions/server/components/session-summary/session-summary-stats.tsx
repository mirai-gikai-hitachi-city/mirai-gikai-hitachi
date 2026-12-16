import { SectionHeading } from "@/components/ui/section-heading";
import type { SessionResultsSummary } from "../../../shared/utils/session-summary";

interface StatCardProps {
  label: string;
  value: number | string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-mirai-border bg-white px-4 py-5 text-center">
      <span className="text-3xl font-bold text-mirai-text">{value}</span>
      <span className="text-xs font-medium text-mirai-text-muted">{label}</span>
    </div>
  );
}

interface SessionSummaryStatsProps {
  summary: SessionResultsSummary;
  /** 見出し（任期ごとのまとめでは「数字でみるこの任期」） */
  heading?: string;
  /**
   * 議員ごとの賛否が公表されていない時期の会期なら、その断り書き。
   * 渡すと「賛否が分かれた案件」は数の代わりに「—」を出し、下に断り書きを添える（0件と読まれないように）
   */
  splitVotesUnavailableNote?: string;
}

/**
 * 「数字でみるこの会期」セクション。提出件数・結果内訳・賛否が分かれた
 * 案件数をカード型の統計表示で見せる
 */
export function SessionSummaryStats({
  summary,
  heading = "数字で見るこの会期",
  splitVotesUnavailableNote,
}: SessionSummaryStatsProps) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>{heading}</SectionHeading>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="提出議案" value={summary.total} />
        <StatCard label="可決・同意・承認・認定など" value={summary.passed} />
        <StatCard label="否決・不認定・不採択" value={summary.rejected} />
        <StatCard
          label="賛否が分かれた案件"
          value={splitVotesUnavailableNote ? "—" : summary.splitCount}
        />
      </div>
      {splitVotesUnavailableNote && (
        <p className="text-xs leading-relaxed text-mirai-text-muted">
          ※ {splitVotesUnavailableNote}
        </p>
      )}
      {summary.other > 0 && (
        <p className="text-xs text-mirai-text-muted">
          ※ 審議中・継続審議など、上記以外の議案が{summary.other}件あります
        </p>
      )}
    </section>
  );
}
