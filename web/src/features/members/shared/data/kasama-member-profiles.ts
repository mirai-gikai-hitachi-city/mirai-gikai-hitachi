/**
 * 笠間市議会の議員名簿（かさま議会ノートから引き継いだデータ）
 *
 * 日立市版（ひたち議会ノート）の画面では使っていない。画面が使うのは hitachi-member-profiles.ts。
 * 笠間市版と比べるときや、同じ形のデータを作るときの見本として残している（2026-12-16 に member-profiles.ts から移した）。
 * 中身は移す前のまま（出典・注意書きも笠間市のもの）。
 *
 * ## 出典（令和8年10月1日現在の公式名簿を 2026-11-08 に転記）
 * - 議会議員名簿: https://www.city.kasama.lg.jp/page/page000011.html
 * - 笠間市議会議員顔写真付き名簿: https://www.city.kasama.lg.jp/page/page003284.html
 */

import type {
  ChangeSource,
  DepartedMember,
  MemberProfile,
  MidTermJoin,
  PresidingOfficerTerm,
} from "./member-profiles";
/** 公式名簿の時点 */
export const KASAMA_ROSTER_AS_OF = "令和8年10月1日";

/** ROSTER_AS_OF より新しい市の名簿に合わせた委員会（表示の断り書き用） */
export const KASAMA_ROSTER_LATER_UPDATES =
  "広報委員会は令和8年10月28日現在、予算決算運営委員会は令和8年9月19日現在の市の委員会名簿によります";

/** 名簿の時点で欠員の議席 */
export const KASAMA_VACANT_SEATS: readonly number[] = [2, 7];

/** 議員定数 */
export const KASAMA_COUNCIL_SEATS = 22;

/** 公式名簿のページ */
export const KASAMA_ROSTER_SOURCES = [
  {
    label: "議会議員名簿",
    url: "https://www.city.kasama.lg.jp/page/page000011.html",
  },
  {
    label: "笠間市議会議員顔写真付き名簿",
    url: "https://www.city.kasama.lg.jp/page/page003284.html",
  },
] as const;

/** 空白なしのフルネーム → 名簿の情報。議席番号の順 */
export const KASAMA_MEMBER_PROFILES: Readonly<Record<string, MemberProfile>> = {
  長沼恵: {
    seat: 1,
    fullName: "長沼 恵",
    reading: "ながぬま めぐみ",
    faction: "かさま未来",
    party: null,
    role: null,
    committees: ["総務企画委員会", "広報委員会", "予算決算委員会"],
    note: "令和8年4月12日投票の補欠選挙で当選",
  },
  酒井正輝: {
    seat: 3,
    fullName: "酒井 正輝",
    reading: "さかい まさき",
    faction: null,
    party: "参政党",
    role: null,
    committees: ["教育福祉委員会（副委員長）", "広報委員会", "予算決算委員会"],
  },
  河原井信之: {
    seat: 4,
    fullName: "河原井 信之",
    reading: "かわらい のぶゆき",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "総務企画委員会（副委員長）",
      "議会運営委員会",
      "予算決算委員会",
    ],
  },
  鈴木宏治: {
    seat: 5,
    fullName: "鈴木 宏治",
    reading: "すずき こうじ",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会（委員長）",
      "広報委員会（委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  川村和夫: {
    seat: 6,
    fullName: "川村 和夫",
    reading: "かわむら かずお",
    faction: null,
    party: "公明党",
    role: null,
    committees: [
      "総務企画委員会（委員長）",
      "議会運営委員会",
      "広報委員会（副委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  安見貴志: {
    seat: 8,
    fullName: "安見 貴志",
    reading: "あみ たかし",
    faction: "かさま未来",
    party: null,
    role: null,
    committees: [
      "建設産業委員会（委員長）",
      "議会運営委員会（副委員長）",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  田村幸子: {
    seat: 9,
    fullName: "田村 幸子",
    reading: "たむら さちこ",
    faction: null,
    party: "公明党",
    role: "副議長",
    committees: [
      "総務企画委員会",
      "予算決算委員会（委員長）",
      "予算決算運営委員会（委員長）",
    ],
  },
  益子康子: {
    seat: 10,
    fullName: "益子 康子",
    reading: "ましこ やすこ",
    faction: "政研会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会",
      "議会運営委員会",
      "広報委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  林田美代子: {
    seat: 11,
    fullName: "林田 美代子",
    reading: "はやしだ みよこ",
    faction: null,
    party: "日本共産党",
    role: null,
    committees: ["教育福祉委員会", "広報委員会", "予算決算委員会"],
  },
  田村泰之: {
    seat: 12,
    fullName: "田村 泰之",
    reading: "たむら やすゆき",
    faction: "市政会",
    party: null,
    role: null,
    committees: [
      "教育福祉委員会",
      "議会運営委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  村上寿之: {
    seat: 13,
    fullName: "村上 寿之",
    reading: "むらかみ ひさし",
    faction: "市政会",
    party: null,
    role: null,
    committees: [
      "建設産業委員会（副委員長）",
      "議会運営委員会（委員長）",
      "予算決算委員会（副委員長）",
      "予算決算運営委員会（副委員長）",
    ],
  },
  石井栄: {
    seat: 14,
    fullName: "石井 栄",
    reading: "いしい さかえ",
    faction: null,
    party: "日本共産党",
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  飯田正憲: {
    seat: 15,
    fullName: "飯田 正憲",
    reading: "いいだ まさのり",
    faction: "市政会",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  西山猛: {
    seat: 16,
    fullName: "西山 猛",
    reading: "にしやま たけし",
    faction: null,
    party: null,
    role: null,
    committees: ["総務企画委員会", "議会運営委員会", "予算決算委員会"],
  },
  石松俊雄: {
    seat: 17,
    fullName: "石松 俊雄",
    reading: "いしまつ としお",
    faction: "市政会",
    party: null,
    role: null,
    committees: ["教育福祉委員会", "予算決算委員会"],
  },
  大貫千尋: {
    seat: 18,
    fullName: "大貫 千尋",
    reading: "おおぬき ちひろ",
    faction: "自民クラブ",
    party: null,
    role: null,
    committees: ["教育福祉委員会", "議会運営委員会", "予算決算委員会"],
  },
  大関久義: {
    seat: 19,
    fullName: "大関 久義",
    reading: "おおぜき ひさよし",
    faction: "自民クラブ",
    party: "自由民主党",
    role: null,
    committees: [
      "総務企画委員会",
      "広報委員会",
      "予算決算委員会",
      "予算決算運営委員会",
    ],
  },
  小薗江一三: {
    seat: 20,
    fullName: "小薗江 一三",
    reading: "おそのえ かずみ",
    faction: "政研会",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  石﨑勝三: {
    seat: 21,
    fullName: "石﨑 勝三",
    reading: "いしざき しょうぞう",
    faction: "自民クラブ",
    party: null,
    role: null,
    committees: ["建設産業委員会", "予算決算委員会"],
  },
  畑岡洋二: {
    seat: 22,
    fullName: "畑岡 洋二",
    reading: "はたおか ようじ",
    faction: "政研会",
    party: null,
    role: "議長",
    committees: [],
  },
};

const R4_1_RINJI: ChangeSource = {
  // 書き方は前の期（member-terms.ts）の出典とそろえる: 「〇〇 会議録（年月日）」
  label: "令和4年第1回臨時会 会議録（令和4年12月27日）",
};
const R6_4_TEIREI_LAST_DAY: ChangeSource = {
  label: "令和6年第4回定例会 会議録（令和6年12月13日）",
};

/** 今期の議長・副議長。就任の順 */
export const KASAMA_CURRENT_TERM_PRESIDING_OFFICERS: readonly PresidingOfficerTerm[] =
  [
    {
      memberKey: "大関久義",
      role: "議長",
      from: "令和4年12月27日",
      to: "令和6年12月13日",
      sources: [R4_1_RINJI, R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "内桶克之",
      role: "副議長",
      from: "令和4年12月27日",
      to: "令和6年12月13日",
      sources: [R4_1_RINJI, R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "畑岡洋二",
      role: "議長",
      from: "令和6年12月13日",
      to: null,
      sources: [R6_4_TEIREI_LAST_DAY],
    },
    {
      memberKey: "田村幸子",
      role: "副議長",
      from: "令和6年12月13日",
      to: null,
      sources: [R6_4_TEIREI_LAST_DAY],
    },
  ];

export const KASAMA_MID_TERM_JOINS: readonly MidTermJoin[] = [
  {
    memberKey: "長沼恵",
    byElectionDay: "令和8年4月12日",
    how: "内桶克之議員の辞職に伴う補欠選挙（令和8年4月12日投票、定数1・候補者4人）で当選。令和8年6月2日に議席1番に指定された。",
    sources: [
      {
        label: "笠間市議会議員補欠選挙の結果（選挙ドットコム）",
        url: "https://go2senkyo.com/local/senkyo/29188",
      },
      { label: "令和8年第2回定例会 会議録（6月2日、議席の指定）" },
    ],
  },
];

const PREF_ELECTION_2026: ChangeSource = {
  label: "茨城県議会議員一般選挙 候補者情報（茨城県選挙管理委員会）",
  url: "https://www.pref.ibaraki.jp/somu/shichoson/senkyo/senkan/r8kengisen/kohosya_jyoho.html",
};

/** 退任した順 */
export const KASAMA_DEPARTED_MEMBERS: readonly DepartedMember[] = [
  {
    fullName: "内桶 克之",
    reading: "うちおけ かつゆき",
    seat: 8,
    faction: "かさま未来",
    party: null,
    // 副議長の期間は CURRENT_TERM_PRESIDING_OFFICERS と同じ（テストで確かめる）
    roles: [
      "副議長（令和4年12月27日〜令和6年12月13日）",
      "決算特別委員長（令和7年）",
    ],
    leftOn: "令和8年1月31日",
    how: "辞職。閉会中のため議長が許可した。",
    afterward:
      "令和8年4月12日の笠間市長選挙に立候補。後任は補欠選挙で当選した長沼恵議員。",
    sources: [
      { label: "令和8年第1回定例会 会議録（2月25日、諸般の報告）" },
      {
        label: "笠間市長選挙の記事（選挙ドットコム）",
        url: "https://go2senkyo.com/articles/2026/04/10/132831.html/amp",
      },
    ],
  },
  {
    fullName: "長谷川 愛子",
    reading: "はせがわ あいこ",
    seat: 2,
    faction: "政研会",
    party: null,
    roles: ["建設産業委員長（令和7年1月〜）"],
    leftOn: "令和8年9月18日",
    how: "「一身上の都合」による辞職。本会議（令和8年第3回定例会の最終日）で許可された。",
    afterward:
      "令和8年12月13日の茨城県議会議員選挙（笠間市選挙区）に立候補。後任は無く、議席2番は欠員。",
    sources: [
      { label: "令和8年第3回定例会 会議録（9月18日）" },
      PREF_ELECTION_2026,
    ],
  },
  {
    fullName: "坂本 奈央子",
    reading: "さかもと なおこ",
    seat: 7,
    faction: "かさま未来",
    party: null,
    roles: [
      "教育福祉委員長（令和5年〜令和6年）",
      "予算特別委員長（令和7年）",
      "広報委員長",
    ],
    leftOn: "令和8年9月18日〜10月1日の間（日付は公表資料で未確認）",
    how: "辞職。9月18日の本会議には出席しており、10月1日現在の市の名簿で議席7番が欠員になっている。",
    afterward:
      "令和8年12月13日の茨城県議会議員選挙（笠間市選挙区）に立候補。後任は無く、議席7番は欠員。",
    sources: [
      { label: "令和8年第3回定例会 会議録（9月18日、出席議員）" },
      {
        label: "笠間市議会 議会議員名簿（令和8年10月1日現在）",
        url: "https://www.city.kasama.lg.jp/page/page000011.html",
      },
      PREF_ELECTION_2026,
    ],
  },
];
