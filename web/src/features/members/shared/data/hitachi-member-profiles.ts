/**
 * 日立市議会 現職議員の名簿（氏名・ふりがな・所属会派・期別・役職・所属委員会・議席番号）
 *
 * 画面は member-profiles.ts を通してこのファイルを使う（笠間市のデータは kasama-member-profiles.ts に残してある）。
 * キーは賛否データ（bills.member_votes）の氏名と同じ、空白なしのフルネーム。
 * 字体は公式の記載どおり（堯・毅など）。
 *
 * ## 出典（2026-12-16 に転記）
 * - 議員名簿（日立市公式ウェブサイト、更新日 令和8年12月3日）
 *   https://www.city.hitachi.lg.jp/gikai/shigikai/1003703.html
 *   「議員23名（条例定数24名）〔令和8年10月31日現在 50音順〕」「議員任期：令和5年5月1日～令和9年4月30日」。
 *   氏名・ふりがな・所属委員会・所属会派・期別・議長・副議長（令和7年5月16日選挙）を写した。
 * - 所属委員会別議員名簿（PDF、令和8年12月3日現在）
 *   https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/703/shozoku_iinkai_8_12_3.pdf
 *   議員名簿の所属委員会と食い違いが無いことを確かめた。
 * - 会派及び所属議員名簿（PDF、令和8年10月30日現在。議員名簿のページでの名前は「会派等別議員名簿」）
 *   https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/703/20261030_0001.pdf
 *   日立市政クラブ8人・民主クラブ7人・公明党4人・無会派4人（各1人）。議員名簿の所属会派と一致する。
 * - 議席番号: 公式名簿には無い。日立市議会会議録「令和8年第3回定例会 資料」の議員出席表（令和8年9月）から写した。
 *   https://www.city.hitachi.ibaraki.dbsr.jp/index.php/
 * - 議長・副議長の期間: 会議録（令和5年第1回臨時会・令和7年第2回臨時会）の選挙と辞職の記録。
 *
 * ## 注意
 * - 出典に無い項目は書かない（推測で埋めない）。議員名簿にある住所の町名・電話・メールは載せない（個人の連絡先のため）
 * - 所属会派は名簿の「所属会派」の欄のとおり affiliationAsWritten に入れ、まとめ方にも同じ文字を faction に使う。
 *   日立市議会は3人以上のグループを会派とし、3人未満は「無会派（グループ名）」と書く（「市議会の仕組み」のページ）。
 *   政党名の欄は名簿に無いので party は null（「公明党」「日本共産党」は会派の欄に書かれた名前のまま）
 * - 所属委員会は名簿の並び順。赤津光司議員の「幹線道路整備促進特別委員会(副委員長)」だけ半角のかっこだったので、
 *   ほかとそろえて全角にした
 * - 議席番号は令和8年9月の会議録の時点。その後の議席の変更は確かめていない
 * - 改選・辞職・委員の改選で変わるので、更新するときは HITACHI_ROSTER_AS_OF もあわせて直す
 */

import type {
  ChangeSource,
  DepartedMember,
  MemberProfile,
  MidTermJoin,
  PresidingOfficerTerm,
} from "./member-profiles";

/** 公式名簿の時点 */
export const HITACHI_ROSTER_AS_OF = "令和8年10月31日";

/** ROSTER_AS_OF の名簿のほかに使った資料（表示の断り書き用） */
export const HITACHI_ROSTER_LATER_UPDATES =
  "所属委員会は令和8年12月3日現在の所属委員会別議員名簿、議席番号は令和8年第3回定例会（9月）の会議録の議員出席表によります";

/**
 * 名簿の時点で欠員の議席。議員は23名で欠員1だが、公式名簿に議席番号が無く、
 * どの議席が空いているかは確かめられていないので空にしている（照山晃央議員の議席は令和8年9月の時点で11番）
 */
export const HITACHI_VACANT_SEATS: readonly number[] = [];

/** 議員定数（条例定数） */
export const HITACHI_COUNCIL_SEATS = 24;

const ROSTER_PAGE_URL =
  "https://www.city.hitachi.lg.jp/gikai/shigikai/1003703.html";
const FACTION_PDF_URL =
  "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/703/20261030_0001.pdf";
const MINUTES_URL = "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/";

/** 公式名簿のページ */
export const HITACHI_ROSTER_SOURCES = [
  {
    label: "議員名簿",
    url: ROSTER_PAGE_URL,
  },
  {
    label: "所属委員会別議員名簿（PDF）",
    url: "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/703/shozoku_iinkai_8_12_3.pdf",
  },
  {
    label: "会派等別議員名簿（PDF）",
    url: FACTION_PDF_URL,
  },
] as const;

/** 会派の欄の呼び方（名簿の見出しのとおり） */
export const HITACHI_AFFILIATION_LABEL = "所属会派";

/** 会派の欄についての断り書き */
export const HITACHI_AFFILIATION_NOTE =
  "所属会派は公式名簿の「所属会派」の欄のとおりです。日立市議会では3人以上のグループを会派とし、3人未満は「無会派」と表示しています（かっこ内はグループの名前。「市議会の仕組み」のページより）。";

/** 委員会を並べる順（常任委員会、議会運営委員会、特別委員会、広報広聴委員会。所属委員会別議員名簿の列の順） */
export const HITACHI_COMMITTEE_ORDER: readonly string[] = [
  "総務産業委員会",
  "教育福祉委員会",
  "環境建設委員会",
  "議会運営委員会",
  "幹線道路整備促進特別委員会",
  "ジャイアントパンダ誘致推進特別委員会",
  "新産業廃棄物最終処分場整備調査特別委員会",
  "共創プロジェクト推進特別委員会",
  "日立市基本計画特別委員会",
  "広報広聴委員会",
];

const SHISEI = "日立市政クラブ";
const MINSHU = "民主クラブ";
const KOMEI = "公明党";

/** 会派の欄が名簿のとおりの議員（faction と affiliationAsWritten を同じ文字にする） */
function faction(name: string) {
  return { faction: name, party: null, affiliationAsWritten: name } as const;
}

/** 空白なしのフルネーム → 名簿の情報。議席番号の順 */
export const HITACHI_MEMBER_PROFILES: Readonly<Record<string, MemberProfile>> =
  {
    高橋央: {
      seat: 1,
      fullName: "高橋 央",
      reading: "たかはし あきら",
      ...faction(MINSHU),
      role: null,
      termCount: "1期",
      committees: [
        "教育福祉委員会",
        "幹線道路整備促進特別委員会",
        "ジャイアントパンダ誘致推進特別委員会",
        "日立市基本計画特別委員会",
        "広報広聴委員会",
      ],
    },
    堀江紀和: {
      seat: 2,
      fullName: "堀江 紀和",
      reading: "ほりえ のりかず",
      ...faction(MINSHU),
      role: null,
      termCount: "2期",
      committees: [
        "総務産業委員会（副委員長）",
        "ジャイアントパンダ誘致推進特別委員会（副委員長）",
        "新産業廃棄物最終処分場整備調査特別委員会",
        "共創プロジェクト推進特別委員会",
        "日立市基本計画特別委員会（委員長）",
      ],
    },
    豊田茂: {
      seat: 3,
      fullName: "豊田 茂",
      reading: "とよだ しげる",
      ...faction(MINSHU),
      role: null,
      termCount: "2期",
      committees: [
        "総務産業委員会",
        "議会運営委員会",
        "幹線道路整備促進特別委員会（委員長）",
        "広報広聴委員会",
      ],
    },
    助川悟: {
      seat: 4,
      fullName: "助川 悟",
      reading: "すけがわ さとる",
      ...faction(MINSHU),
      role: null,
      termCount: "2期",
      committees: [
        "総務産業委員会",
        "議会運営委員会",
        "ジャイアントパンダ誘致推進特別委員会",
        "広報広聴委員会（副委員長）",
      ],
    },
    篠田砂江子: {
      seat: 5,
      fullName: "篠田 砂江子",
      reading: "しのだ さえこ",
      ...faction(KOMEI),
      role: null,
      termCount: "2期",
      committees: [
        "教育福祉委員会（副委員長）",
        "議会運営委員会",
        "ジャイアントパンダ誘致推進特別委員会",
        "新産業廃棄物最終処分場整備調査特別委員会",
        "共創プロジェクト推進特別委員会",
        "日立市基本計画特別委員会（副委員長）",
      ],
    },
    石川香: {
      seat: 6,
      fullName: "石川 香",
      reading: "いしかわ かおり",
      ...faction("無会派（アクティブひたち）"),
      role: null,
      termCount: "1期",
      committees: ["教育福祉委員会"],
    },
    吉田修一: {
      seat: 7,
      fullName: "吉田 修一",
      reading: "よしだ しゅういち",
      ...faction(MINSHU),
      role: "議長",
      termCount: "5期",
      committees: ["環境建設委員会"],
      note: "所属委員会別議員名簿では、環境建設委員会の欄にかっこ書きで載り、「吉田議長は、先例・申し合わせに基づき、常任委員を辞退しています。」と注記されている",
    },
    磯野敦: {
      seat: 8,
      fullName: "磯野 敦",
      reading: "いその あつし",
      ...faction(SHISEI),
      role: null,
      termCount: "1期",
      committees: [
        "環境建設委員会",
        "幹線道路整備促進特別委員会",
        "ジャイアントパンダ誘致推進特別委員会",
        "日立市基本計画特別委員会",
      ],
    },
    岡部真二: {
      seat: 9,
      fullName: "岡部 真二",
      reading: "おかべ しんじ",
      ...faction(SHISEI),
      role: null,
      termCount: "1期",
      committees: [
        "教育福祉委員会",
        "議会運営委員会（副委員長）",
        "ジャイアントパンダ誘致推進特別委員会",
        "新産業廃棄物最終処分場整備調査特別委員会",
        "広報広聴委員会",
      ],
    },
    赤津光司: {
      seat: 10,
      fullName: "赤津 光司",
      reading: "あかつ こうじ",
      ...faction(SHISEI),
      role: null,
      termCount: "1期",
      committees: [
        "総務産業委員会",
        "議会運営委員会",
        "幹線道路整備促進特別委員会（副委員長）",
        "共創プロジェクト推進特別委員会",
        "日立市基本計画特別委員会",
      ],
    },
    藤森結花: {
      seat: 12,
      fullName: "藤森 結花",
      reading: "ふじもり ゆか",
      ...faction(SHISEI),
      role: null,
      termCount: "2期",
      committees: [
        "環境建設委員会（副委員長）",
        "幹線道路整備促進特別委員会",
        "ジャイアントパンダ誘致推進特別委員会（委員長）",
        "日立市基本計画特別委員会",
        "広報広聴委員会",
      ],
    },
    粕谷圭: {
      seat: 13,
      fullName: "粕谷 圭",
      reading: "かすや けい",
      ...faction(MINSHU),
      role: null,
      termCount: "3期",
      committees: [
        "環境建設委員会（委員長）",
        "幹線道路整備促進特別委員会",
        "新産業廃棄物最終処分場整備調査特別委員会",
        "共創プロジェクト推進特別委員会",
      ],
    },
    白石敦: {
      seat: 14,
      fullName: "白石 敦",
      reading: "しらいし あつし",
      ...faction(MINSHU),
      role: null,
      termCount: "4期",
      committees: [
        "教育福祉委員会",
        "議会運営委員会（委員長）",
        "新産業廃棄物最終処分場整備調査特別委員会",
        "共創プロジェクト推進特別委員会（副委員長）",
        "日立市基本計画特別委員会",
      ],
    },
    下山田幹子: {
      seat: 15,
      fullName: "下山田 幹子",
      reading: "しもやまだ みきこ",
      ...faction(KOMEI),
      role: null,
      termCount: "3期",
      committees: [
        "総務産業委員会（委員長）",
        "ジャイアントパンダ誘致推進特別委員会",
        "共創プロジェクト推進特別委員会",
        "広報広聴委員会",
      ],
    },
    三代勝也: {
      seat: 16,
      fullName: "三代 勝也",
      reading: "みよ かつや",
      ...faction(KOMEI),
      role: null,
      termCount: "4期",
      committees: [
        "総務産業委員会",
        "議会運営委員会",
        "幹線道路整備促進特別委員会",
        "日立市基本計画特別委員会",
        "広報広聴委員会",
      ],
    },
    添田絹代: {
      seat: 17,
      fullName: "添田 絹代",
      reading: "そえた きぬよ",
      ...faction(KOMEI),
      role: null,
      termCount: "5期",
      committees: [
        "環境建設委員会",
        "幹線道路整備促進特別委員会",
        "新産業廃棄物最終処分場整備調査特別委員会（副委員長）",
      ],
    },
    小林真美子: {
      seat: 18,
      fullName: "小林 真美子",
      reading: "こばやし まみこ",
      ...faction("無会派（日本共産党）"),
      role: null,
      termCount: "6期",
      committees: ["環境建設委員会"],
    },
    伊藤智毅: {
      seat: 19,
      fullName: "伊藤 智毅",
      reading: "いとう としき",
      ...faction("無会派（市民ネットワーク風）"),
      role: null,
      termCount: "8期",
      committees: ["環境建設委員会"],
    },
    永山堯康: {
      seat: 20,
      fullName: "永山 堯康",
      reading: "ながやま たかやす",
      ...faction("無会派（政友会）"),
      role: null,
      termCount: "9期",
      committees: ["教育福祉委員会"],
    },
    今野幸樹: {
      seat: 21,
      fullName: "今野 幸樹",
      reading: "こんの こうき",
      ...faction(SHISEI),
      role: "副議長",
      termCount: "3期",
      committees: [
        "総務産業委員会",
        "共創プロジェクト推進特別委員会",
        "広報広聴委員会（委員長）",
      ],
    },
    飛田謙一: {
      seat: 22,
      fullName: "飛田 謙一",
      reading: "とびた けんいち",
      ...faction(SHISEI),
      role: null,
      termCount: "7期",
      committees: [
        "環境建設委員会",
        "新産業廃棄物最終処分場整備調査特別委員会",
      ],
    },
    蛭田三雄: {
      seat: 23,
      fullName: "蛭田 三雄",
      reading: "ひるた みつお",
      ...faction(SHISEI),
      role: null,
      termCount: "7期",
      committees: ["教育福祉委員会（委員長）", "議会運営委員会"],
    },
    佐藤三夫: {
      seat: 24,
      fullName: "佐藤 三夫",
      reading: "さとう みつお",
      ...faction(SHISEI),
      role: null,
      termCount: "14期",
      committees: [
        "総務産業委員会",
        "新産業廃棄物最終処分場整備調査特別委員会（委員長）",
        "共創プロジェクト推進特別委員会（委員長）",
      ],
    },
  };

// 会議録の出典。書き方は笠間市版とそろえる: 「〇〇 会議録（年月日）」
const R5_1_RINJI_DAY2: ChangeSource = {
  label: "令和5年第1回臨時会 会議録（令和5年5月17日）",
  url: MINUTES_URL,
};
const R7_2_RINJI_DAY1: ChangeSource = {
  label: "令和7年第2回臨時会 会議録（令和7年5月14日）",
  url: MINUTES_URL,
};
const R7_2_RINJI_DAY2: ChangeSource = {
  label: "令和7年第2回臨時会 会議録（令和7年5月16日）",
  url: MINUTES_URL,
};

/**
 * 今期の議長・副議長。就任の順。
 * 蛭田議長は令和7年5月14日に辞職が許可され、議長の選挙は5月16日（議員名簿の「令和7年5月16日選挙」と同じ）。
 * 5月14日〜16日は議長がいない（副議長が議長の職務を行った）
 */
export const HITACHI_CURRENT_TERM_PRESIDING_OFFICERS: readonly PresidingOfficerTerm[] =
  [
    {
      memberKey: "蛭田三雄",
      role: "議長",
      from: "令和5年5月17日",
      to: "令和7年5月14日",
      sources: [R5_1_RINJI_DAY2, R7_2_RINJI_DAY1],
    },
    {
      memberKey: "白石敦",
      role: "副議長",
      from: "令和5年5月17日",
      to: "令和7年5月16日",
      sources: [R5_1_RINJI_DAY2, R7_2_RINJI_DAY2],
    },
    {
      memberKey: "吉田修一",
      role: "議長",
      from: "令和7年5月16日",
      to: null,
      sources: [R7_2_RINJI_DAY2],
    },
    {
      memberKey: "今野幸樹",
      role: "副議長",
      from: "令和7年5月16日",
      to: null,
      sources: [R7_2_RINJI_DAY2],
    },
  ];

/** 今期の途中で就任した議員（補欠選挙など）。令和5年5月からの今期には無い（公表資料で確かめた範囲） */
export const HITACHI_MID_TERM_JOINS: readonly MidTermJoin[] = [];

/**
 * 今期の途中で退任した議員。現職ではないので HITACHI_MEMBER_PROFILES には載せない。
 *
 * 照山晃央議員: 令和5年4月23日の一般選挙の当選者（市の選挙結果のページでは「照山 あきお」）で、
 * 令和8年9月の会議録には議席11番・日立市政クラブ・教育福祉委員長として出てくるが、
 * 令和8年10月30日現在の会派名簿・10月31日現在の議員名簿には無い。
 * 退任した日と理由（辞職かどうか）は、公表資料（会議録は令和8年9月30日の分まで）では確かめられなかった。
 * 2026-12-16 に会議録（令和8年8月〜12月の一覧と、第3回定例会の全日の本文）、議員名簿のページ、議会だより第240集を
 * あたり直したが記述は無かった。令和8年第4回定例会の会議録の公開を待って確かめる（運営者の指示: 会議録をあたる）。
 * 退任の理由は、運営者の見立てでは県議選への立候補（茨城新聞の報道で、12月4日告示の県議選日立市区で無投票当選）。
 * ただし記事に市議の辞職のことは書かれていないので、理由とは書かず「報じられている」事実として並べる（2026-12-16 運営者と確認）
 * ふりがなは載せない。姓の読みは日立市の公式資料に無く、県議選の候補者一覧の「照山 あきお（てるやま あきお）」は
 * 同じ人であることが資料に書かれていないため（推測で埋めない）。
 * ふりがなは日立市議会の公式資料にあるときだけ載せる決まりなので、空欄のままにする（2026-12-16 運営者の判断）
 */
export const HITACHI_DEPARTED_MEMBERS: readonly DepartedMember[] = [
  {
    fullName: "照山 晃央",
    reading: "",
    seat: 11,
    faction: SHISEI,
    party: null,
    affiliationAsWritten: SHISEI,
    roles: [
      "教育福祉委員長（令和7年5月16日の互選の報告から）",
      "議会運営委員会副委員長（令和7年5月16日の互選の報告から）",
      "日立市基本計画特別委員長（令和8年3月24日の互選の報告から）",
    ],
    leftOn: "令和8年9月30日〜10月30日の間（日付は公表資料で未確認）",
    how: "令和8年9月30日の本会議（令和8年第3回定例会の最終日）には出席している。令和8年10月30日現在の会派及び所属議員名簿と、10月31日現在の議員名簿（議員23名）には載っていない。退任の日付と理由は市議会の公表資料では未確認（会議録は令和8年9月30日の分まで公開。日立市議会だより第240集にも記載なし）。なお、令和8年12月4日告示の茨城県議会議員選挙の日立市区で、照山晃央氏が無投票で当選したと報じられている（茨城新聞、令和8年12月5日）。",
    sources: [
      {
        label:
          "令和8年第3回定例会 会議録（資料の議員出席表、9月30日の委員長報告）",
        url: MINUTES_URL,
      },
      {
        label: "令和7年第2回臨時会 会議録（5月16日、正副委員長の互選の報告）",
        url: MINUTES_URL,
      },
      {
        label: "令和8年第1回定例会 会議録（3月24日、正副委員長の互選の報告）",
        url: MINUTES_URL,
      },
      {
        label: "会派及び所属議員名簿（令和8年10月30日現在）",
        url: FACTION_PDF_URL,
      },
      {
        label: "議員名簿（令和8年10月31日現在）",
        url: ROSTER_PAGE_URL,
      },
      {
        label: "令和5年4月23日執行 日立市議会議員一般選挙の結果",
        url: "https://www.city.hitachi.lg.jp/shisei/senkyo/1002394/1007926.html",
      },
      {
        label:
          "茨城新聞クロスアイ「県議選告示 10選挙区 無投票当選」（令和8年12月5日、Yahoo!ニュース）",
        url: "https://news.yahoo.co.jp/articles/afa4846541e7b899fd8cd2aafd39a1e07eb118ed",
      },
    ],
  },
];
