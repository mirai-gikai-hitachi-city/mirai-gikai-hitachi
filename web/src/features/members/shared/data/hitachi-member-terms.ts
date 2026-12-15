/**
 * 日立市議会 前の任期の議員名簿（平成23年5月〜令和5年4月の3つの任期）
 *
 * 今の任期（令和5年5月〜）は hitachi-member-profiles.ts にある。型は member-terms.ts のもの。
 * キーは議会だよりの「議員の賛否」（packages/seed/hitachi/data/votes.json）・今の名簿と同じ、空白なしのフルネーム。
 * 字体は会議録のとおり（堯・舘・澤など）。
 *
 * ## 材料（2026-12-16 に転記）
 * - 会議録（日立市議会会議録 https://www.city.hitachi.ibaraki.dbsr.jp/index.php/ ）
 *   - 各任期の最初の臨時会：仮議席の指定（事務局長の報告）、議長・副議長の選挙、議席の指定・変更、
 *     議会運営委員会・常任委員会の委員の選任（議長の指名）、正副委員長の互選の報告（諸般の報告）
 *   - 任期の途中：議長・副議長の辞職と選挙、委員の選任（2年ごと）、議席の変更、議員の辞職許可の報告、逝去
 *   - 一般質問などの冒頭の名乗り（「民主クラブの高安博明です」など）。平成23年5月〜平成27年4月の会派はこれだけ
 * - 日立市議会だより 第204〜225集の「議員の賛否」の表の会派の見出し（packages/seed/hitachi/data の votes-h30.json・votes.json に写したもの）
 * - 日立市の選挙結果のページ（一般選挙の日・定数）
 *
 * ## 注意（member-terms.ts の笠間市のデータと同じ方針）
 * - 出典に無いことは書かない。ふりがなは、この3つの任期の公式資料（会議録・議会だより・選挙結果）に
 *   漢字の氏名の読みとして書かれたものが無いので、すべて null にしている
 *   （選挙結果のページの候補者名は投票用紙に書く名前で、「ちのね　茂彦」のように一部がひらがな。氏名の読みではない）
 * - 会派は出典の言葉どおり。「無会派」は会派名ではないので faction を null にする
 * - 委員会は、議会運営委員会と3つの常任委員会だけを載せている（特別委員会は載せていない）。
 *   議長は「前例に倣い常任委員を辞退」しているので、常任委員会の名簿から外した（選任のときは議長も指名されている）
 * - 議席は、任期の最初の会議の仮議席を、議長の選挙の日に「この仮議席をもって本議席に指定」している。
 *   同じ日の議席の変更と、任期の途中の議席の変更は seatChanges に入れた
 */

import type {
  Affiliation,
  CommitteeRoster,
  CouncilTerm,
  JoinedMidTerm,
  LeftMidTerm,
  RoleHeld,
  SeatChange,
  TermMember,
} from "./member-terms";

// ---------------------------------------------------------------------------
// 出典
// ---------------------------------------------------------------------------

export const HITACHI_MINUTES_URL =
  "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/";
const NEWSLETTER_URL =
  "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/index.html";
const ELECTION_URL = (pageId: string) =>
  `https://www.city.hitachi.lg.jp/shisei/senkyo/1002394/${pageId}.html`;

const M = {
  h23r1d1: "平成23年第1回臨時会 会議録（平成23年5月13日、仮議席の指定）",
  h23r1d2:
    "平成23年第1回臨時会 会議録（平成23年5月17日、議長・副議長の選挙、議席の指定、委員の選任）",
  h25r1d1: "平成25年第1回臨時会 会議録（平成25年5月15日、議長の辞職）",
  h25r1d2:
    "平成25年第1回臨時会 会議録（平成25年5月17日、議長・副議長の選挙、副議長の辞職、委員の選任、議席の変更）",
  h27r1d1: "平成27年第1回臨時会 会議録（平成27年5月14日、仮議席の指定）",
  h27r1d2:
    "平成27年第1回臨時会 会議録（平成27年5月18日、議長・副議長の選挙、議席の指定・変更、委員の選任）",
  h29r1d1: "平成29年第1回臨時会 会議録（平成29年5月16日、議長の辞職）",
  h29r1d2:
    "平成29年第1回臨時会 会議録（平成29年5月18日、議長・副議長の選挙、副議長の辞職、委員の選任）",
  h29t2d5: "平成29年第2回定例会 会議録（平成29年6月22日、議席の変更）",
  h29t4d1: "平成29年第4回定例会 会議録（平成29年12月7日、追悼の言葉）",
  h30t4d1:
    "平成30年第4回定例会 会議録（平成30年12月6日、閉会中における議員の辞職許可の報告）",
  r1r1d1: "令和元年第1回臨時会 会議録（令和元年5月15日、仮議席の指定）",
  r1r1d2:
    "令和元年第1回臨時会 会議録（令和元年5月17日、議長・副議長の選挙、議席の指定・変更、委員の選任）",
  r3r2d1: "令和3年第2回臨時会 会議録（令和3年5月14日、議長の逝去の報告）",
  r3r2d2:
    "令和3年第2回臨時会 会議録（令和3年5月18日、議長・副議長の選挙、副議長の辞職、委員の選任）",
  r4t4d1:
    "令和4年第4回定例会 会議録（令和4年12月1日、閉会中における議員の辞職許可の報告）",
} as const;

const D = {
  no204to208:
    "日立市議会だより 第204〜208集（平成30年第1回定例会〜平成31年第1回定例会の「議員の賛否」の表の会派の見出し）",
  no209to225:
    "日立市議会だより 第209〜225集（令和元年第1回臨時会〜令和5年第1回定例会の「議員の賛否」の表の会派の見出し）",
} as const;

const E = {
  h23: "平成23年4月24日執行 日立市長選挙・日立市議会議員一般選挙の結果（日立市公式ウェブサイト）",
  h27: "平成27年4月26日執行 日立市長選挙・日立市議会議員一般選挙の結果（日立市公式ウェブサイト）",
  h31: "平成31年4月21日執行 日立市長選挙・日立市議会議員一般選挙の結果（日立市公式ウェブサイト）",
} as const;

/** 一般質問などの冒頭の名乗り（会議録） */
const intro = (range: string) =>
  `${range} 会議録（一般質問などの冒頭の名乗り）`;

// ---------------------------------------------------------------------------
// 組み立て用
// ---------------------------------------------------------------------------

interface MemberInput {
  seatChanges?: readonly SeatChange[];
  affiliations?: readonly Affiliation[];
  roles?: readonly RoleHeld[];
  joined?: JoinedMidTerm | null;
  left?: LeftMidTerm | null;
  note?: string;
}

function mem(
  fullName: string,
  initialSeat: number | null,
  input: MemberInput = {}
): TermMember {
  return {
    key: fullName.replace(/\s/g, ""),
    fullName,
    reading: null,
    readingSource: null,
    initialSeat,
    seatChanges: input.seatChanges ?? [],
    affiliations: input.affiliations ?? [],
    roles: input.roles ?? [],
    joined: input.joined ?? null,
    left: input.left ?? null,
    ...(input.note ? { note: input.note } : {}),
  };
}

const sc = (date: string, seat: number, source: string): SeatChange => ({
  date,
  seat,
  source,
});

const role = (
  name: string,
  from: string | null,
  to: string | null,
  ...sources: string[]
): RoleHeld => ({ role: name, from, to, sources });

/** 会派（出典の言葉どおり。「無会派」は faction を null） */
const aff = (
  asWritten: string,
  observed: string,
  source: string
): Affiliation => ({
  asWritten,
  party: null,
  faction: asWritten === "無会派" ? null : asWritten,
  observed,
  source,
});

const committee = (
  name: string,
  chair: string | null,
  viceChair: string | null,
  members: readonly string[]
): CommitteeRoster => ({ name, chair, viceChair, members });

const COMMITTEE_NOTE =
  "議会運営委員会と常任委員会だけを載せています（特別委員会は載せていません）。委員は議長の指名、委員長・副委員長は同じ日の諸般の報告（互選の結果）によります。議長は常任委員を辞退しているので、常任委員会の名簿から外しています。";

// ---------------------------------------------------------------------------
// 2011-05 平成23年4月24日の一般選挙（定数28）
// ---------------------------------------------------------------------------

const D1305 = "2013-05-17";
/**
 * 平成23年5月〜平成27年4月の会派。会議録の一般質問などの冒頭の名乗り（「民主クラブの○○です」）で確かめたもの。
 * 会議録の検索の一覧（1ページ10件）に出た範囲だけで、名乗りが見つからなかった議員は空。
 * 「日本共産党」は政党の名乗りなので party に入れる
 */
const i23 = (asWritten: string, observed: string): Affiliation => ({
  ...aff(asWritten, observed, intro(observed)),
  ...(asWritten === "日本共産党" ? { party: asWritten, faction: null } : {}),
});

const TERM_2011_05: CouncilTerm = {
  id: "2011-05",
  label: "平成23年5月〜平成27年4月の任期",
  startsOn: "2011-05-01",
  endsOn: "2015-04-30",
  periodNote:
    "一般選挙（平成23年4月24日）の後の任期。始まりと終わりの日を書いた資料は手元に無く、令和5年5月1日〜令和9年4月30日の今の任期と同じ区切り（5月1日から4年）で書いた。",
  electionOn: "2011-04-24",
  electionNote: "平成23年4月24日執行の日立市議会議員一般選挙（定数28人）。",
  seats: 28,
  seatsNote: "選挙結果のページの「定数28人」。",
  firstSittingOn: "2011-05-17",
  sources: [
    M.h23r1d1,
    M.h23r1d2,
    M.h25r1d1,
    M.h25r1d2,
    intro("平成25年第3回定例会〜平成27年第1回定例会"),
    E.h23,
  ],
  sourceLinks: [
    { label: "日立市議会会議録", url: HITACHI_MINUTES_URL },
    { label: E.h23, url: ELECTION_URL("1002409") },
  ],
  members: [
    mem("樫村 英紀", 1, {
      affiliations: [i23("ひたち未来", "平成26年第2回・第3回定例会")],
      seatChanges: [sc(D1305, 14, M.h25r1d2)],
    }),
    mem("白石 敦", 2, {
      affiliations: [
        i23("民主クラブ", "平成26年第2回・第3回、平成27年第1回定例会"),
      ],
      seatChanges: [sc(D1305, 1, M.h25r1d2)],
    }),
    mem("塚田 明人", 3, {
      affiliations: [
        i23("民主クラブ", "平成26年第2回・第4回、平成27年第1回定例会"),
      ],
      seatChanges: [sc(D1305, 2, M.h25r1d2)],
    }),
    mem("髙安 博明", 4, {
      affiliations: [i23("民主クラブ", "平成26年第1回・第3回・第4回定例会")],
      seatChanges: [sc(D1305, 3, M.h25r1d2)],
      note: "氏名の字体は、次の任期の議会だより（「議員の賛否」の表）の「髙安」にそろえた。会議録では「高安博明」と書かれている。",
    }),
    mem("三代 勝也", 5, {
      affiliations: [i23("公明党", "平成25年第3回・第4回定例会")],
      seatChanges: [sc(D1305, 4, M.h25r1d2)],
    }),
    mem("添田 絹代", 6, {
      affiliations: [
        i23("公明党", "平成26年第3回・第4回、平成27年第1回定例会"),
      ],
      seatChanges: [sc(D1305, 5, M.h25r1d2)],
    }),
    mem("小林 真美子", 7, {
      affiliations: [i23("日本共産党", "平成26年第4回、平成27年第1回定例会")],
      seatChanges: [sc(D1305, 6, M.h25r1d2)],
    }),
    mem("黒澤 信弘", 8, {
      affiliations: [i23("日立市政クラブ", "平成26年第2回・第4回定例会")],
    }),
    mem("石井 仁志", 9, {
      affiliations: [
        i23("ひたち未来", "平成26年第3回・第4回、平成27年第1回定例会"),
      ],
      seatChanges: [sc(D1305, 15, M.h25r1d2)],
    }),
    mem("蛭田 三雄", 10, {
      affiliations: [i23("ひたち未来", "平成26年第3回定例会")],
      seatChanges: [sc(D1305, 16, M.h25r1d2)],
    }),
    mem("吉田 修一", 11, {
      affiliations: [i23("民主クラブ", "平成26年第3回定例会")],
      seatChanges: [sc(D1305, 9, M.h25r1d2)],
    }),
    mem("伊藤 健也", 12, {
      affiliations: [i23("民主クラブ", "平成26年第2回、平成27年第1回定例会")],
      seatChanges: [sc(D1305, 10, M.h25r1d2)],
    }),
    mem("大庭 弘美", 13, {
      affiliations: [i23("民主クラブ", "平成26年第1回・第4回定例会")],
      seatChanges: [sc(D1305, 11, M.h25r1d2)],
    }),
    mem("薄井 五月", 14, {
      affiliations: [i23("公明党", "平成26年第4回、平成27年第1回定例会")],
      seatChanges: [sc(D1305, 12, M.h25r1d2)],
    }),
    mem("舘野 清道", 15, { seatChanges: [sc(D1305, 13, M.h25r1d2)] }),
    mem("中川 雅子", 16, {
      affiliations: [
        i23("日立市政クラブ", "平成26年第3回、平成27年第1回定例会"),
      ],
      seatChanges: [sc(D1305, 7, M.h25r1d2)],
    }),
    mem("岡部 光雄", 17),
    mem("飛田 謙一", 18, {
      roles: [
        role(
          "議長",
          "平成23年5月17日",
          "平成25年5月15日（辞職を許可）",
          M.h23r1d2,
          M.h25r1d1
        ),
        role("議長", "平成25年5月17日", null, M.h25r1d2),
      ],
      note: "平成25年5月15日付けで議長を辞職し（4月30日に辞職願）、5月17日の議長の選挙で再び当選した。",
    }),
    mem("白土 仙三郎", 19, {
      affiliations: [i23("ひたち未来", "平成26年第4回定例会")],
      seatChanges: [sc(D1305, 23, M.h25r1d2)],
    }),
    mem("永山 堯康", 20, {
      affiliations: [i23("ひたち未来", "平成26年第1回定例会")],
      seatChanges: [sc(D1305, 25, M.h25r1d2)],
    }),
    mem("青木 俊一", 21, { seatChanges: [sc(D1305, 19, M.h25r1d2)] }),
    mem("村田 悦雄", 22, {
      seatChanges: [sc(D1305, 20, M.h25r1d2)],
      roles: [
        role(
          "副議長",
          "平成23年5月17日",
          "平成25年5月17日（辞職を許可）",
          M.h23r1d2,
          M.h25r1d2
        ),
        role("副議長", "平成25年5月17日", null, M.h25r1d2),
      ],
      note: "平成25年5月17日に副議長を辞職し、同じ日の副議長の選挙で再び当選した。",
    }),
    mem("助川 吉洋", 23, {
      affiliations: [i23("公明党", "平成26年第1回定例会")],
      seatChanges: [sc(D1305, 21, M.h25r1d2)],
    }),
    mem("伊藤 智毅", 24, {
      affiliations: [i23("ひたち未来", "平成26年第3回、平成27年第1回定例会")],
      seatChanges: [sc(D1305, 22, M.h25r1d2)],
    }),
    mem("井上 清", 25, { seatChanges: [sc(D1305, 24, M.h25r1d2)] }),
    mem("茅根 茂彦", 26, { seatChanges: [sc(D1305, 27, M.h25r1d2)] }),
    mem("内山 英信", 27, { seatChanges: [sc(D1305, 26, M.h25r1d2)] }),
    mem("佐藤 三夫", 28),
  ],
  committeeSelections: [
    {
      date: "2011-05-17",
      label: "平成23年5月17日の選任",
      kind: "選任",
      committees: [
        committee("議会運営委員会", "井上清", "伊藤健也", [
          "樫村英紀",
          "三代勝也",
          "黒澤信弘",
          "薄井五月",
          "中川雅子",
          "青木俊一",
        ]),
        committee("総務産業委員会", "薄井五月", "大庭弘美", [
          "髙安博明",
          "石井仁志",
          "蛭田三雄",
          "舘野清道",
          "村田悦雄",
          "茅根茂彦",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "岡部光雄", "添田絹代", [
          "塚田明人",
          "三代勝也",
          "小林真美子",
          "伊藤健也",
          "永山堯康",
          "伊藤智毅",
          "内山英信",
        ]),
        committee("環境建設委員会", "青木俊一", "黒澤信弘", [
          "樫村英紀",
          "白石敦",
          "吉田修一",
          "中川雅子",
          "白土仙三郎",
          "助川吉洋",
          "井上清",
        ]),
      ],
      sources: [M.h23r1d2],
      note: COMMITTEE_NOTE,
    },
    {
      date: D1305,
      label: "平成25年5月17日の選任",
      kind: "改選",
      committees: [
        committee("議会運営委員会", "薄井五月", "樫村英紀", [
          "吉田修一",
          "中川雅子",
          "岡部光雄",
          "青木俊一",
          "助川吉洋",
          "伊藤智毅",
        ]),
        committee("総務産業委員会", "青木俊一", "中川雅子", [
          "白石敦",
          "添田絹代",
          "石井仁志",
          "大庭弘美",
          "茅根茂彦",
          "内山英信",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "岡部光雄", "伊藤健也", [
          "髙安博明",
          "三代勝也",
          "小林真美子",
          "永山堯康",
          "助川吉洋",
          "伊藤智毅",
          "井上清",
        ]),
        committee("環境建設委員会", "蛭田三雄", "吉田修一", [
          "樫村英紀",
          "塚田明人",
          "黒澤信弘",
          "薄井五月",
          "舘野清道",
          "白土仙三郎",
          "村田悦雄",
        ]),
      ],
      sources: [M.h25r1d2],
      note: `委員の任期（2年）の満了による選任。${COMMITTEE_NOTE}`,
    },
  ],
};

// ---------------------------------------------------------------------------
// 2015-05 平成27年4月26日の一般選挙（定数28）
// ---------------------------------------------------------------------------

const D1505 = "2015-05-18";
const D1706 = "2017-06-22";
const OBS_204_208 = "平成30年第1回定例会〜平成31年第1回定例会（第204〜208集）";
const v208 = (faction: string, observed: string = OBS_204_208) =>
  aff(faction, observed, D.no204to208);

const TERM_2015_05: CouncilTerm = {
  id: "2015-05",
  label: "平成27年5月〜平成31年4月の任期",
  startsOn: "2015-05-01",
  endsOn: "2019-04-30",
  periodNote:
    "一般選挙（平成27年4月26日）の後の任期。始まりと終わりの日を書いた資料は手元に無く、今の任期と同じ区切り（5月1日から4年）で書いた。",
  electionOn: "2015-04-26",
  electionNote: "平成27年4月26日執行の日立市議会議員一般選挙（定員28人）。",
  seats: 28,
  seatsNote: "選挙結果のページの「定員28人」。",
  firstSittingOn: D1505,
  sources: [
    M.h27r1d1,
    M.h27r1d2,
    M.h29r1d1,
    M.h29r1d2,
    M.h29t2d5,
    M.h29t4d1,
    M.h30t4d1,
    D.no204to208,
    E.h27,
  ],
  sourceLinks: [
    { label: "日立市議会会議録", url: HITACHI_MINUTES_URL },
    { label: "日立市議会だより（第204〜208集）", url: NEWSLETTER_URL },
    { label: E.h27, url: ELECTION_URL("1002404") },
  ],
  members: [
    mem("粕谷 圭", 1, { affiliations: [v208("民主クラブ")] }),
    mem("白石 敦", 2, {
      seatChanges: [sc(D1706, 5, M.h29t2d5)],
      affiliations: [v208("民主クラブ")],
    }),
    mem("塚田 明人", 3, {
      seatChanges: [sc(D1706, 6, M.h29t2d5)],
      affiliations: [v208("民主クラブ")],
    }),
    mem("下山田 幹子", 4, {
      seatChanges: [sc(D1706, 2, M.h29t2d5)],
      affiliations: [v208("公明党")],
    }),
    mem("三代 勝也", 5, {
      seatChanges: [sc(D1706, 8, M.h29t2d5)],
      affiliations: [v208("公明党")],
    }),
    mem("小林 真美子", 6, {
      seatChanges: [sc(D1505, 15, M.h27r1d2), sc(D1706, 11, M.h29t2d5)],
      affiliations: [v208("無会派")],
    }),
    mem("瀬谷 幸伸", 7, {
      seatChanges: [sc(D1706, 3, M.h29t2d5)],
      affiliations: [v208("日立市政クラブ")],
    }),
    mem("今野 幸樹", 8, {
      seatChanges: [sc(D1706, 4, M.h29t2d5)],
      affiliations: [v208("日立市政クラブ")],
    }),
    mem("髙安 博明", 9, {
      seatChanges: [sc(D1706, 7, M.h29t2d5)],
      affiliations: [
        v208("民主クラブ", "平成30年第1回〜第3回定例会（第204〜206集）"),
      ],
      note: "氏名の字体は議会だより（「議員の賛否」の表）の「髙安」にそろえた。会議録では「高安博明」と書かれている。",
      left: {
        date: "2018-10-31",
        on: "平成30年10月31日（辞職を許可）",
        how: "「去る１０月２３日、高安博明議員から辞職許可願が提出されました。地方自治法第１２６条の規定により、１０月３１日付けで議長において許可をいたしましたので、御報告いたします」（閉会中、議長が許可）。補欠選挙の記載は無い。",
        sources: [M.h30t4d1],
      },
    }),
    mem("吉田 修一", 10, {
      seatChanges: [sc(D1706, 17, M.h29t2d5)],
      affiliations: [v208("民主クラブ")],
    }),
    mem("伊藤 健也", 11, {
      seatChanges: [sc(D1706, 18, M.h29t2d5)],
      affiliations: [v208("民主クラブ")],
    }),
    mem("添田 絹代", 12, {
      seatChanges: [sc(D1706, 9, M.h29t2d5)],
      affiliations: [v208("公明党")],
    }),
    mem("薄井 五月", 13, {
      seatChanges: [sc(D1706, 10, M.h29t2d5)],
      affiliations: [v208("公明党")],
    }),
    mem("石井 仁志", 14, {
      seatChanges: [sc(D1706, 13, M.h29t2d5)],
      affiliations: [v208("ひたち未来")],
    }),
    mem("大曽根 勝正", 15, {
      seatChanges: [sc(D1505, 16, M.h27r1d2), sc(D1706, 12, M.h29t2d5)],
      affiliations: [v208("無会派")],
    }),
    mem("岡部 光雄", 16, {
      seatChanges: [sc(D1505, 6, M.h27r1d2), sc(D1706, 14, M.h29t2d5)],
      affiliations: [v208("日立市政クラブ")],
      roles: [
        role(
          "議長",
          "平成27年5月18日",
          "平成29年5月16日（辞職を許可）",
          M.h27r1d2,
          M.h29r1d1
        ),
        role("議長", "平成29年5月18日", null, M.h29r1d2),
      ],
      note: "平成29年5月16日付けで議長を辞職し（4月28日に辞職願）、5月18日の議長の選挙で再び当選した。",
    }),
    mem("飛田 謙一", 17, {
      seatChanges: [sc(D1706, 15, M.h29t2d5)],
      affiliations: [v208("日立市政クラブ")],
    }),
    mem("蛭田 三雄", 18, {
      seatChanges: [sc(D1706, 16, M.h29t2d5)],
      affiliations: [v208("日立市政クラブ")],
    }),
    mem("大庭 弘美", 19, { affiliations: [v208("民主クラブ")] }),
    mem("青木 俊一", 20, {
      affiliations: [v208("民主クラブ")],
      roles: [
        role(
          "副議長",
          "平成27年5月18日",
          "平成29年5月18日（辞職を許可）",
          M.h27r1d2,
          M.h29r1d2
        ),
        role("副議長", "平成29年5月18日", null, M.h29r1d2),
      ],
      note: "平成29年5月18日に副議長を辞職し、同じ日の副議長の選挙で再び当選した。",
    }),
    mem("舘野 清道", 21, { affiliations: [v208("公明党")] }),
    mem("伊藤 智毅", 22, { affiliations: [v208("ひたち未来")] }),
    mem("白土 仙三郎", 23, { affiliations: [v208("ひたち未来")] }),
    mem("井上 清", 24, { affiliations: [v208("ひたち未来")] }),
    mem("永山 堯康", 25, { affiliations: [v208("ひたち未来")] }),
    mem("内山 英信", 26, {
      affiliations: [],
      left: {
        date: "2017-11-05",
        on: "平成29年11月5日（逝去）",
        how: "「去る１１月５日、任期半ばにして急逝されました故の内山英信議員」（平成29年第4回定例会の会議録）。補欠選挙の記載は無い。",
        sources: [M.h29t4d1],
      },
    }),
    mem("茅根 茂彦", 27, { affiliations: [v208("日立市政クラブ")] }),
    mem("佐藤 三夫", 28, { affiliations: [v208("日立市政クラブ")] }),
  ],
  committeeSelections: [
    {
      date: D1505,
      label: "平成27年5月18日の選任",
      kind: "選任",
      committees: [
        committee("議会運営委員会", "蛭田三雄", "吉田修一", [
          "下山田幹子",
          "髙安博明",
          "石井仁志",
          "飛田謙一",
          "舘野清道",
          "伊藤智毅",
        ]),
        committee("総務産業委員会", "大庭弘美", "三代勝也", [
          "塚田明人",
          "下山田幹子",
          "吉田修一",
          "石井仁志",
          "内山英信",
          "茅根茂彦",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "添田絹代", "髙安博明", [
          "白石敦",
          "今野幸樹",
          "薄井五月",
          "大曽根勝正",
          "飛田謙一",
          "伊藤智毅",
          "永山堯康",
        ]),
        committee("環境建設委員会", "伊藤健也", "蛭田三雄", [
          "粕谷圭",
          "小林真美子",
          "瀬谷幸伸",
          "青木俊一",
          "舘野清道",
          "白土仙三郎",
          "井上清",
        ]),
      ],
      sources: [M.h27r1d2],
      note: COMMITTEE_NOTE,
    },
    {
      date: "2017-05-18",
      label: "平成29年5月18日の選任",
      kind: "改選",
      committees: [
        committee("議会運営委員会", "飛田謙一", "三代勝也", [
          "塚田明人",
          "今野幸樹",
          "薄井五月",
          "石井仁志",
          "大庭弘美",
          "伊藤智毅",
        ]),
        committee("総務産業委員会", "大庭弘美", "三代勝也", [
          "粕谷圭",
          "下山田幹子",
          "髙安博明",
          "石井仁志",
          "内山英信",
          "茅根茂彦",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "添田絹代", "塚田明人", [
          "今野幸樹",
          "伊藤健也",
          "大曽根勝正",
          "飛田謙一",
          "舘野清道",
          "伊藤智毅",
          "永山堯康",
        ]),
        committee("環境建設委員会", "吉田修一", "薄井五月", [
          "白石敦",
          "瀬谷幸伸",
          "小林真美子",
          "蛭田三雄",
          "青木俊一",
          "白土仙三郎",
          "井上清",
        ]),
      ],
      sources: [M.h29r1d2],
      note: `委員の任期（2年）の満了による選任。${COMMITTEE_NOTE}`,
    },
  ],
};

// ---------------------------------------------------------------------------
// 2019-05 平成31年4月21日の一般選挙（定数28）
// ---------------------------------------------------------------------------

const D1905 = "2019-05-17";
const OBS_R1_R5 = "令和元年第1回臨時会〜令和5年第1回定例会（第209〜225集）";
const v209 = (faction: string, observed: string = OBS_R1_R5) =>
  aff(faction, observed, D.no209to225);

const TERM_2019_05: CouncilTerm = {
  id: "2019-05",
  label: "令和元年5月〜令和5年4月の任期",
  startsOn: "2019-05-01",
  endsOn: "2023-04-30",
  periodNote:
    "一般選挙（平成31年4月21日）の後の任期。始まりと終わりの日を書いた資料は手元に無く、今の任期と同じ区切り（5月1日から4年）で書いた。",
  electionOn: "2019-04-21",
  electionNote: "平成31年4月21日執行の日立市議会議員一般選挙（定数28人）。",
  seats: 28,
  seatsNote: "選挙結果のページの「定数28人」。",
  firstSittingOn: D1905,
  sources: [
    M.r1r1d1,
    M.r1r1d2,
    M.r3r2d1,
    M.r3r2d2,
    M.r4t4d1,
    D.no209to225,
    E.h31,
  ],
  sourceLinks: [
    { label: "日立市議会会議録", url: HITACHI_MINUTES_URL },
    { label: "日立市議会だより（第209〜225集）", url: NEWSLETTER_URL },
    { label: E.h31, url: ELECTION_URL("1002399") },
  ],
  members: [
    mem("堀江 紀和", 1, { affiliations: [v209("民主クラブ")] }),
    mem("千葉 達夫", 2, { affiliations: [v209("無会派")] }),
    mem("藤森 結花", 3, { affiliations: [v209("日立市政クラブ")] }),
    mem("杉本 和子", 4, { affiliations: [v209("日立市政クラブ")] }),
    mem("豊田 茂", 5, { affiliations: [v209("民主クラブ")] }),
    mem("助川 悟", 6, { affiliations: [v209("民主クラブ")] }),
    mem("粕谷 圭", 7, { affiliations: [v209("民主クラブ")] }),
    mem("小林 真美子", 8, { affiliations: [v209("無会派")] }),
    mem("添田 絹代", 9, { affiliations: [v209("公明党")] }),
    mem("篠田 砂江子", 10, { affiliations: [v209("公明党")] }),
    mem("下山田 幹子", 11, { affiliations: [v209("公明党")] }),
    mem("三代 勝也", 12, { affiliations: [v209("公明党")] }),
    mem("照山 晃央", 13, { affiliations: [v209("日立市政クラブ")] }),
    mem("瀬谷 幸伸", 14, {
      affiliations: [
        v209(
          "日立市政クラブ",
          "令和元年第1回臨時会〜令和4年第3回定例会（第209〜223集）"
        ),
      ],
      left: {
        date: "2022-10-11",
        on: "令和4年10月11日（辞職を許可）",
        how: "「去る１０月３日、瀬谷幸伸議員から辞職願が提出されました。地方自治法第１２６条の規定により１０月１１日付で議長において許可をいたしましたので、御報告いたします」（閉会中、議長が許可）。補欠選挙の記載は無い。",
        sources: [M.r4t4d1],
      },
    }),
    mem("今野 幸樹", 15, { affiliations: [v209("日立市政クラブ")] }),
    mem("飛田 謙一", 16, {
      seatChanges: [sc(D1905, 27, M.r1r1d2)],
      affiliations: [v209("日立市政クラブ")],
    }),
    mem("白石 敦", 17, { affiliations: [v209("民主クラブ")] }),
    mem("吉田 修一", 18, {
      affiliations: [v209("民主クラブ")],
      roles: [role("副議長", "令和3年5月18日", null, M.r3r2d2)],
    }),
    mem("伊藤 健也", 19, {
      affiliations: [v209("民主クラブ")],
      roles: [
        role(
          "副議長",
          "令和元年5月17日",
          "令和3年5月18日（辞職を許可）",
          M.r1r1d2,
          M.r3r2d2
        ),
      ],
    }),
    mem("青木 俊一", 20, { affiliations: [v209("民主クラブ")] }),
    mem("石井 仁志", 21, { affiliations: [v209("ひたち未来")] }),
    mem("伊藤 智毅", 22, { affiliations: [v209("ひたち未来")] }),
    mem("白土 仙三郎", 23, { affiliations: [v209("ひたち未来")] }),
    mem("永山 堯康", 24, { affiliations: [v209("ひたち未来")] }),
    mem("舘野 清道", 25, { affiliations: [v209("公明党")] }),
    mem("蛭田 三雄", 26, {
      affiliations: [v209("日立市政クラブ")],
      roles: [role("議長", "令和3年5月18日", null, M.r3r2d2)],
    }),
    mem("茅根 茂彦", 27, {
      seatChanges: [sc(D1905, 16, M.r1r1d2)],
      affiliations: [
        v209(
          "日立市政クラブ",
          "令和元年第1回臨時会〜令和2年第3回定例会（第209〜215集）"
        ),
      ],
      roles: [
        role(
          "議長",
          "令和元年5月17日",
          "令和3年5月6日（逝去）",
          M.r1r1d2,
          M.r3r2d1
        ),
      ],
      left: {
        date: "2021-05-06",
        on: "令和3年5月6日（逝去）",
        how: "議長在任中に逝去。「去る５月６日に御逝去されました茅根茂彦議長」（令和3年第2回臨時会の初日、市長の言葉）。後任の議長の選挙は5月18日で、それまでは副議長が議長の職務を行った。補欠選挙の記載は無い。",
        sources: [M.r3r2d1, M.r3r2d2],
      },
    }),
    mem("佐藤 三夫", 28, { affiliations: [v209("日立市政クラブ")] }),
  ],
  committeeSelections: [
    {
      date: D1905,
      label: "令和元年5月17日の選任",
      kind: "選任",
      committees: [
        committee("議会運営委員会", "飛田謙一", "舘野清道", [
          "篠田砂江子",
          "瀬谷幸伸",
          "今野幸樹",
          "白石敦",
          "青木俊一",
          "伊藤智毅",
        ]),
        committee("総務産業委員会", "白石敦", "下山田幹子", [
          "杉本和子",
          "豊田茂",
          "小林真美子",
          "青木俊一",
          "石井仁志",
          "舘野清道",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "吉田修一", "今野幸樹", [
          "堀江紀和",
          "千葉達夫",
          "藤森結花",
          "粕谷圭",
          "添田絹代",
          "永山堯康",
          "飛田謙一",
        ]),
        committee("環境建設委員会", "三代勝也", "瀬谷幸伸", [
          "助川悟",
          "篠田砂江子",
          "照山晃央",
          "伊藤健也",
          "伊藤智毅",
          "白土仙三郎",
          "蛭田三雄",
        ]),
      ],
      sources: [M.r1r1d2],
      note: COMMITTEE_NOTE,
    },
    {
      date: "2021-05-18",
      label: "令和3年5月18日の選任",
      kind: "改選",
      committees: [
        committee("議会運営委員会", "飛田謙一", "三代勝也", [
          "粕谷圭",
          "添田絹代",
          "瀬谷幸伸",
          "今野幸樹",
          "白石敦",
          "伊藤智毅",
        ]),
        committee("総務産業委員会", "白石敦", "下山田幹子", [
          "杉本和子",
          "豊田茂",
          "青木俊一",
          "石井仁志",
          "舘野清道",
          "佐藤三夫",
        ]),
        committee("教育福祉委員会", "今野幸樹", "助川悟", [
          "堀江紀和",
          "千葉達夫",
          "藤森結花",
          "添田絹代",
          "吉田修一",
          "永山堯康",
          "飛田謙一",
        ]),
        committee("環境建設委員会", "三代勝也", "粕谷圭", [
          "小林真美子",
          "篠田砂江子",
          "照山晃央",
          "瀬谷幸伸",
          "伊藤健也",
          "伊藤智毅",
          "白土仙三郎",
        ]),
      ],
      sources: [M.r3r2d2],
      note: `委員の任期（2年）の満了による選任。${COMMITTEE_NOTE}`,
    },
  ],
};

/** 日立市議会の前の任期。古い順 */
export const HITACHI_PAST_TERMS: readonly CouncilTerm[] = [
  TERM_2011_05,
  TERM_2015_05,
  TERM_2019_05,
];
