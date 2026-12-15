/**
 * 日立市議会の議案データの形
 */
import type { BillDescriptionSource } from "@mirai-gikai/shared/council/bill-source-section";

/** ○賛成 ●反対 欠欠席 除除斥 －議長（採決に加わらない）。議会だよりの「議員の賛否」の記号 */
export type VoteMark = "○" | "●" | "欠" | "除" | "－";

/** 議会だよりの「議員の賛否」の列（氏名は空白を除き、字体は紙面のとおり。会派は表の見出しのとおり） */
export interface VoteMember {
  name: string;
  faction: string;
}

/** 議会だよりの「議員の賛否」に載っている、1つの議案の賛否 */
export interface NewsletterVote {
  /** 表の列の順 */
  members: readonly VoteMember[];
  /** members と同じ順 */
  marks: readonly VoteMark[];
  /** 紙面の注記（議長・欠席・除斥など。そのまま写したもの） */
  notes: readonly string[];
  /** 議会だよりの PDF */
  sourceUrl: string;
  /** 例: 日立市議会だより第208集 3面 */
  sourceLabel: string;
}

/** 日立市の「議案議決結果」の表の「議決結果」の欄の言葉 */
export type HitachiResultLabel =
  | "原案可決"
  | "原案承認"
  | "原案認定"
  | "選任同意"
  | "任命同意"
  | "推薦同意"
  /**
   * 市の表に無い言葉。平成28年第4回定例会 議案第76号（名誉市民選定の同意）は、会議録の
   * 「市長提案のとおり同意することに決しました」のとおり「同意」とした（results-h26-h30.json）
   */
  | "同意"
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
  "同意",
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
  /**
   * 議員ごとの賛否（議会だよりの「議員の賛否」の表の行）。表に載っていない議案は undefined
   * （転記した会期なら、議会だよりで「全員が賛成」とされた議案）
   */
  vote?: NewsletterVote;
  /** 解説の典拠。解説が無い（事実の転記だけの）議案は null */
  source: BillDescriptionSource | null;
  summary: string;
  /** 解説の本文（Markdown）。無ければ空 */
  body: string;
  /** 議案の本文の PDF（件名からリンクしている会期だけ） */
  pdfUrl?: string;
  /** 前の会期で継続審査になった議案（その会期の名前） */
  continuedFrom?: string;
  /**
   * 番号・件名を写した議会だよりの面（市の議決結果のページが無い平成30年までの会期だけ）。
   * 例: { label: "日立市議会だより第187集 2面", url: PDF }
   */
  titleSource?: { label: string; url: string };
}

export interface HitachiSession {
  /** 田川市・笠間市のデータと混ざらないよう、必ず hitachi- で始める */
  slug: `hitachi-${string}`;
  name: string;
  startDate: string;
  endDate: string;
  /** 初日が未確認のときの断り書き（会期のページには出さず、seed のコメント代わりに残す） */
  datesNote?: string;
  /** 議決結果を確かめられる公式サイトのページ（平成30年までの会期は議会だよりの号のページ） */
  sourceUrl: string;
  sourceTitle: string;
  /**
   * 議決結果の出典。省略時は sourceUrl のページ（令和元年からの市の議決結果の表、
   * 平成30年の会期は議会だよりの「提出議案の議決結果一覧」）。
   * minutes: 議会だよりに議案ごとの結果が無い平成26〜29年の会期。結果と議決日は本会議録の採決による
   */
  resultSource?: "minutes";
  /** 議案の本文（分冊の PDF） */
  attachments: readonly { label: string; url: string }[];
  /**
   * 議員ごとの賛否を議会だよりから転記し、表に載っていない議案も「全員が賛成」と確かめられた会期か。
   * false の会期は、全会一致と表示しないよう、表に載っていない議案に「載せていない」の目印を入れる
   */
  votesTranscribed: boolean;
  /** votesTranscribed が false の理由（議案ページの「議員別の賛否」に出す） */
  votesNote?: string;
  /** 賛否が載っている議会だよりの PDF（転記した会期だけ） */
  voteSourceUrl?: string;
  bills: readonly HitachiBill[];
}
