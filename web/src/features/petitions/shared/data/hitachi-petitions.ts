/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:build-petitions
 * 日立市議会の請願・陳情（元データ: packages/seed/hitachi/data/petitions.json）。
 * 件名・受理年月日・審議結果は市の「請願等審議結果」の表のまま（2026-12-16 に写した）。
 * 市のページに無い年（平成26〜30年・令和3年など）は、本会議の会議録（委員長の審査報告書と本会議の採決）から写した。
 * 提出者の氏名は写していない。
 * vote は議会だよりの「議員の賛否」の表（data/votes.json）の○●。採択・不採択と○●の数が合うことを確かめてある
 */

export interface PetitionVoteMember {
  name: string;
  faction: string;
}

export interface HitachiPetition {
  id: string;
  /** 会期の slug（hitachi-r7-3-teirei など） */
  session: string;
  sessionLabel: string;
  /** 受理年月日（市のページの書き方のまま）。令和8年のページは受理番号だけ */
  receivedOn: string | null;
  number: number | null;
  kind: "請願" | "陳情";
  title: string;
  /** 審議結果（市のページのまま） */
  result: string;
  /** 請願書・陳情書の PDF（市のページ）。令和2年第3回より前は無い */
  documentUrl: string | null;
  /** city: 市の「請願等審議結果」の表、minutes: 本会議の会議録（市のページに無い年） */
  sourceKind: "city" | "minutes";
  sourceUrl: string;
  sourceUpdated: string | null;
  /** 付託された委員会（会議録から読んだもの） */
  committee: string | null;
  vote: {
    issue: number;
    issueUrl: string;
    yes: PetitionVoteMember[];
    no: PetitionVoteMember[];
    others: (PetitionVoteMember & { mark: string })[];
  } | null;
}

/** 市の「請願等審議結果」の目次 */
export const HITACHI_PETITION_SOURCE_URL =
  "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/index.html";

/** 市のページの表の順（会期の新しい順、会期の中は表の上から） */
export const HITACHI_PETITIONS: readonly HitachiPetition[] = [
  {
    id: "hitachi-r8-1-teirei-1",
    sessionLabel: "令和8年第1回定例会",
    session: "hitachi-r8-1-teirei",
    receivedOn: null,
    number: 1,
    kind: "陳情",
    title:
      "「日立市ホームページにおける請願・陳情提出者の個人情報公開運用の見直し」に関する陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/239/2026032401_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1019239.html",
    sourceUpdated: "令和8年3月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r8-1-teirei-2",
    sessionLabel: "令和8年第1回定例会",
    session: "hitachi-r8-1-teirei",
    receivedOn: null,
    number: 2,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」の採択を求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/239/002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1019239.html",
    sourceUpdated: "令和8年3月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r7-3-teirei-1",
    sessionLabel: "令和7年第3回定例会",
    session: "hitachi-r7-3-teirei",
    receivedOn: "令和7年8月21日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/967/20250929_0005.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1015967.html",
    sourceUpdated: "令和7年9月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r7-2-teirei-1",
    sessionLabel: "令和7年第2回定例会",
    session: "hitachi-r7-2-teirei",
    receivedOn: "令和7年6月26日",
    number: null,
    kind: "請願",
    title:
      "脳脊髄液減少(漏出)症医療改善を求める意見書を国及び茨城県に提出することを求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/967/20250626_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1015967.html",
    sourceUpdated: "令和7年9月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r7-2-teirei-2",
    sessionLabel: "令和7年第2回定例会",
    session: "hitachi-r7-2-teirei",
    receivedOn: "令和7年6月26日",
    number: null,
    kind: "請願",
    title:
      "「就学前の教育・保育施設、小中学校、高校、特別支援学校、福祉施設における救急搬送の選定療養費徴収の中止を求める意見書」を茨城県に提出することを求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/967/20250626_0003.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1015967.html",
    sourceUpdated: "令和7年9月30日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 235,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1016330/1016981.html",
      yes: [
        {
          name: "伊藤智毅",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "赤津光司",
          faction: "日立市政クラブ",
        },
        {
          name: "岡部真二",
          faction: "日立市政クラブ",
        },
        {
          name: "磯野敦",
          faction: "日立市政クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "高橋央",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "永山堯康",
          faction: "無会派",
        },
        {
          name: "石川香",
          faction: "無会派",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r7-2-teirei-3",
    sessionLabel: "令和7年第2回定例会",
    session: "hitachi-r7-2-teirei",
    receivedOn: "令和7年6月26日",
    number: null,
    kind: "請願",
    title:
      "「核兵器禁止条約に署名、批准することを求める意見書」を国に提出することを求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/967/20250626_0004.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1015967.html",
    sourceUpdated: "令和7年9月30日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 235,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1016330/1016981.html",
      yes: [
        {
          name: "伊藤智毅",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "石川香",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "赤津光司",
          faction: "日立市政クラブ",
        },
        {
          name: "岡部真二",
          faction: "日立市政クラブ",
        },
        {
          name: "磯野敦",
          faction: "日立市政クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "高橋央",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "永山堯康",
          faction: "無会派",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r7-1-teirei-1",
    sessionLabel: "令和7年第1回定例会",
    session: "hitachi-r7-1-teirei",
    receivedOn: "令和7年3月7日",
    number: null,
    kind: "請願",
    title:
      "「最低賃金の大幅な引き上げと中小企業支援策の拡充を求める意見書」の採択を求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/967/20250307_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1015967.html",
    sourceUpdated: "令和7年9月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-4-teirei-1",
    sessionLabel: "令和6年第4回定例会",
    session: "hitachi-r6-4-teirei",
    receivedOn: "令和6年12月5日",
    number: null,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/20241219_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-3-teirei-1",
    sessionLabel: "令和6年第3回定例会",
    session: "hitachi-r6-3-teirei",
    receivedOn: "令和6年8月20日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/20240930_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-3-teirei-2",
    sessionLabel: "令和6年第3回定例会",
    session: "hitachi-r6-3-teirei",
    receivedOn: "令和6年9月2日",
    number: null,
    kind: "請願",
    title:
      "医薬品や医療機器の安定供給確保並びにイノベーション推進に係る意見書採択を求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/20240930_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-2-teirei-1",
    sessionLabel: "令和6年第2回定例会",
    session: "hitachi-r6-2-teirei",
    receivedOn: "令和6年6月6日",
    number: null,
    kind: "陳情",
    title: "健康保険証の存続を求める意見書を国に提出することを求める陳情書",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/20240606_0005.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-1-teirei-1",
    sessionLabel: "令和6年第1回定例会",
    session: "hitachi-r6-1-teirei",
    receivedOn: "令和6年3月4日",
    number: null,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/202403_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-1-teirei-2",
    sessionLabel: "令和6年第1回定例会",
    session: "hitachi-r6-1-teirei",
    receivedOn: "令和6年3月8日",
    number: null,
    kind: "陳情",
    title: "坂本中学校・久慈中学校学校統合に伴う学校名選定に関する陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/202403_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-1-teirei-3",
    sessionLabel: "令和6年第1回定例会",
    session: "hitachi-r6-1-teirei",
    receivedOn: "令和6年3月8日",
    number: null,
    kind: "陳情",
    title: "日立市立「松風中学校」の新校名反対の陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/202403_0003.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r6-1-teirei-4",
    sessionLabel: "令和6年第1回定例会",
    session: "hitachi-r6-1-teirei",
    receivedOn: "令和6年3月8日",
    number: null,
    kind: "陳情",
    title: "再編による学校名を久慈中学校とする陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/933/202403_0004.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1011933.html",
    sourceUpdated: "令和6年12月20日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r5-3-teirei-1",
    sessionLabel: "令和5年第3回定例会",
    session: "hitachi-r5-3-teirei",
    receivedOn: "令和5年9月6日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/706/202309_0005.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003706.html",
    sourceUpdated: "令和6年5月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r5-2-teirei-1",
    sessionLabel: "令和5年第2回定例会",
    session: "hitachi-r5-2-teirei",
    receivedOn: "令和5年6月13日",
    number: null,
    kind: "請願",
    title: "インボイス制度実施延期を求める意見書を国に提出する事を求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/706/202306_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003706.html",
    sourceUpdated: "令和6年5月30日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 227,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009866/1007822.html",
      yes: [
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "赤津光司",
          faction: "日立市政クラブ",
        },
        {
          name: "岡部真二",
          faction: "日立市政クラブ",
        },
        {
          name: "磯野敦",
          faction: "日立市政クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "高橋央",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "永山堯康",
          faction: "無会派",
        },
        {
          name: "伊藤智毅",
          faction: "無会派",
        },
        {
          name: "石川香",
          faction: "無会派",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r5-2-teirei-2",
    sessionLabel: "令和5年第2回定例会",
    session: "hitachi-r5-2-teirei",
    receivedOn: "令和5年6月14日",
    number: null,
    kind: "陳情",
    title: "教科書採択の改善を求める陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/706/202306_0003.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003706.html",
    sourceUpdated: "令和6年5月30日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 227,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009866/1007822.html",
      yes: [
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "赤津光司",
          faction: "日立市政クラブ",
        },
        {
          name: "岡部真二",
          faction: "日立市政クラブ",
        },
        {
          name: "磯野敦",
          faction: "日立市政クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "高橋央",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "永山堯康",
          faction: "無会派",
        },
        {
          name: "伊藤智毅",
          faction: "無会派",
        },
        {
          name: "石川香",
          faction: "無会派",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r5-2-teirei-3",
    sessionLabel: "令和5年第2回定例会",
    session: "hitachi-r5-2-teirei",
    receivedOn: "令和5年6月14日",
    number: null,
    kind: "陳情",
    title: "介護保険制度の改善を求める陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/706/202306_0004.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003706.html",
    sourceUpdated: "令和6年5月30日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 227,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009866/1007822.html",
      yes: [
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "赤津光司",
          faction: "日立市政クラブ",
        },
        {
          name: "岡部真二",
          faction: "日立市政クラブ",
        },
        {
          name: "磯野敦",
          faction: "日立市政クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "高橋央",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "永山堯康",
          faction: "無会派",
        },
        {
          name: "伊藤智毅",
          faction: "無会派",
        },
        {
          name: "石川香",
          faction: "無会派",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r5-1-teirei-1",
    sessionLabel: "令和5年第1回定例会",
    session: "hitachi-r5-1-teirei",
    receivedOn: "令和5年2月27日",
    number: null,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/706/202303_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003706.html",
    sourceUpdated: "令和6年5月30日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-4-teirei-1",
    sessionLabel: "令和4年第4回定例会",
    session: "hitachi-r4-4-teirei",
    receivedOn: "令和4年12月2日",
    number: null,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/202212_0007.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-3-teirei-1",
    sessionLabel: "令和4年第3回定例会",
    session: "hitachi-r4-3-teirei",
    receivedOn: "令和4年9月2日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/2022_9_0006.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-2-teirei-1",
    sessionLabel: "令和4年第2回定例会",
    session: "hitachi-r4-2-teirei",
    receivedOn: "令和4年5月9日",
    number: null,
    kind: "陳情",
    title: "バス運行に関する陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/2022_6_0003.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-2-teirei-2",
    sessionLabel: "令和4年第2回定例会",
    session: "hitachi-r4-2-teirei",
    receivedOn: "令和4年6月1日",
    number: null,
    kind: "陳情",
    title: "日立駅東跨線人道橋存続に関する陳情",
    result: "趣旨採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/2022_6_0004.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-2-teirei-3",
    sessionLabel: "令和4年第2回定例会",
    session: "hitachi-r4-2-teirei",
    receivedOn: "令和4年6月3日",
    number: null,
    kind: "陳情",
    title: "茨城県関与の新産業廃棄物最終処分場基本計画の撤回を求める陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/2022_6_0005.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-1-teirei-1",
    sessionLabel: "令和4年第1回定例会",
    session: "hitachi-r4-1-teirei",
    receivedOn: "令和4年2月15日",
    number: null,
    kind: "陳情",
    title: "バス路線新設に関する陳情",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/202203_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r4-1-teirei-2",
    sessionLabel: "令和4年第1回定例会",
    session: "hitachi-r4-1-teirei",
    receivedOn: "令和4年2月21日",
    number: null,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/710/202203_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003710.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r2-4-teirei-1",
    sessionLabel: "令和2年第4回定例会",
    session: "hitachi-r2-4-teirei",
    receivedOn: "令和2年9月4日",
    number: null,
    kind: "請願",
    title:
      "新産業廃棄物最終処分場整備候補地を撤回し、自然環境、生活環境、道路交通の安全を守ることを求める請願",
    result: "継続審査",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/718/202009_0001.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r2-4-teirei-2",
    sessionLabel: "令和2年第4回定例会",
    session: "hitachi-r2-4-teirei",
    receivedOn: "令和2年11月17日",
    number: null,
    kind: "請願",
    title: "少人数学級の実現を求める請願",
    result: "不採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/718/202012_0002.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 216,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003760.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r2-4-teirei-3",
    sessionLabel: "令和2年第4回定例会",
    session: "hitachi-r2-4-teirei",
    receivedOn: "令和2年12月3日",
    number: null,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/718/202012_0003.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 216,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003760.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r2-4-teirei-4",
    sessionLabel: "令和2年第4回定例会",
    session: "hitachi-r2-4-teirei",
    receivedOn: "令和2年12月4日",
    number: null,
    kind: "請願",
    title: "諏訪地区への県営巨大産業廃棄物最終処分場の建設に関する請願",
    result: "継続審査",
    documentUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/718/202012_0004.pdf",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r2-3-teirei-1",
    sessionLabel: "令和2年第3回定例会",
    session: "hitachi-r2-3-teirei",
    receivedOn: "令和2年8月19日",
    number: null,
    kind: "陳情",
    title: "西成沢町3丁目付近における鮎川河川水害等に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 215,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003761.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r2-3-teirei-2",
    sessionLabel: "令和2年第3回定例会",
    session: "hitachi-r2-3-teirei",
    receivedOn: "令和2年8月27日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 215,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003761.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r2-3-teirei-3",
    sessionLabel: "令和2年第3回定例会",
    session: "hitachi-r2-3-teirei",
    receivedOn: "令和2年9月1日",
    number: null,
    kind: "請願",
    title:
      "自家増殖を原則禁止とする種苗法「改正」の取りやめを求める意見書提出を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 215,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003761.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r2-3-teirei-4",
    sessionLabel: "令和2年第3回定例会",
    session: "hitachi-r2-3-teirei",
    receivedOn: "令和2年9月4日",
    number: null,
    kind: "請願",
    title:
      "新産業廃棄物最終処分場整備候補地を撤回し、自然環境、生活環境、道路交通の安全を守ることを求める請願",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-r2-2-teirei-1",
    sessionLabel: "令和2年第2回定例会",
    session: "hitachi-r2-2-teirei",
    receivedOn: "令和2年5月25日",
    number: null,
    kind: "陳情",
    title:
      "国に対し、「刑事訴訟法の再審規定（再審法）の改正を求める意見書」の提出を求める陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 214,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003762.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r2-1-teirei-1",
    sessionLabel: "令和2年第1回定例会",
    session: "hitachi-r2-1-teirei",
    receivedOn: "令和2年2月26日",
    number: null,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1003718.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 213,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009869/1003763.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r1-4-teirei-1",
    sessionLabel: "令和元年第4回定例会",
    session: "hitachi-r1-4-teirei",
    receivedOn: "令和元年11月20日",
    number: null,
    kind: "陳情",
    title: "鮎川河川水害等に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 212,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003764.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r1-4-teirei-2",
    sessionLabel: "令和元年第4回定例会",
    session: "hitachi-r1-4-teirei",
    receivedOn: "令和元年12月4日",
    number: null,
    kind: "陳情",
    title: "津波・洪水災害における一時避難場所（タワー等）の新設に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 212,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003764.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r1-4-teirei-3",
    sessionLabel: "令和元年第4回定例会",
    session: "hitachi-r1-4-teirei",
    receivedOn: "令和元年12月5日",
    number: null,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 212,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003764.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r1-3-teirei-1",
    sessionLabel: "令和元年第3回定例会",
    session: "hitachi-r1-3-teirei",
    receivedOn: "令和元年8月29日",
    number: null,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 211,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003765.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-h31-1-teirei-1",
    sessionLabel: "平成31年第1回定例会",
    session: "hitachi-h31-1-teirei",
    receivedOn: "平成30年11月13日",
    number: null,
    kind: "陳情",
    title:
      "議会として、「医師養成定員を減らす政府方針の見直しを求める意見書」を国に提出することを求める陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-h31-1-teirei-2",
    sessionLabel: "平成31年第1回定例会",
    session: "hitachi-h31-1-teirei",
    receivedOn: "平成31年2月21日",
    number: null,
    kind: "請願",
    title: "後期高齢者の医療費自己負担2割への引き上げに反対する請願",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: null,
  },
  {
    id: "hitachi-h31-1-teirei-3",
    sessionLabel: "平成31年第1回定例会",
    session: "hitachi-h31-1-teirei",
    receivedOn: "平成31年2月22日",
    number: null,
    kind: "陳情",
    title:
      "日立市における児童・生徒のむし歯予防の推進のため学校でのフッ化物洗口の集団的実施を推奨することに関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 208,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003768.html",
      yes: [
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "塚田明人",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "大庭弘美",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "茅根茂彦",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "井上清",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "薄井五月",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "大曽根勝正",
          faction: "無会派",
        },
      ],
      no: [],
      others: [
        {
          name: "添田絹代",
          faction: "公明党",
          mark: "欠",
        },
      ],
    },
  },
  {
    id: "hitachi-h31-1-teirei-4",
    sessionLabel: "平成31年第1回定例会",
    session: "hitachi-h31-1-teirei",
    receivedOn: "平成31年3月6日",
    number: null,
    kind: "陳情",
    title: "消費税増税10％引き上げ中止を求める意見書提出の陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/seigan_chinjo/1003705/1020961/1003721.html",
    sourceUpdated: "令和6年1月24日",
    sourceKind: "city",
    committee: null,
    vote: {
      issue: 208,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009870/1003768.html",
      yes: [
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "大曽根勝正",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "塚田明人",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "大庭弘美",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "茅根茂彦",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "井上清",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "薄井五月",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
      ],
      others: [
        {
          name: "添田絹代",
          faction: "公明党",
          mark: "欠",
        },
      ],
    },
  },
  {
    id: "hitachi-h26-1-teirei-1",
    sessionLabel: "平成26年第1回定例会",
    session: "hitachi-h26-1-teirei",
    receivedOn: null,
    number: 3,
    kind: "請願",
    title:
      "要援護者を含む避難計画ができていない中での東海第二原子力発電所の安全審査申請は認めないことを求める意見書の提出を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1126",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-1-teirei-2",
    sessionLabel: "平成26年第1回定例会",
    session: "hitachi-h26-1-teirei",
    receivedOn: null,
    number: 2,
    kind: "陳情",
    title: "要支援者を介護予防給付から切り離すことに反対の陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1126",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-1-teirei-3",
    sessionLabel: "平成26年第1回定例会",
    session: "hitachi-h26-1-teirei",
    receivedOn: null,
    number: 1,
    kind: "陳情",
    title: "日立市庁舎建設計画の凍結を求める陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1126",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新庁舎建設特別委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-2-teirei-1",
    sessionLabel: "平成26年第2回定例会",
    session: "hitachi-h26-2-teirei",
    receivedOn: null,
    number: 4,
    kind: "陳情",
    title: "議会に首都直下地震・原子力対策特別委員会等の設置を求める陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1138",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-2-teirei-2",
    sessionLabel: "平成26年第2回定例会",
    session: "hitachi-h26-2-teirei",
    receivedOn: null,
    number: 5,
    kind: "陳情",
    title:
      "規制改革会議農業ワーキング・グループ「農業改革に関する意見」に関する陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1138",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-2-teirei-3",
    sessionLabel: "平成26年第2回定例会",
    session: "hitachi-h26-2-teirei",
    receivedOn: null,
    number: 6,
    kind: "陳情",
    title:
      "「労働者保護ルールの現行制度の維持・改善を求める意見書の採択」に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1138",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-3-teirei-1",
    sessionLabel: "平成26年第3回定例会",
    session: "hitachi-h26-3-teirei",
    receivedOn: null,
    number: 8,
    kind: "請願",
    title: "教育予算の拡充を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1150",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-3-teirei-2",
    sessionLabel: "平成26年第3回定例会",
    session: "hitachi-h26-3-teirei",
    receivedOn: null,
    number: 9,
    kind: "陳情",
    title: "手話言語法の制定を求める意見書の提出を求める陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1150",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-3-teirei-3",
    sessionLabel: "平成26年第3回定例会",
    session: "hitachi-h26-3-teirei",
    receivedOn: null,
    number: 7,
    kind: "陳情",
    title: "新庁舎建設計画の凍結決議に関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1150",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新庁舎建設特別委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-4-teirei-1",
    sessionLabel: "平成26年第4回定例会",
    session: "hitachi-h26-4-teirei",
    receivedOn: null,
    number: 11,
    kind: "請願",
    title: "米価暴落に対し実効性ある緊急対策を求める意見書の提出に関する請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1162",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h26-4-teirei-2",
    sessionLabel: "平成26年第4回定例会",
    session: "hitachi-h26-4-teirei",
    receivedOn: null,
    number: 10,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1162",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-2-teirei-1",
    sessionLabel: "平成27年第2回定例会",
    session: "hitachi-h27-2-teirei",
    receivedOn: "平成27年6月8日",
    number: 2,
    kind: "陳情",
    title:
      "戦争につながる安全保障関連２法案（国際平和支援法案、平和安全法制整備法案）の廃案を求める意見書採択についての陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1189",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-2-teirei-2",
    sessionLabel: "平成27年第2回定例会",
    session: "hitachi-h27-2-teirei",
    receivedOn: "平成27年6月10日",
    number: 3,
    kind: "陳情",
    title:
      "年金積立金の専ら被保険者の利益のための安全かつ確実な運用に関する意見書の採択を求める陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1189",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-2-teirei-3",
    sessionLabel: "平成27年第2回定例会",
    session: "hitachi-h27-2-teirei",
    receivedOn: "平成27年5月25日",
    number: 1,
    kind: "陳情",
    title: "気象事業の整備拡充を求める意見書提出に関わる陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1189",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "環境建設委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-3-teirei-1",
    sessionLabel: "平成27年第3回定例会",
    session: "hitachi-h27-3-teirei",
    receivedOn: "平成27年8月24日",
    number: 4,
    kind: "請願",
    title:
      "「県立学校の存続と高校の少人数学級実現を求める意見書提出」に関する請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1202",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-3-teirei-2",
    sessionLabel: "平成27年第3回定例会",
    session: "hitachi-h27-3-teirei",
    receivedOn: "平成27年8月28日",
    number: 5,
    kind: "請願",
    title: "教育予算の拡充を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1202",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-3-teirei-3",
    sessionLabel: "平成27年第3回定例会",
    session: "hitachi-h27-3-teirei",
    receivedOn: "平成27年9月4日",
    number: 6,
    kind: "陳情",
    title: "「青少年健全育成基本法の制定」を求める意見書提出に関する陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1202",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "環境建設委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-4-teirei-1",
    sessionLabel: "平成27年第4回定例会",
    session: "hitachi-h27-4-teirei",
    receivedOn: "平成27年11月26日",
    number: 7,
    kind: "請願",
    title: "所得税法第５６条廃止を求める意見書採択に関する請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1215",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-4-teirei-2",
    sessionLabel: "平成27年第4回定例会",
    session: "hitachi-h27-4-teirei",
    receivedOn: "平成27年12月4日",
    number: 9,
    kind: "請願",
    title: "子どもの甲状腺超音波検査の実施を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1215",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-4-teirei-3",
    sessionLabel: "平成27年第4回定例会",
    session: "hitachi-h27-4-teirei",
    receivedOn: "平成27年12月3日",
    number: 8,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1215",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h27-4-teirei-4",
    sessionLabel: "平成27年第4回定例会",
    session: "hitachi-h27-4-teirei",
    receivedOn: "平成27年9月4日",
    number: 6,
    kind: "陳情",
    title: "「青少年健全育成基本法の制定」を求める意見書提出に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1215",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "環境建設委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-1-teirei-1",
    sessionLabel: "平成28年第1回定例会",
    session: "hitachi-h28-1-teirei",
    receivedOn: "平成28年2月29日",
    number: 1,
    kind: "請願",
    title: "ＴＰＰ協定を国会で批准しないことを求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1230",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-3-teirei-1",
    sessionLabel: "平成28年第3回定例会",
    session: "hitachi-h28-3-teirei",
    receivedOn: "平成28年9月1日",
    number: 3,
    kind: "陳情",
    title: "東海第二原子力発電所における安全協定の見直しに関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1256",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-3-teirei-2",
    sessionLabel: "平成28年第3回定例会",
    session: "hitachi-h28-3-teirei",
    receivedOn: "平成28年9月1日",
    number: 2,
    kind: "請願",
    title: "教育予算の拡充を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1256",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-1",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年11月17日",
    number: 4,
    kind: "請願",
    title: "所得税法第５６条廃止を求める意見書採択に関する請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-2",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年11月17日",
    number: 5,
    kind: "請願",
    title:
      "「後期高齢者の保険料軽減特例の継続を求める意見書」の提出を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-3",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年11月22日",
    number: 6,
    kind: "請願",
    title:
      "「高額療養費」「後期高齢者の窓口負担」の見直しにあたり、現行制度の継続を求める意見書の採択を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-4",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年12月1日",
    number: 8,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-5",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年12月2日",
    number: 9,
    kind: "請願",
    title: "奨学金制度の改善と教育費負担の軽減に関する意見書の採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h28-4-teirei-6",
    sessionLabel: "平成28年第4回定例会",
    session: "hitachi-h28-4-teirei",
    receivedOn: "平成28年11月28日",
    number: 7,
    kind: "陳情",
    title: "南部地区に火葬場を整備することに関しての陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1269",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "環境建設委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-1-teirei-1",
    sessionLabel: "平成29年第1回定例会",
    session: "hitachi-h29-1-teirei",
    receivedOn: "平成29年2月27日",
    number: 1,
    kind: "陳情",
    title:
      "「茨城県厚生農業協同組合連合会に対し、地域医療を担う公的医療機関の開設者として、責任ある運営をするよう要請すること」を求める意見書の提出に関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1284",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-1-teirei-2",
    sessionLabel: "平成29年第1回定例会",
    session: "hitachi-h29-1-teirei",
    receivedOn: "平成28年11月28日",
    number: 7,
    kind: "陳情",
    title: "南部地区に火葬場を整備することに関しての陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1284",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "環境建設委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-2-teirei-1",
    sessionLabel: "平成29年第2回定例会",
    session: "hitachi-h29-2-teirei",
    receivedOn: "平成29年6月1日",
    number: 2,
    kind: "請願",
    title: "若い人も高齢者も安心できる年金制度を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1297",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-2-teirei-2",
    sessionLabel: "平成29年第2回定例会",
    session: "hitachi-h29-2-teirei",
    receivedOn: "平成29年6月5日",
    number: 3,
    kind: "請願",
    title:
      "障害児者の生きる基盤となる「暮らしの場」の早急な整備を求める意見書を内閣総理大臣等に提出することを求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1297",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-2-teirei-3",
    sessionLabel: "平成29年第2回定例会",
    session: "hitachi-h29-2-teirei",
    receivedOn: "平成29年6月8日",
    number: 4,
    kind: "陳情",
    title: "精神障害者に対する公共交通運賃割引制度の適用を求める陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1297",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-3-teirei-1",
    sessionLabel: "平成29年第3回定例会",
    session: "hitachi-h29-3-teirei",
    receivedOn: "平成29年9月7日",
    number: 5,
    kind: "請願",
    title: "教育予算の拡充を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1310",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h29-4-teirei-1",
    sessionLabel: "平成29年第4回定例会",
    session: "hitachi-h29-4-teirei",
    receivedOn: "平成29年12月7日",
    number: 6,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1323",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h30-3-teirei-1",
    sessionLabel: "平成30年第3回定例会",
    session: "hitachi-h30-3-teirei",
    receivedOn: "平成30年9月5日",
    number: 1,
    kind: "陳情",
    title: "東海第二原子力発電所の２０年運転延長・再稼働に関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1364",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: {
      issue: 206,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009872/1003770.html",
      yes: [
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "大曽根勝正",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "塚田明人",
          faction: "民主クラブ",
        },
        {
          name: "髙安博明",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "大庭弘美",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "茅根茂彦",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "井上清",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "薄井五月",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-h30-3-teirei-2",
    sessionLabel: "平成30年第3回定例会",
    session: "hitachi-h30-3-teirei",
    receivedOn: "平成30年9月6日",
    number: 2,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1364",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: {
      issue: 206,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009872/1003770.html",
      yes: [
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "塚田明人",
          faction: "民主クラブ",
        },
        {
          name: "髙安博明",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "大庭弘美",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "茅根茂彦",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "井上清",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "薄井五月",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "大曽根勝正",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-h30-4-teirei-1",
    sessionLabel: "平成30年第4回定例会",
    session: "hitachi-h30-4-teirei",
    receivedOn: "平成30年11月13日",
    number: 3,
    kind: "陳情",
    title:
      "議会として、「医師養成定員を減らす政府方針の見直しを求める意見書」を国に提出することを求める陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1377",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-h30-4-teirei-2",
    sessionLabel: "平成30年第4回定例会",
    session: "hitachi-h30-4-teirei",
    receivedOn: "平成30年12月6日",
    number: 4,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1377",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: {
      issue: 207,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1020965/1009872/1003769.html",
      yes: [
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "塚田明人",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "大庭弘美",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "茅根茂彦",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "井上清",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "薄井五月",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
        {
          name: "大曽根勝正",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r3-1-teirei-1",
    sessionLabel: "令和3年第1回定例会",
    session: "hitachi-r3-1-teirei",
    receivedOn: "令和3年3月1日",
    number: 2,
    kind: "請願",
    title:
      "「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1482",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: {
      issue: 217,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003759.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-1-teirei-2",
    sessionLabel: "令和3年第1回定例会",
    session: "hitachi-r3-1-teirei",
    receivedOn: "令和3年2月10日",
    number: 1,
    kind: "陳情",
    title: "日立市南部地区へのスポーツ広場等の整備に関する陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1482",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: {
      issue: 217,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003759.html",
      yes: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "蛭田三雄",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [],
      others: [],
    },
  },
  {
    id: "hitachi-r3-1-teirei-3",
    sessionLabel: "令和3年第1回定例会",
    session: "hitachi-r3-1-teirei",
    receivedOn: "令和2年9月4日",
    number: 6,
    kind: "請願",
    title:
      "新産業廃棄物最終処分場整備候補地を撤回し、自然環境、生活環境、道路交通の安全を守ることを求める請願",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1482",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: null,
  },
  {
    id: "hitachi-r3-1-teirei-4",
    sessionLabel: "令和3年第1回定例会",
    session: "hitachi-r3-1-teirei",
    receivedOn: "令和2年12月4日",
    number: 9,
    kind: "請願",
    title: "諏訪地区への県営巨大産業廃棄物最終処分場の建設に関する請願",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1482",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: null,
  },
  {
    id: "hitachi-r3-1-teirei-5",
    sessionLabel: "令和3年第1回定例会",
    session: "hitachi-r3-1-teirei",
    receivedOn: "令和3年3月5日",
    number: 3,
    kind: "陳情",
    title:
      "２０２１年２月１５日開催の日立市議会新産業廃棄物最終処分場整備調査特別委員会に茨城県が提出した「新産業廃棄物最終処分場整備に向けた課題への対応策について（令和３年２月、茨城県）」の取り扱いに関する陳情",
    result: "継続審査",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1482",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: null,
  },
  {
    id: "hitachi-r3-2-teirei-1",
    sessionLabel: "令和3年第2回定例会",
    session: "hitachi-r3-2-teirei",
    receivedOn: "令和3年6月11日",
    number: 4,
    kind: "請願",
    title:
      "安全・安心の医療・介護の実現と国民のいのちと健康を守るための意見書提出を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1490",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: {
      issue: 218,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003758.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-2-teirei-2",
    sessionLabel: "令和3年第2回定例会",
    session: "hitachi-r3-2-teirei",
    receivedOn: "令和2年9月4日",
    number: 6,
    kind: "請願",
    title:
      "新産業廃棄物最終処分場整備候補地を撤回し、自然環境、生活環境、道路交通の安全を守ることを求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1490",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: {
      issue: 218,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003758.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-2-teirei-3",
    sessionLabel: "令和3年第2回定例会",
    session: "hitachi-r3-2-teirei",
    receivedOn: "令和2年12月4日",
    number: 9,
    kind: "請願",
    title: "諏訪地区への県営巨大産業廃棄物最終処分場の建設に関する請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1490",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: {
      issue: 218,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003758.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-2-teirei-4",
    sessionLabel: "令和3年第2回定例会",
    session: "hitachi-r3-2-teirei",
    receivedOn: "令和3年3月5日",
    number: 3,
    kind: "陳情",
    title:
      "２０２１年２月１５日開催の日立市議会新産業廃棄物最終処分場整備調査特別委員会に茨城県が提出した「新産業廃棄物最終処分場整備に向けた課題への対応策について（令和３年２月、茨城県）」の取り扱いに関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1490",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: {
      issue: 218,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003758.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-2-teirei-5",
    sessionLabel: "令和3年第2回定例会",
    session: "hitachi-r3-2-teirei",
    receivedOn: "令和3年6月11日",
    number: 5,
    kind: "陳情",
    title:
      "２０２１年３月１７日から同年６月４日迄に茨城県が日立市議会新産業廃棄物最終処分場整備調査特別委員会に提出した諸資料の取り扱いに関する陳情",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1490",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "新産業廃棄物最終処分場整備調査特別委員会",
    vote: {
      issue: 218,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003758.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-3-teirei-1",
    sessionLabel: "令和3年第3回定例会",
    session: "hitachi-r3-3-teirei",
    receivedOn: "令和3年9月2日",
    number: 6,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1500",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-r3-4-teirei-1",
    sessionLabel: "令和3年第4回定例会",
    session: "hitachi-r3-4-teirei",
    receivedOn: "令和3年12月3日",
    number: 8,
    kind: "請願",
    title: "コロナ禍による米価下落の対策を求める意見書採択を求める請願",
    result: "不採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1510",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "総務産業委員会",
    vote: {
      issue: 220,
      issueUrl:
        "https://www.city.hitachi.lg.jp/gikai/koho_kocho/1003750/1009868/1003756.html",
      yes: [
        {
          name: "千葉達夫",
          faction: "無会派",
        },
        {
          name: "小林真美子",
          faction: "無会派",
        },
      ],
      no: [
        {
          name: "藤森結花",
          faction: "日立市政クラブ",
        },
        {
          name: "杉本和子",
          faction: "日立市政クラブ",
        },
        {
          name: "照山晃央",
          faction: "日立市政クラブ",
        },
        {
          name: "瀬谷幸伸",
          faction: "日立市政クラブ",
        },
        {
          name: "今野幸樹",
          faction: "日立市政クラブ",
        },
        {
          name: "飛田謙一",
          faction: "日立市政クラブ",
        },
        {
          name: "佐藤三夫",
          faction: "日立市政クラブ",
        },
        {
          name: "堀江紀和",
          faction: "民主クラブ",
        },
        {
          name: "豊田茂",
          faction: "民主クラブ",
        },
        {
          name: "助川悟",
          faction: "民主クラブ",
        },
        {
          name: "粕谷圭",
          faction: "民主クラブ",
        },
        {
          name: "白石敦",
          faction: "民主クラブ",
        },
        {
          name: "吉田修一",
          faction: "民主クラブ",
        },
        {
          name: "伊藤健也",
          faction: "民主クラブ",
        },
        {
          name: "青木俊一",
          faction: "民主クラブ",
        },
        {
          name: "添田絹代",
          faction: "公明党",
        },
        {
          name: "篠田砂江子",
          faction: "公明党",
        },
        {
          name: "下山田幹子",
          faction: "公明党",
        },
        {
          name: "三代勝也",
          faction: "公明党",
        },
        {
          name: "舘野清道",
          faction: "公明党",
        },
        {
          name: "石井仁志",
          faction: "ひたち未来",
        },
        {
          name: "伊藤智毅",
          faction: "ひたち未来",
        },
        {
          name: "白土仙三郎",
          faction: "ひたち未来",
        },
        {
          name: "永山堯康",
          faction: "ひたち未来",
        },
      ],
      others: [],
    },
  },
  {
    id: "hitachi-r3-4-teirei-2",
    sessionLabel: "令和3年第4回定例会",
    session: "hitachi-r3-4-teirei",
    receivedOn: "令和3年12月1日",
    number: 7,
    kind: "陳情",
    title: "私学の保護者負担軽減と教育条件改善のための陳情",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1510",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
  {
    id: "hitachi-r8-3-teirei-1",
    sessionLabel: "令和8年第3回定例会",
    session: "hitachi-r8-3-teirei",
    receivedOn: "令和8年8月31日",
    number: 3,
    kind: "請願",
    title:
      "教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    result: "採択",
    documentUrl: null,
    sourceUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9322474?Template=doc-all-frame&VoiceType=all&DocumentID=1714",
    sourceUpdated: null,
    sourceKind: "minutes",
    committee: "教育福祉委員会",
    vote: null,
  },
];
