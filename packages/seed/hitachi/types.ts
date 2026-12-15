/**
 * 日立市議会の議案データの形
 */
import type { BillDescriptionSource } from "@mirai-gikai/shared/council/bill-source-section";

/** ○賛成 ●反対 欠欠席 －議長（採決に加わらない） */
export type VoteMark = "○" | "●" | "欠" | "－";

/** 日立市の「議案議決結果」の表の「議決結果」の欄の言葉 */
export type HitachiResultLabel =
  | "原案可決"
  | "原案承認"
  | "原案認定"
  | "選任同意"
  | "任命同意"
  | "推薦同意"
  | "原案否決"
  /** その会期では決まらず、次の会期に持ち越し（決算の認定など）。次の会期の表に結果が載る */
  | "継続審査";

export const HITACHI_RESULT_LABELS: ReadonlySet<string> = new Set<HitachiResultLabel>([
  "原案可決",
  "原案承認",
  "原案認定",
  "選任同意",
  "任命同意",
  "推薦同意",
  "原案否決",
  "継続審査",
]);

/** 成立しなかった結果。bills.status を rejected にする */
export const REJECTED_RESULT_LABELS: ReadonlySet<HitachiResultLabel> = new Set([
  "原案否決",
]);

/** まだ結論が出ていない結果。bills.status を introduced にする */
export const PENDING_RESULT_LABELS: ReadonlySet<HitachiResultLabel> = new Set([
  "継続審査",
]);

export interface HitachiBill {
  billNumberLabel: string;
  title: string;
  resultLabel: HitachiResultLabel;
  /** 議決日（YYYY-MM-DD）。継続審査はその会期の表の日付 */
  decidedOn: string;
  /** 議員ごとの賛否（議会だよりの「議員の賛否」）。まだ転記していない会期は undefined */
  vote?: { marks: readonly VoteMark[] };
  /** 解説の典拠。解説が無い（事実の転記だけの）議案は null */
  source: BillDescriptionSource | null;
  summary: string;
  /** 解説の本文（Markdown）。無ければ空 */
  body: string;
  /** 議案の本文の PDF（件名からリンクしている会期だけ） */
  pdfUrl?: string;
  /** 前の会期で継続審査になった議案（その会期の名前） */
  continuedFrom?: string;
}

export interface HitachiSession {
  /** 田川市・笠間市のデータと混ざらないよう、必ず hitachi- で始める */
  slug: `hitachi-${string}`;
  name: string;
  startDate: string;
  endDate: string;
  /** 初日が未確認のときの断り書き（会期のページには出さず、seed のコメント代わりに残す） */
  datesNote?: string;
  /** 議決結果を確かめられる公式サイトのページ */
  sourceUrl: string;
  sourceTitle: string;
  /** 議案の本文（分冊の PDF） */
  attachments: readonly { label: string; url: string }[];
  /**
   * 議員ごとの賛否を議会だよりから転記した会期か。false の会期は、全会一致と表示しないよう
   * 全議案に「まだ載せていない」の目印を入れる
   */
  votesTranscribed: boolean;
  /** 賛否一覧が載っている議会だよりの PDF（転記した会期だけ） */
  voteSourceUrl?: string;
  /** その会期の議員名簿（賛否一覧の列の順）。転記した会期だけ */
  members: readonly string[];
  bills: readonly HitachiBill[];
}
