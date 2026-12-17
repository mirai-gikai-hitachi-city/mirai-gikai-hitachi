import {
  SPECIAL_COMMITTEES,
  STANDING_COMMITTEES,
  STEERING_COMMITTEE,
} from "@/features/council-guide/shared/data/council-guide";

/**
 * 日立市議会の委員会（委員会ごとのページ /committees/[slug] の一覧）。
 * - 今ある委員会の名前・定数・受け持つ事柄は「市議会の運営」（council-guide.ts に写したもの）のまま
 * - 今は無い特別委員会は、本会議の会議録の委員長報告・審査報告書に名前が出てくるもの（past: true）
 * slug は URL に使う（ローマ字）。一度公開したら変えない
 */
export type HitachiCommitteeKind =
  | "standing"
  | "steering"
  | "special"
  | "other";

export interface HitachiCommittee {
  slug: string;
  name: string;
  kind: HitachiCommitteeKind;
  /** 定数（「市議会の運営」の表）。わからなければ null */
  seats: number | null;
  /** 受け持つ事柄（「市議会の運営」の表のまま）。わからなければ null */
  scope: string | readonly string[] | null;
  /** 今の名簿に無い委員会（今の委員を出さない） */
  past: boolean;
  /** 種類の札に添える言葉（例「今は置かれていません」）。無ければ null */
  statusLabel: string | null;
}

export const HITACHI_COMMITTEE_KIND_LABELS: Record<
  HitachiCommitteeKind,
  string
> = {
  standing: "常任委員会",
  steering: "議会運営委員会",
  special: "特別委員会",
  other: "そのほかの委員会",
};

/** 今ある委員会の slug（「市議会の運営」の委員会名 → slug） */
const CURRENT_SLUGS: Record<string, string> = {
  総務産業委員会: "somu-sangyo",
  教育福祉委員会: "kyoiku-fukushi",
  環境建設委員会: "kankyo-kensetsu",
  議会運営委員会: "gikai-unei",
  幹線道路整備促進特別委員会: "kansen-doro",
  ジャイアントパンダ誘致推進特別委員会: "giant-panda",
  新産業廃棄物最終処分場整備調査特別委員会: "shin-sanpai",
  共創プロジェクト推進特別委員会: "kyoso-project",
  日立市基本計画特別委員会: "kihon-keikaku",
  広報広聴委員会: "koho-kocho",
};

/**
 * 今は置かれていない特別委員会（会議録に出てくるもの）。
 * 名前は会議録の「○○特別委員長」から引いた委員会名のまま
 */
export const HITACHI_PAST_COMMITTEES: readonly {
  slug: string;
  name: string;
  statusLabel: string;
}[] = [
  {
    // 平成26年〜令和8年の第3回定例会などに委員長報告がある（毎回の決算の審査で置かれる）
    slug: "kessan-shinsa",
    name: "決算審査特別委員会",
    statusLabel: "決算の審査のたびに置かれます",
  },
  {
    slug: "shin-chosha",
    name: "新庁舎建設特別委員会",
    statusLabel: "今は置かれていません",
  },
  {
    slug: "sogo-keikaku",
    name: "日立市総合計画特別委員会",
    statusLabel: "今は置かれていません",
  },
  {
    slug: "giin-teisu",
    name: "議員定数等検討特別委員会",
    statusLabel: "今は置かれていません",
  },
];

function slugOf(name: string): string {
  const slug = CURRENT_SLUGS[name];
  if (!slug) throw new Error(`委員会の slug がありません: ${name}`);
  return slug;
}

export const HITACHI_COMMITTEES: readonly HitachiCommittee[] = [
  ...STANDING_COMMITTEES.map((c) => ({
    slug: slugOf(c.name),
    name: c.name,
    kind: "standing" as const,
    seats: c.seats,
    scope: c.scope,
    past: false,
    statusLabel: null,
  })),
  {
    slug: slugOf(STEERING_COMMITTEE.name),
    name: STEERING_COMMITTEE.name,
    kind: "steering" as const,
    seats: STEERING_COMMITTEE.seats,
    scope: STEERING_COMMITTEE.scope,
    past: false,
    statusLabel: null,
  },
  ...SPECIAL_COMMITTEES.map((c) => ({
    slug: slugOf(c.name),
    name: c.name,
    kind: "special" as const,
    seats: c.seats,
    scope: c.scope,
    past: false,
    statusLabel: null,
  })),
  {
    slug: slugOf("広報広聴委員会"),
    name: "広報広聴委員会",
    kind: "other" as const,
    seats: null,
    scope: null,
    past: false,
    statusLabel: null,
  },
  ...HITACHI_PAST_COMMITTEES.map((c) => ({
    slug: c.slug,
    name: c.name,
    kind: "special" as const,
    seats: null,
    scope: null,
    past: true,
    statusLabel: c.statusLabel,
  })),
];

export function getHitachiCommittee(slug: string): HitachiCommittee | null {
  return HITACHI_COMMITTEES.find((c) => c.slug === slug) ?? null;
}

export function getHitachiCommitteeByName(
  name: string
): HitachiCommittee | null {
  return HITACHI_COMMITTEES.find((c) => c.name === name) ?? null;
}
