/**
 * 【自動生成】手で編集しないでください。
 * 生成コマンド: pnpm --filter @mirai-gikai/seed hitachi:scrape-questions
 * 出典: 日立市公式ウェブサイト「定例会の一般質問・会派代表質問」 https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/index.html
 *       （発言順序・質問者・質問方式・会派名・発言通告一覧）
 *       日立市議会映像配信 https://hitachi-city.stream.jfit.co.jp/ （質問項目・質問内容・録画・質問した日）
 *       平成26年第2回〜平成30年第4回定例会は市の表が無いので、録画のサイトの並びを
 *       日立市議会会議録 https://www.city.hitachi.ibaraki.dbsr.jp/index.php/ の発言の順と照らし、質問方式は会議録で議長が言った方式を写した
 *       平成26年第1回定例会は録画も無いので、質問者・質問日・質問方式は会議録から、
 *       質問事項は一般質問が会議録で議員が読み上げた題、会派代表質問が日立市議会だより第187集の「全質問項目」から写した
 * 一般質問 501件・会派代表質問 48件（51会期）、2026-12-16 取得
 * 平成26〜30年の分は hitachi-general-questions-h26-h30.ts にある
 */

import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { HITACHI_GENERAL_QUESTIONS_H26_H30 } from "./hitachi-general-questions-h26-h30";

/** 平成31年第1回定例会から（市の表がある会期） */
const FROM_H31: readonly GeneralQuestionRecord[] = [
  {
    id: "hitachi-r8-4-teirei-1",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 1,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域におけるスポーツ活動の環境維持・充実について",
      "ＥＳＣＯ事業を活用した道路照明や公園照明のＬＥＤ化について",
    ],
    outline: [
      {
        title: "地域におけるスポーツ活動の環境維持・充実について",
        points: [
          {
            text: "スポーツ需要の把握について",
            subPoints: [],
          },
          {
            text: "需要に応じたスポーツ活動場所の確保について",
            subPoints: [],
          },
          {
            text: "公共施設の有効活用について",
            subPoints: [
              "学校施設開放事業のデジタル化について",
              "地域体育館における利用環境の向上について",
            ],
          },
        ],
      },
      {
        title: "ＥＳＣＯ事業を活用した道路照明や公園照明のＬＥＤ化について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=663",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-2",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 2,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "将来を見据えた健全な財政運営について",
      "市民生活を守る水の安定確保対策について",
      "市職員の働きやすい環境整備と専門人材の確保による組織力の強化について",
    ],
    outline: [
      {
        title: "将来を見据えた健全な財政運営について",
        points: [
          {
            text: "本市の将来負担を見据えた債務管理について",
            subPoints: [],
          },
          {
            text: "事業の検証と見直しによる予算の最適化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民生活を守る水の安定確保対策について",
        points: [
          {
            text: "水道管の漏水・断水事故の未然防止対策について",
            subPoints: [],
          },
          {
            text: "災害時における避難所の生活用水と衛生環境の確保について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "市職員の働きやすい環境整備と専門人材の確保による組織力の強化について",
        points: [
          {
            text: "育休取得を職場で支える職員への評価と応援手当の導入について",
            subPoints: [],
          },
          {
            text: "外部専門人材の活用による行政組織の強化について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=664",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-3",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 3,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "小川市政「共創のまちづくり」の政策評価と課題認識について",
      "常陸大宮市の高レベル放射性廃棄物最終処分場文献調査受入れについて",
      "避難所となる小中学校体育館等への空調設備整備について",
      "日立特別支援学校の整備について",
      "部活動地域展開について",
    ],
    outline: [
      {
        title: "小川市政「共創のまちづくり」の政策評価と課題認識について",
        points: [
          {
            text: "住むまち",
            subPoints: [],
          },
          {
            text: "働くまち",
            subPoints: [],
          },
          {
            text: "楽しむまち",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "常陸大宮市の高レベル放射性廃棄物最終処分場文献調査受入れについて",
        points: [
          {
            text: "市長見解と常陸大宮市長への抗議や説明の申入れ",
            subPoints: [],
          },
        ],
      },
      {
        title: "避難所となる小中学校体育館等への空調設備整備について",
        points: [
          {
            text: "整備率が低い日立市脱出の整備の事業化",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立特別支援学校の整備について",
        points: [
          {
            text: "早期整備の事業化",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動地域展開について",
        points: [
          {
            text: "推進体制の一本化と新設",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=665",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-4",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 4,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "本市の技術職員確保策について",
      "旧十王町から日立市が引き継いだ公共施設等の課題について",
      "元気な高齢者の社会参加と交流支援について",
    ],
    outline: [
      {
        title: "本市の技術職員確保策について",
        points: [
          {
            text: "技術職員確保の現状について",
            subPoints: [],
          },
          {
            text: "大学３年生を対象とした技術職員採用枠の新設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "旧十王町から日立市が引き継いだ公共施設等の課題について",
        points: [
          {
            text: "十王総合健康福祉センターの空調設備の修繕について",
            subPoints: [],
          },
          {
            text: "高萩市斎場（旧高萩十王斎場）について",
            subPoints: [],
          },
        ],
      },
      {
        title: "元気な高齢者の社会参加と交流支援について",
        points: [
          {
            text: "高齢者クラブの協力による見守りについて",
            subPoints: [],
          },
          {
            text: "自治会又は地域サロン等での敬老会開催補助について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=666",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-5",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 5,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "災害時の帰宅困難者対策について",
      "使用済み太陽光パネルのリサイクルについて",
      "電子投票の推進について",
    ],
    outline: [
      {
        title: "災害時の帰宅困難者対策について",
        points: [
          {
            text: "帰宅困難者の受入体制について",
            subPoints: [],
          },
          {
            text: "民間事業者との連携について",
            subPoints: [],
          },
          {
            text: "個人の備えについての啓発活動について",
            subPoints: [],
          },
        ],
      },
      {
        title: "使用済み太陽光パネルのリサイクルについて",
        points: [
          {
            text: "日立市内における太陽光発電事業者への対応状況について",
            subPoints: [],
          },
          {
            text: "使用済み太陽光パネル等のリサイクルに関する考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "電子投票の推進について",
        points: [
          {
            text: "前回の日立市長選挙及び日立市議会議員一般選挙における 開票事務の状況について",
            subPoints: [],
          },
          {
            text: "電子投票の導入について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=667",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-6",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-07",
    dayIndex: 1,
    order: 6,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "審議会等における女性委員の登用促進について",
      "市職員における女性管理職の登用について",
    ],
    outline: [
      {
        title: "審議会等における女性委員の登用促進について",
        points: [
          {
            text: "女性委員の登用に向けたこれまでの取組",
            subPoints: [],
          },
          {
            text: "女性委員の割合が３０％以上の審議会等の割合",
            subPoints: [],
          },
          {
            text: "次期ひたち男女共同参画計画における数値目標の設定",
            subPoints: [],
          },
          {
            text: "数値目標達成に向けた取組の強化",
            subPoints: [],
          },
        ],
      },
      {
        title: "市職員における女性管理職の登用について",
        points: [
          {
            text: "女性職員の部長・次長相当職における現状",
            subPoints: [],
          },
          {
            text: "女性職員の部長・次長相当職への登用に向けた取組",
            subPoints: [],
          },
          {
            text: "女性管理職の登用に向けた取組の経緯",
            subPoints: [],
          },
          {
            text: "女性職員の部長・次長相当職登用について計画への位置付け",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-7",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-08",
    dayIndex: 2,
    order: 7,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["安心してこどもを産み育てられる環境整備について"],
    outline: [
      {
        title: "安心してこどもを産み育てられる環境整備について",
        points: [
          {
            text: "仕事と子育ての両立等を支援する保育の状況について",
            subPoints: [],
          },
          {
            text: "保育士確保に向けた取組状況について",
            subPoints: [],
          },
          {
            text: "こども誰でも通園制度の取組状況について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-8",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-08",
    dayIndex: 2,
    order: 8,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "道の駅日立おさかなセンターの再整備について",
      "日立市ふれあい運動会へのさらなる支援策について",
    ],
    outline: [
      {
        title: "道の駅日立おさかなセンターの再整備について",
        points: [],
      },
      {
        title: "日立市ふれあい運動会へのさらなる支援策について",
        points: [
          {
            text: "参加者促進の取組について",
            subPoints: [],
          },
          {
            text: "協賛制度の導入による運営費の確保について",
            subPoints: [],
          },
          {
            text: "日立市心身障害者通院通所交通費助成の利用対象の拡大について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=671",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-9",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-08",
    dayIndex: 2,
    order: 9,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "安全安心なまちづくりについて",
      "本市の産業振興について",
      "小１プロブレムの解消に向けた取組について",
      "日立南部葬祭場に隣接して火葬場を整備することについて",
    ],
    outline: [
      {
        title: "安全安心なまちづくりについて",
        points: [
          {
            text: "落見川における水災害対策の現状と今後の取組について",
            subPoints: [],
          },
          {
            text: "災害時における日本災害リハビリテーション支援協会（ＪＲＡＴ）・災害派遣福祉チーム（ＤＷＡＴ）の活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "本市の産業振興について",
        points: [
          {
            text: "企業誘致について",
            subPoints: [],
          },
          {
            text: "フュージョンエネルギー関連産業への参入に向けた市内企業支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小１プロブレムの解消に向けた取組について",
        points: [],
      },
      {
        title: "日立南部葬祭場に隣接して火葬場を整備することについて",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=672",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-10",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-08",
    dayIndex: 2,
    order: 10,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "高齢者のヒアリングフレイル対策に向けた取組について",
      "市内中学校制服のデザインの共通化について",
      "「男女共同参画をすすめるつどい」の開催内容の見直しについて",
    ],
    outline: [
      {
        title: "高齢者のヒアリングフレイル対策に向けた取組について",
        points: [
          {
            text: "本市の取組について",
            subPoints: [],
          },
          {
            text: "聞こえの衰えを早期発見するための聴力チェックの導入について",
            subPoints: [],
          },
          {
            text: "聞こえにくさが疑われる高齢者を医療機関につなぐ仕組みづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内中学校制服のデザインの共通化について",
        points: [],
      },
      {
        title: "「男女共同参画をすすめるつどい」の開催内容の見直しについて",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=673",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-4-teirei-11",
    sessionKey: "hitachi-r8-4-teirei",
    sessionName: "令和8年第4回定例会",
    questionDate: "2026-12-08",
    dayIndex: 2,
    order: 11,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "行政ＤＸの推進と人に寄り添う行政サービスの実現について",
      "公共施設の利用実態の分析と有効活用について",
      "安心して暮らせる地域医療体制の構築について",
    ],
    outline: [
      {
        title: "行政ＤＸの推進と人に寄り添う行政サービスの実現について",
        points: [
          {
            text: "行政手続のデジタル化と多様な市民への配慮について",
            subPoints: [],
          },
          {
            text: "行政実務へのＡＩ活用の現状と今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共施設の利用実態の分析と有効活用について",
        points: [
          {
            text: "公共施設の利用実態の把握と分析について",
            subPoints: [],
          },
          {
            text: "公共施設の再編と複合化について",
            subPoints: [],
          },
          {
            text: "市民参加による公共施設の利用環境の改善に向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安心して暮らせる地域医療体制の構築について",
        points: [
          {
            text: "地域医療構想を踏まえた医療提供体制の確保について",
            subPoints: [],
          },
          {
            text: "予防施策の強化について",
            subPoints: [],
          },
          {
            text: "災害時の医療体制について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=674",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20261207_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-1",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 1,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "未来を見据えた久慈地区の活性化について",
      "脱炭素社会の実現と地域価値の向上について",
      "学習障害を含む学習上の困難を抱える児童生徒の把握と適切な支援について",
    ],
    outline: [
      {
        title: "未来を見据えた久慈地区の活性化について",
        points: [
          {
            text: "道の駅日立おさかなセンター周辺地区再整備を契機とした久慈地区の活性化の方向性について",
            subPoints: [],
          },
          {
            text: "久慈地区における交流拠点の整備とにぎわいの創出について",
            subPoints: [],
          },
          {
            text: "久慈地区における交流人口の拡大について",
            subPoints: [],
          },
        ],
      },
      {
        title: "脱炭素社会の実現と地域価値の向上について",
        points: [
          {
            text: "脱炭素化に向けた取組状況と目標達成に向けた課題について",
            subPoints: [],
          },
          {
            text: "脱炭素経営を通じた中小企業の競争力強化について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "学習障害を含む学習上の困難を抱える児童生徒の把握と適切な支援について",
        points: [
          {
            text: "学習上の困難を抱える児童生徒の把握と支援について",
            subPoints: [],
          },
          {
            text: "支援の質の向上について",
            subPoints: [
              "教育的ニーズに応じた支援の在り方について",
              "教職員の専門性の向上について",
              "ＩＣＴやＡＩを活用した支援について",
            ],
          },
          {
            text: "就学に向けた支援について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=649",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-2",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 2,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "障がいのある子どもたちの卒業後を見据えた支援について",
      "若者が挑戦し、活躍できるまちづくりについて",
      "持続可能な行政経営と自主財源の創出について",
    ],
    outline: [
      {
        title: "障がいのある子どもたちの卒業後を見据えた支援について",
        points: [
          {
            text: "生活介護の提供体制の確保について",
            subPoints: [],
          },
        ],
      },
      {
        title: "若者が挑戦し、活躍できるまちづくりについて",
        points: [
          {
            text: "若者支援施策の成果と課題について",
            subPoints: [],
          },
          {
            text: "若者の未来につながる事業展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続可能な行政経営と自主財源の創出について",
        points: [
          {
            text: "行政経営改革の取組の成果について",
            subPoints: [],
          },
          {
            text: "自主財源の創出について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=650",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-3",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 3,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市営住宅の共益費について",
      "学校配備の冷蔵庫の活用について",
      "意思疎通を図るための手話通訳について",
      "骨粗しょう症対策の推進について",
    ],
    outline: [
      {
        title: "市営住宅の共益費について",
        points: [
          {
            text: "現状について",
            subPoints: [],
          },
          {
            text: "行政による共益費の徴収について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校配備の冷蔵庫の活用について",
        points: [
          {
            text: "現状について",
            subPoints: [],
          },
          {
            text: "冷蔵庫を熱中症対策として活用することについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "意思疎通を図るための手話通訳について",
        points: [
          {
            text: "現状について",
            subPoints: [],
          },
          {
            text: "遠隔手話通訳の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "骨粗しょう症対策の推進について",
        points: [
          {
            text: "現在の骨粗しょう症対策について",
            subPoints: [],
          },
          {
            text: "骨粗しょう症検診のさらなる拡充について",
            subPoints: [
              "１８歳以上の女性を検診対象とした検診の再導入について",
              "検診日の拡充について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=651",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-4",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 4,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "公設児童クラブの運営について",
      "市営住宅の管理運営における団地自治会の負担軽減について",
    ],
    outline: [
      {
        title: "公設児童クラブの運営について",
        points: [
          {
            text: "質の高い運営のための職員の雇用体制",
            subPoints: [],
          },
          {
            text: "支援を要する児童への対応に必要な人員体制",
            subPoints: [],
          },
          {
            text: "大学生等との連携による児童の成長支援",
            subPoints: [],
          },
          {
            text: "児童の意見を反映した運営",
            subPoints: [],
          },
          {
            text: "公設児童クラブの利用要件の緩和",
            subPoints: [],
          },
        ],
      },
      {
        title: "市営住宅の管理運営における団地自治会の負担軽減について",
        points: [
          {
            text: "団地自治会による管理業務の実態把握",
            subPoints: [],
          },
          {
            text: "団地自治会の負担軽減を図る取組",
            subPoints: [],
          },
          {
            text: "駐車場使用料の徴収方法",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=652",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-5",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 5,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市政運営の新たな方向性について",
      "次年度予算編成について",
      "最近の災害の教訓から、防災について",
      "特別支援学校について",
      "部活動の地域展開について",
    ],
    outline: [
      {
        title: "市政運営の新たな方向性について",
        points: [
          {
            text: "人口減少時代における「賢く縮む」まちづくり",
            subPoints: [],
          },
          {
            text: "大規模事業検証委員会の設置",
            subPoints: [],
          },
        ],
      },
      {
        title: "次年度予算編成について",
        points: [
          {
            text: "前年度決算及び今年度の収支見通し",
            subPoints: [],
          },
          {
            text: "次年度の予算編成方針",
            subPoints: [],
          },
        ],
      },
      {
        title: "最近の災害の教訓から、防災について",
        points: [
          {
            text: "避難所の在り方",
            subPoints: [],
          },
          {
            text: "断水と停電対策",
            subPoints: [],
          },
          {
            text: "放置自動車対策",
            subPoints: [],
          },
          {
            text: "自助、共助、公助の新しい役割",
            subPoints: [],
          },
        ],
      },
      {
        title: "特別支援学校について",
        points: [
          {
            text: "整備計画の現状と課題及びロードマップ",
            subPoints: [],
          },
          {
            text: "県への移管に向けての経緯とソフト、ハードの方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の地域展開について",
        points: [
          {
            text: "現在の推進状況における課題認識と抜本的な対策",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=653",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-6",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-07",
    dayIndex: 1,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "機能充実の地域リハビリテーションセンターについて",
      "公用車の運行管理等について",
      "社会的養護の推進について",
    ],
    outline: [
      {
        title: "機能充実の地域リハビリテーションセンターについて",
        points: [
          {
            text: "医療機関との連携による施設運営について",
            subPoints: [],
          },
          {
            text: "施設全体へのリハビリ機能の充実について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公用車の運行管理等について",
        points: [
          {
            text: "車検管理の方法について",
            subPoints: [],
          },
          {
            text: "使用年数が１０年以上等の車両について",
            subPoints: [],
          },
          {
            text: "適正管理について",
            subPoints: [],
          },
          {
            text: "事故防止対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "社会的養護の推進について",
        points: [
          {
            text: "要保護児童対策地域協議会について",
            subPoints: ["運営状況について", "本市の支援の実効性向上について"],
          },
          {
            text: "養育家庭（里親）への本市の支援について",
            subPoints: [
              "本市の里親委託の現状について",
              "養育家庭（里親）を拡充するための本市の取組について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=654",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1710",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-7",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-08",
    dayIndex: 2,
    order: 7,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "災害時に避難所となる小中学校体育館へのエアコン整備について",
      "伝統芸能である日立風流物を持続的に継承していくための取組について",
    ],
    outline: [
      {
        title: "災害時に避難所となる小中学校体育館へのエアコン整備について",
        points: [
          {
            text: "小中学校体育館へのエアコン整備状況について",
            subPoints: [],
          },
          {
            text: "小中学校体育館への具体的なエアコン整備計画策定について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "伝統芸能である日立風流物を持続的に継承していくための取組について",
        points: [
          {
            text: "次世代の担い手を育てる取組について",
            subPoints: [],
          },
          {
            text: "活動資金の確保について",
            subPoints: [],
          },
          {
            text: "民俗学の専門的知見を活かした行政の支援体制について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=655",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1712",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-8",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-08",
    dayIndex: 2,
    order: 8,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "就労支援施設への支援拡充について",
      "観光拠点の活性化によるにぎわい創出について",
    ],
    outline: [
      {
        title: "就労支援施設への支援拡充について",
        points: [
          {
            text: "自主製品拡充と販路拡大について",
            subPoints: [
              "自主製品拡充の支援について",
              "自主製品の販路拡大について",
            ],
          },
          {
            text: "就労支援施設での運動習慣定着支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "観光拠点の活性化によるにぎわい創出について",
        points: [
          {
            text: "かみね公園の魅力度向上について",
            subPoints: [],
          },
          {
            text: "奥日立きららの里の魅力度向上について",
            subPoints: [],
          },
          {
            text: "かみね公園と奥日立きららの里の回遊性向上について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=656",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1712",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-9",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-08",
    dayIndex: 2,
    order: 9,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["下水道事業について", "原子力災害広域避難訓練について"],
    outline: [
      {
        title: "下水道事業について",
        points: [
          {
            text: "ウォーターＰＰＰ導入の課題について",
            subPoints: [],
          },
        ],
      },
      {
        title: "原子力災害広域避難訓練について",
        points: [
          {
            text: "広域避難訓練の広報について",
            subPoints: [],
          },
          {
            text: "安定ヨウ素剤の配布について",
            subPoints: [],
          },
          {
            text: "避難退域時検査訓練について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=657",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1712",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-10",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-08",
    dayIndex: 2,
    order: 10,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "久慈サンピア日立について",
      "日立市における葬祭に関する考え方について",
    ],
    outline: [
      {
        title: "久慈サンピア日立について",
        points: [
          {
            text: "実施設計済みの久慈サンピア日立スポーツセンター体育館へのエアコン設置について",
            subPoints: [
              "体育館利用者の状況について",
              "体育館へのエアコン設置に向けた財源確保の検討状況について",
              "体育館へのエアコン設置の今後の取組について",
            ],
          },
          {
            text: "久慈サンピア日立レストランの利用者数の増加に向けた施策について",
            subPoints: [
              "レストランの利用実績について",
              "メニューの見直し等による利用者増に向けた施策について",
            ],
          },
        ],
      },
      {
        title: "日立市における葬祭に関する考え方について",
        points: [
          {
            text: "ペットも入れる墓地について",
            subPoints: [
              "市営霊園の利用状況について",
              "ペットも入れる墓地の考え方について",
            ],
          },
          {
            text: "火葬場施設に係る経費の考え方について",
            subPoints: [
              "火葬場使用料の考え方について",
              "残骨灰の考え方について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=658",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1712",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-3-teirei-11",
    sessionKey: "hitachi-r8-3-teirei",
    sessionName: "令和8年第3回定例会",
    questionDate: "2026-09-08",
    dayIndex: 2,
    order: 11,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "行政経営改革における成果の見える化について",
      "「データ連携型高血圧予防対策」の社会実装について",
      "子育て世代を支える小児医療体制の充実について",
      "持続可能な水泳授業の実現に向けた学校プールの在り方について",
    ],
    outline: [
      {
        title: "行政経営改革における成果の見える化について",
        points: [],
      },
      {
        title: "「データ連携型高血圧予防対策」の社会実装について",
        points: [],
      },
      {
        title: "子育て世代を支える小児医療体制の充実について",
        points: [],
      },
      {
        title: "持続可能な水泳授業の実現に向けた学校プールの在り方について",
        points: [
          {
            text: "学校プールにおける暑熱対策について",
            subPoints: [],
          },
          {
            text: "学校プールの将来的な在り方について",
            subPoints: [],
          },
          {
            text: "公共プールや民間施設を活用した水泳授業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=659",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1712",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260831_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-1",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 1,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "財政状況と行政経営改革について",
      "日立市総合計画の実現に向けた今後の方向性について",
      "地域公共交通について",
    ],
    outline: [
      {
        title: "財政状況と行政経営改革について",
        points: [
          {
            text: "本市の財政状況と今後の取組について",
            subPoints: [],
          },
          {
            text: "行政経営改革プランの進め方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市総合計画の実現に向けた今後の方向性について",
        points: [
          {
            text: "後期基本計画策定における基本的な視点について",
            subPoints: [],
          },
          {
            text: "市民意向の把握と反映について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域公共交通について",
        points: [
          {
            text: "デマンド交通・ＡＩオンデマンド交通の導入方針について",
            subPoints: [],
          },
          {
            text: "新しい交通サービスシステムＭａａＳの導入方針について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=634",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-2",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 2,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "行政経営改革について",
      "避難行動要支援者個別避難計画について",
      "子どもファーストの部活動地域展開について",
      "学校再編について",
    ],
    outline: [
      {
        title: "行政経営改革について",
        points: [
          {
            text: "行政経営改革推進の経過と効果及び課題",
            subPoints: [],
          },
          {
            text: "職員の組織体制等の経過と現状及び課題",
            subPoints: [],
          },
          {
            text: "行政経営改革の方向性と期待される効果",
            subPoints: [],
          },
        ],
      },
      {
        title: "避難行動要支援者個別避難計画について",
        points: [
          {
            text: "個別避難計画作成の現状と問題",
            subPoints: [],
          },
          {
            text: "計画作成に係る今後の取組と避難支援の実効性等",
            subPoints: [],
          },
        ],
      },
      {
        title: "子どもファーストの部活動地域展開について",
        points: [
          {
            text: "子どもファーストの部活動地域展開の目指す理念と現状",
            subPoints: [],
          },
          {
            text: "行政と運営体制等の現状と課題",
            subPoints: [],
          },
          {
            text: "地域展開の方向性と官民の体制強化",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校再編について",
        points: [
          {
            text: "学校再編計画改定の経過と推進状況",
            subPoints: [],
          },
          {
            text: "大久保中と河原子中の統合の進め方",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=635",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-3",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "包括的な支援体制の整備の取組について",
      "市民を守る感震ブレーカーの普及について",
    ],
    outline: [
      {
        title: "包括的な支援体制の整備の取組について",
        points: [
          {
            text: "日立市における支援の取組状況について",
            subPoints: [],
          },
          {
            text: "自立相談サポートセンターの現状について",
            subPoints: [],
          },
          {
            text: "重層的支援体制整備に向けた今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民を守る感震ブレーカーの普及について",
        points: [
          {
            text: "感震ブレーカーの普及促進について",
            subPoints: [],
          },
          {
            text: "感震ブレーカー設置補助事業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=636",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-4",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 4,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "空き家対策を促進する取組について",
      "市営住宅用途廃止の円滑化と財政負担軽減に向けた取組について",
    ],
    outline: [
      {
        title: "空き家対策を促進する取組について",
        points: [
          {
            text: "狭隘道路に接する空き家解体への支援拡充について",
            subPoints: [],
          },
          {
            text: "空き家所有者の意思決定を促す取組について",
            subPoints: [
              "空き家対策フロー型手順書の作成について",
              "概算額シミュレーション環境の整備について",
            ],
          },
        ],
      },
      {
        title: "市営住宅用途廃止の円滑化と財政負担軽減に向けた取組について",
        points: [
          {
            text: "「市営住宅ストック総合活用計画」の柔軟な運用による借地の早期解消について",
            subPoints: [],
          },
          {
            text: "解体を前提としない手法について",
            subPoints: [],
          },
          {
            text: "民間賃貸住宅への移転支援体制構築について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=637",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-5",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 5,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "避難所設置の新たな取組について",
      "地域のために中学生の力を発揮する防災活動について",
      "公共施設への効果的・効率的なＡＥＤ設置について",
    ],
    outline: [
      {
        title: "避難所設置の新たな取組について",
        points: [
          {
            text: "福祉避難所へ直接避難できる仕組みづくりについて",
            subPoints: [
              "現在の福祉避難所への避難方法について",
              "福祉避難所へ直接避難できる仕組みづくりに向けた取組 について",
            ],
          },
          {
            text: "指定避難所の入浴設備について",
            subPoints: [
              "指定避難所の入浴設備の現状について",
              "旅館・ホテル・銭湯等との災害時入浴協定の締結について",
            ],
          },
        ],
      },
      {
        title: "地域のために中学生の力を発揮する防災活動について",
        points: [
          {
            text: "避難所設営や非常食炊き出し等を体験する「中学生による防災の集い」について",
            subPoints: [],
          },
          {
            text: "地域と連携した中学校への「防災部」の創設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共施設への効果的・効率的なＡＥＤ設置について",
        points: [
          {
            text: "公共施設へのＡＥＤ設置状況について",
            subPoints: [],
          },
          {
            text: "公共施設へのＡＥＤ設置に向けた今後の取組について",
            subPoints: [
              "市内小中学校への屋外型収納ボックスを活用したＡＥＤ設置について",
              "市内小中学校以外の公共施設への効果的・効率的なＡＥＤ設置について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=638",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-6",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-08",
    dayIndex: 1,
    order: 6,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["東海第二発電所再稼働問題について"],
    outline: [
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "日立市原子力災害広域避難計画の実効性向上について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=639",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1700",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-7",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-09",
    dayIndex: 2,
    order: 7,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "不登校児童生徒への支援について",
      "若手教員への支援体制について",
      "公立学校の教職員の働き方改革について",
    ],
    outline: [
      {
        title: "不登校児童生徒への支援について",
        points: [
          {
            text: "本市の不登校の現状について",
            subPoints: [],
          },
          {
            text: "不登校児童生徒の成績評価について",
            subPoints: [],
          },
          {
            text: "不登校支援の情報提供について",
            subPoints: [],
          },
          {
            text: "学びの多様化学校について",
            subPoints: [],
          },
        ],
      },
      {
        title: "若手教員への支援体制について",
        points: [
          {
            text: "若手教員への支援体制の現状について",
            subPoints: [],
          },
          {
            text: "本市における支援体制のさらなる充実について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公立学校の教職員の働き方改革について",
        points: [
          {
            text: "業務の持ち帰りの現状把握について",
            subPoints: [],
          },
          {
            text: "休憩時間取得の現状把握について",
            subPoints: [],
          },
          {
            text: "ホームページでの公表について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=640",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1702",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-8",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-09",
    dayIndex: 2,
    order: 8,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "安全・安心に暮らせるまちづくりの推進について",
      "人と農地をつなぐきっかけづくりについて",
    ],
    outline: [
      {
        title: "安全・安心に暮らせるまちづくりの推進について",
        points: [
          {
            text: "ユニバーサルデザイン指針の策定について",
            subPoints: [],
          },
          {
            text: "ユニバーサルデザインを取り入れた環境整備について",
            subPoints: [
              "避難所におけるユニバーサルデザインについて",
              "道路施設におけるユニバーサルデザインについて",
            ],
          },
          {
            text: "学校教育におけるユニバーサルデザインについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "人と農地をつなぐきっかけづくりについて",
        points: [
          {
            text: "耕作放棄地の解消に向けた取組について",
            subPoints: [
              "マッチングサイトを活用した情報発信について",
              "農地の再生に係る支援について",
            ],
          },
          {
            text: "市民農園の推進について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=641",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1702",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-9",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-09",
    dayIndex: 2,
    order: 9,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "障がいのある方と共に楽しむことのできるイベントについて",
      "統合予定の宮田小学校校舎の改修について",
    ],
    outline: [
      {
        title: "障がいのある方と共に楽しむことのできるイベントについて",
        points: [
          {
            text: "イベントにおける障がいのある来場者への対応について",
            subPoints: [],
          },
          {
            text: "障がいのある来場者への合理的配慮を推進するための普及啓発について",
            subPoints: [],
          },
        ],
      },
      {
        title: "統合予定の宮田小学校校舎の改修について",
        points: [
          {
            text: "校舎建て替えから長寿命化改修に変更した経緯について",
            subPoints: [],
          },
          {
            text: "統合に向けた改修について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=642",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1702",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-10",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-09",
    dayIndex: 2,
    order: 10,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "自伐型林業を核とした森林政策のさらなる推進について",
      "公共施設における脱炭素化と戦略的省エネルギー政策について",
      "ＢＲＴ延伸を見据えた「人中心」のまちづくりの推進について",
    ],
    outline: [
      {
        title: "自伐型林業を核とした森林政策のさらなる推進について",
        points: [
          {
            text: "民間企業と連携した自伐型林業の推進について",
            subPoints: [],
          },
          {
            text: "協議会の設立について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共施設における脱炭素化と戦略的省エネルギー政策について",
        points: [
          {
            text: "公共施設のＺＥＢ化について",
            subPoints: [
              "ＺＥＢ化と省エネルギー施策を組み合わせた全体戦略  について",
              "ＺＥＢ化した公共施設の実績について",
              "エネルギー管理と「見える化」について",
            ],
          },
          {
            text: "学校体育館の断熱・遮熱対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＢＲＴ延伸を見据えた「人中心」のまちづくりの推進について",
        points: [
          {
            text: "常陸多賀駅から日立駅方面へのＢＲＴ延伸計画の将来像  について",
            subPoints: [],
          },
          {
            text: "ＢＲＴ延伸計画におけるユニバーサルデザインの位置づけについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=643",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1702",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-2-teirei-11",
    sessionKey: "hitachi-r8-2-teirei",
    sessionName: "令和8年第2回定例会",
    questionDate: "2026-06-09",
    dayIndex: 2,
    order: 11,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "公共施設における蛍光灯の２０２７年問題への本市の対応  について",
      "プラスチックごみの分別回収について",
      "麻しん（はしか）の予防について",
    ],
    outline: [
      {
        title: "公共施設における蛍光灯の２０２７年問題への本市の対応  について",
        points: [
          {
            text: "公共施設のＬＥＤ化のこれまでの取組について",
            subPoints: [],
          },
          {
            text: "公立小中学校のＬＥＤ化について",
            subPoints: [
              "ＬＥＤ化の現状について",
              "ＬＥＤ化に向けた今後の取組について",
              "蛍光管を備蓄することについて",
            ],
          },
        ],
      },
      {
        title: "プラスチックごみの分別回収について",
        points: [],
      },
      {
        title: "麻しん（はしか）の予防について",
        points: [
          {
            text: "麻しんの予防接種の状況について",
            subPoints: [],
          },
          {
            text: "接触者対応について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=644",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1702",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260608_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-daihyo-1",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-09",
    dayIndex: null,
    order: 1,
    memberName: "蛭田 三雄",
    familyName: "蛭田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "小川市政３期１１年間の振り返りと１２年目の仕上げの取組について",
      "人口減少対策としての産業振興の取組について",
      "行政経営改革の総合的方向性について",
      "人口減少社会における生涯学習の推進について",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=618",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1688",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260309_0002.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-daihyo-2",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-09",
    dayIndex: null,
    order: 2,
    memberName: "白石 敦",
    familyName: "白石",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "施政方針並びに予算案大綱について",
      "まちづくり施策について",
      "教育施策について",
    ],
    outline: [
      {
        title: "施政方針並びに予算案大綱について",
        points: [
          {
            text: "総合計画前期基本計画の評価と後期基本計画の方向性について",
            subPoints: [],
          },
          {
            text: "令和８年度の市政運営について",
            subPoints: [
              "日立市孤独・孤立対策官民連携プラットフォームについて",
              "観光の振興について",
              "共創プロジェクトの推進について",
            ],
          },
          {
            text: "行政経営改革について",
            subPoints: ["公共施設マネジメントの推進について"],
          },
          {
            text: "財政政策について",
            subPoints: [
              "持続可能な財政運営に向けた現状認識と今後の見通し  について",
            ],
          },
        ],
      },
      {
        title: "まちづくり施策について",
        points: [
          {
            text: "ひたちＢＲＴを活かしたまちづくりについて",
            subPoints: ["今後の方向性について", "第Ⅲ期区間の進捗状況について"],
          },
          {
            text: "市が進める新たな道路整備の進捗状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育施策について",
        points: [
          {
            text: "これまでの教育施策を振り返って",
            subPoints: [],
          },
          {
            text: "今後の教育施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=619",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1688",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260309_0002.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-daihyo-3",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-09",
    dayIndex: null,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "日立市行政経営改革プランの具体的な取組について",
      "災害時における対応の在り方について",
      "南部地域の活性化について",
    ],
    outline: [
      {
        title: "日立市行政経営改革プランの具体的な取組について",
        points: [],
      },
      {
        title: "災害時における対応の在り方について",
        points: [
          {
            text: "日立市におけるスフィア基準(最低基準)の準拠について",
            subPoints: [],
          },
          {
            text: "避難所における口腔ケアの取組について",
            subPoints: [],
          },
          {
            text: "日立市災害復旧基本計画に掲げたソフト事業の今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "南部地域の活性化について",
        points: [
          {
            text: "道の駅日立おさかなセンター周辺地域再整備の方向性について",
            subPoints: [],
          },
          {
            text: "(仮称)南部スポーツ広場整備の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=620",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1688",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260309_0002.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-1",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 1,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "東日本大震災の教訓から設置された機材について",
      "公立保育園等での紙おむつサブスクリプションサービスの導入について",
      "常陸太田市西山研修所閉鎖による小学５年生宿泊学習について",
    ],
    outline: [
      {
        title: "東日本大震災の教訓から設置された機材について",
        points: [
          {
            text: "交流センターに設置されている蓄電池について",
            subPoints: ["蓄電池の現状について", "今後の方向性について"],
          },
          {
            text: "災害時用公衆電話(特設公衆電話)について",
            subPoints: [
              "交流センター等での作動確認について",
              "小中学校での防災教育の一環としての利用について",
            ],
          },
        ],
      },
      {
        title:
          "公立保育園等での紙おむつサブスクリプションサービスの導入について",
        points: [
          {
            text: "公立保育園等で使用する紙おむつの管理状況について",
            subPoints: [],
          },
          {
            text: "紙おむつサブスクリプションサービスの導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸太田市西山研修所閉鎖による小学５年生宿泊学習について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=621",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-2",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 2,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子どもを性被害から守るための取組について",
      "平和の尊さを次世代へつなぐ日立市平和展について",
    ],
    outline: [
      {
        title: "子どもを性被害から守るための取組について",
        points: [
          {
            text: "生命(いのち)の安全教育について",
            subPoints: [],
          },
          {
            text: "包括的性教育について",
            subPoints: [],
          },
          {
            text: "子どもへの暴力を未然防止するＣＡＰプログラム導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "平和の尊さを次世代へつなぐ日立市平和展について",
        points: [
          {
            text: "日立市平和展の現状について",
            subPoints: [],
          },
          {
            text: "若年層に伝わりやすい展示内容について",
            subPoints: [],
          },
          {
            text: "体験型展示(ＶＲゴーグル)の導入について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=622",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-3",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 3,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "「日立市の未来の公園」をどう実現するか",
      "市民の安心を守る水道事業について",
      "「困ったときに相談先が見つかる市ホームページ」の在り方について",
    ],
    outline: [
      {
        title: "「日立市の未来の公園」をどう実現するか",
        points: [
          {
            text: "既存公園の運用転換について",
            subPoints: [],
          },
          {
            text: "既存公園の機能再編によるインクルーシブ化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の安心を守る水道事業について",
        points: [
          {
            text: "水質管理について",
            subPoints: [],
          },
          {
            text: "安定運営の確保について",
            subPoints: [],
          },
          {
            text: "防災対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "「困ったときに相談先が見つかる市ホームページ」の在り方について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=623",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-4",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 4,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "リハビリテーション専門職の活用について",
      "支援を必要とする子どもに対しての学校作業療法の活用について",
    ],
    outline: [
      {
        title: "リハビリテーション専門職の活用について",
        points: [
          {
            text: "５歳児健康診査のリハビリテーション専門職の活用について",
            subPoints: ["実績や具体の取組について", "健診への参画について"],
          },
          {
            text: "高齢者の予防リハビリテーションや維持リハビリテーションについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "支援を必要とする子どもに対しての学校作業療法の活用について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=624",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-5",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 5,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "安心して必要なサービスが受けられる介護保険制度について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "安心して必要なサービスが受けられる介護保険制度について",
        points: [
          {
            text: "介護サービスの質の向上について",
            subPoints: [],
          },
          {
            text: "介護従事者の処遇改善について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "原子力災害時における屋内退避について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=625",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-6",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 6,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "持続可能なコミュニティ活動に向けた取組について",
      "交通事故の未然防止に向けた取組について",
      "誰もが見やすい市内のお出かけ情報について",
    ],
    outline: [
      {
        title: "持続可能なコミュニティ活動に向けた取組について",
        points: [
          {
            text: "デジタルの活用による住民参加の裾野拡大について",
            subPoints: [
              "ゆるやかなネットワークづくりについて",
              "地域コミュニティ運営のデジタル化について",
            ],
          },
        ],
      },
      {
        title: "交通事故の未然防止に向けた取組について",
        points: [],
      },
      {
        title: "誰もが見やすい市内のお出かけ情報について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=626",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-7",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-10",
    dayIndex: 1,
    order: 7,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["こどもの居場所について", "ジャイアントパンダ誘致推進事業について"],
    outline: [
      {
        title: "こどもの居場所について",
        points: [
          {
            text: "こどもの意見を吸い上げるための取組",
            subPoints: [],
          },
          {
            text: "こどもの居場所の拡充",
            subPoints: [],
          },
          {
            text: "こどもの居場所に関する情報の発信",
            subPoints: [],
          },
        ],
      },
      {
        title: "ジャイアントパンダ誘致推進事業について",
        points: [
          {
            text: "ジャイアントパンダの誘致活動に係る費用",
            subPoints: [],
          },
          {
            text: "今後の展望",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=627",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1690",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-8",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-11",
    dayIndex: 2,
    order: 8,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "行政経営改革プランにおける民間活用による窓口業務効率化について",
      "地域コミュニティ活動の中核となる自治会組織について",
      "日立市はまぎく荘デイサービスセンター廃止後の利活用について",
    ],
    outline: [
      {
        title: "行政経営改革プランにおける民間活用による窓口業務効率化について",
        points: [
          {
            text: "窓口業務の民間委託推進について",
            subPoints: [
              "市として考えている窓口業務の民間委託について",
              "民間委託による個人情報の問題について",
              "窓口での実務機会を得られないことによる職員の経験喪失について",
            ],
          },
        ],
      },
      {
        title: "地域コミュニティ活動の中核となる自治会組織について",
        points: [
          {
            text: "本市の自治会組織の現状について",
            subPoints: [],
          },
          {
            text: "本市として考えている自治会への加入促進策について",
            subPoints: [],
          },
          {
            text: "自治会活動の活性化に関する条例の制定について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市はまぎく荘デイサービスセンター廃止後の利活用について",
        points: [
          {
            text: "今後の利活用の方向性について",
            subPoints: [],
          },
          {
            text: "元気カフェとしての整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=628",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1692",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-9",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-11",
    dayIndex: 2,
    order: 9,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "次年度予算編成について",
      "３．１１東日本大震災以降の防災対策について",
      "コミュニティ５０周年について",
      "共創プロジェクト事業について",
    ],
    outline: [
      {
        title: "次年度予算編成について",
        points: [
          {
            text: "予算要求額と査定額及び編成システムの課題と対策",
            subPoints: [],
          },
          {
            text: "予算編成への市民参画や職員総参加",
            subPoints: [],
          },
        ],
      },
      {
        title: "３．１１東日本大震災以降の防災対策について",
        points: [
          {
            text: "これまでの防災対策の主な成果と課題",
            subPoints: [],
          },
          {
            text: "地震・風水害・原子力災害等、これからの防災対策の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "コミュニティ５０周年について",
        points: [
          {
            text: "コミュニティ５０年の総括における成果と課題",
            subPoints: [],
          },
          {
            text: "行政とコミュニティとの真の協働と目指すべき方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "共創プロジェクト事業について",
        points: [
          {
            text: "共創プロジェクト事業の成果と課題",
            subPoints: [],
          },
          {
            text: "これからの展望と期待される効果",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=629",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1692",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r8-1-teirei-10",
    sessionKey: "hitachi-r8-1-teirei",
    sessionName: "令和8年第1回定例会",
    questionDate: "2026-03-11",
    dayIndex: 2,
    order: 10,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "「総合計画」と「総合戦略」の統合について",
      "カスタマーハラスメント対策について",
      "就業支援の強化と移住定住の促進について",
    ],
    outline: [
      {
        title: "「総合計画」と「総合戦略」の統合について",
        points: [],
      },
      {
        title: "カスタマーハラスメント対策について",
        points: [
          {
            text: "カスタマーハラスメントの現状と認識について",
            subPoints: [],
          },
          {
            text: "カスタマーハラスメント対応マニュアルの策定と録音・録画装置の導入について",
            subPoints: [],
          },
          {
            text: "教育現場における「学校カスハラ」への対応について",
            subPoints: [],
          },
          {
            text: "カスタマーハラスメント防止条例の制定について",
            subPoints: [],
          },
        ],
      },
      {
        title: "就業支援の強化と移住定住の促進について",
        points: [
          {
            text: "「インターンシップ促進助成事業」の創設について",
            subPoints: [],
          },
          {
            text: "「高等学校等新規卒業者就職祝金事業」における対象要件の見直しについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=630",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1692",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1019078.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/019/078/20260310_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-1",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-08",
    dayIndex: 1,
    order: 1,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市立学校における教職員の働き方改革について",
      "日立市の障害児通所支援制度における受給者証交付について",
      "小児医療福祉費支給制度の自己負担金助成に係る振込事務経費の負担について",
      "公立保育園における一時保育利用申込みの電子化について",
    ],
    outline: [
      {
        title: "日立市立学校における教職員の働き方改革について",
        points: [
          {
            text: "時間外勤務の現状",
            subPoints: [],
          },
          {
            text: "教職員の勤務開始時刻の実態の適正化",
            subPoints: [],
          },
          {
            text: "子どもたちの朝の居場所の整備",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の障害児通所支援制度における受給者証交付について",
        points: [
          {
            text: "支給決定までの期間の現状",
            subPoints: [],
          },
          {
            text: "支給決定までの期間の短縮に向けた今後の対応",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "小児医療福祉費支給制度の自己負担金助成に係る振込事務経費の負担について",
        points: [
          {
            text: "振込事務経費の現状",
            subPoints: [],
          },
          {
            text: "振込事務手続の見直し",
            subPoints: [],
          },
        ],
      },
      {
        title: "公立保育園における一時保育利用申込みの電子化について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=604",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1678",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-2",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-08",
    dayIndex: 1,
    order: 2,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "高齢者の健康増進のためのシルバーeスポーツの導入について",
      "中小企業等の人手不足解消と人材確保に向けた取組について",
    ],
    outline: [
      {
        title: "高齢者の健康増進のためのシルバーeスポーツの導入について",
        points: [
          {
            text: "シルバーeスポーツを活用した健康づくりについて",
            subPoints: [],
          },
          {
            text: "シルバーeスポーツの出前講座による体験会について",
            subPoints: [],
          },
          {
            text: "若者ボランティアによる世代間交流について",
            subPoints: [],
          },
        ],
      },
      {
        title: "中小企業等の人手不足解消と人材確保に向けた取組について",
        points: [
          {
            text: "中小企業等の人手不足解消に向けた取組について",
            subPoints: [],
          },
          {
            text: "企業による奨学金代理返還支援制度について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=605",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1678",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-3",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-08",
    dayIndex: 1,
    order: 3,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "今後の清掃センターの運営について",
      "住民の安全確保のための道路整備について",
      "持続可能な地域医療体制の確保について",
    ],
    outline: [
      {
        title: "今後の清掃センターの運営について",
        points: [
          {
            text: "清掃センターの持続可能な運営体制について",
            subPoints: [],
          },
          {
            text: "ごみ収集業者への対応方針について",
            subPoints: [],
          },
        ],
      },
      {
        title: "住民の安全確保のための道路整備について",
        points: [
          {
            text: "生活道路の計画的整備について",
            subPoints: [],
          },
          {
            text: "市道の事故防止を目的とした維持管理の施策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続可能な地域医療体制の確保について",
        points: [
          {
            text: "医療機関及び医療従事者の確保について",
            subPoints: [],
          },
          {
            text: "オンライン診療の取組状況と課題及び今後の取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=606",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1678",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-4",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-08",
    dayIndex: 1,
    order: 4,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "犯罪被害者等支援の充実について",
      "ふるさと納税のさらなる活用について",
      "市職員の地域協働型兼業の推進について",
    ],
    outline: [
      {
        title: "犯罪被害者等支援の充実について",
        points: [
          {
            text: "「犯罪被害者等支援条例」の制定について",
            subPoints: [],
          },
          {
            text: "経済的支援としての見舞金制度の導入について",
            subPoints: [],
          },
          {
            text: "相談窓口の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ふるさと納税のさらなる活用について",
        points: [
          {
            text: "これまでのふるさと納税の取組について",
            subPoints: [],
          },
          {
            text: "ふるさと納税を活用した大学支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市職員の地域協働型兼業の推進について",
        points: [
          {
            text: "これまでの取組と今後の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=607",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1678",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-5",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-08",
    dayIndex: 1,
    order: 5,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "財政政策について",
      "避難行動要支援者の避難支援について",
      "オンライン教育による不登校対策について",
    ],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "本市の財政状況について",
            subPoints: [],
          },
          {
            text: "令和８年度の予算編成について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "避難行動要支援者の避難支援について",
        points: [
          {
            text: "避難行動要支援者個別避難計画の作成について",
            subPoints: [
              "個別避難計画作成の課題について",
              "個別避難計画作成率の向上について",
            ],
          },
          {
            text: "避難行動要支援者の安否確認方法について",
            subPoints: [],
          },
        ],
      },
      {
        title: "オンライン教育による不登校対策について",
        points: [
          {
            text: "メタバースを活用した不登校児童生徒の学びの機会について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=608",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1678",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-6",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-09",
    dayIndex: 2,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "改築を進めている日立特別支援学校について",
      "市営霊園と金沢葬祭場について",
      "災害時のペット同行避難について",
    ],
    outline: [
      {
        title: "改築を進めている日立特別支援学校について",
        points: [
          {
            text: "今後の改築に向けた見通しについて",
            subPoints: [],
          },
          {
            text: "学校敷地内への職員駐車場の確保について",
            subPoints: [
              "基本実施設計の中での職員駐車場の確保について",
              "旧萬春園跡地を職員駐車場として使用することについて",
            ],
          },
        ],
      },
      {
        title: "市営霊園と金沢葬祭場について",
        points: [
          {
            text: "市営霊園使用者の墓所の適正管理について",
            subPoints: [
              "市営霊園使用者が管理する墓所区画内の草刈りについて",
              "適正管理がされていない市営霊園使用者への今後の対応について",
            ],
          },
          {
            text: "市が管理する金沢葬祭場について",
            subPoints: [
              "金沢葬祭場の利用状況について",
              "金沢葬祭場の今後の方向性について",
            ],
          },
        ],
      },
      {
        title: "災害時のペット同行避難について",
        points: [
          {
            text: "指定避難所におけるペットの飼養場所について",
            subPoints: [],
          },
          {
            text: "ペット同行の避難訓練について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=609",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1680",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-7",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-09",
    dayIndex: 2,
    order: 7,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "障がい者が社会参加するための支援について",
      "新たな観光資源としてのロケ地活用について",
      "若者が集い交流を図ることができる施設整備について",
    ],
    outline: [
      {
        title: "障がい者が社会参加するための支援について",
        points: [
          {
            text: "移動が困難な障がい者の支援について",
            subPoints: [
              "自動車改造における費用助成の要件緩和について",
              "かみね動物園の利便性向上について",
            ],
          },
          {
            text: "新型コロナウイルスワクチン接種等の費用助成の拡充について",
            subPoints: [],
          },
          {
            text: "障がい者福祉用具体験施設整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新たな観光資源としてのロケ地活用について",
        points: [
          {
            text: "ロケ地の情報発信について",
            subPoints: [],
          },
          {
            text: "作品が身近に感じられ市内周遊につながる仕掛けづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "若者が集い交流を図ることができる施設整備について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=610",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1680",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-8",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-09",
    dayIndex: 2,
    order: 8,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "国民健康保険事業について",
      "住宅の耐震化促進について",
      "原子力災害広域避難計画の実効性を高める取組について",
    ],
    outline: [
      {
        title: "国民健康保険事業について",
        points: [
          {
            text: "資格確認書の交付について",
            subPoints: ["交付状況について", "今後の交付について"],
          },
          {
            text: "子どもの均等割保険料について",
            subPoints: [],
          },
        ],
      },
      {
        title: "住宅の耐震化促進について",
        points: [
          {
            text: "住宅の耐震化の現状等について",
            subPoints: [],
          },
          {
            text: "住宅耐震化支援制度の実績について",
            subPoints: [],
          },
          {
            text: "代理受領制度の導入について",
            subPoints: [],
          },
          {
            text: "耐震シェルター設置助成制度の創設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "原子力災害広域避難計画の実効性を高める取組について",
        points: [
          {
            text: "原子力災害避難訓練について",
            subPoints: [],
          },
          {
            text: "茨城県との連携について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=611",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1680",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-9",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-09",
    dayIndex: 2,
    order: 9,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "聴覚障がい者への支援について",
      "介護支援専門員（ケアマネジャー）の業務負担軽減について",
      "不登校児童生徒のさらなる支援策について",
    ],
    outline: [
      {
        title: "聴覚障がい者への支援について",
        points: [
          {
            text: "社会参加へ向けた取組について",
            subPoints: [],
          },
          {
            text: "手話通訳者の育成について",
            subPoints: [],
          },
          {
            text: "救急搬送時における遠隔手話通訳の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "介護支援専門員（ケアマネジャー）の業務負担軽減について",
        points: [
          {
            text: "介護支援専門員（ケアマネジャー）の現状について",
            subPoints: [],
          },
          {
            text: "業務負担軽減について",
            subPoints: [],
          },
        ],
      },
      {
        title: "不登校児童生徒のさらなる支援策について",
        points: [
          {
            text: "オンライン学習での出席扱いの現状について",
            subPoints: [],
          },
          {
            text: "学びの保障に向けた取組について",
            subPoints: [],
          },
          {
            text: "進路対応について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=612",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1680",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-4-teirei-10",
    sessionKey: "hitachi-r7-4-teirei",
    sessionName: "令和7年第4回定例会",
    questionDate: "2025-12-09",
    dayIndex: 2,
    order: 10,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市の財政状況について",
      "東海第二原発再稼働問題について",
      "日立市の行政経営改革について",
      "常陸多賀駅周辺地区整備事業について",
    ],
    outline: [
      {
        title: "日立市の財政状況について",
        points: [
          {
            text: "財政診断の分析と要因及び今後の方向性",
            subPoints: [],
          },
          {
            text: "次年度予算要求からの課題、選択と集中等査定作業方針",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "原発再稼働に関する市民意識調査の実施",
            subPoints: [],
          },
          {
            text: "複合災害のリスクと広域避難計画の実効性",
            subPoints: [],
          },
          {
            text: "原子力安全対策懇談会の公開等",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の行政経営改革について",
        points: [
          {
            text: "行政における経営改革の理念と方向性",
            subPoints: [],
          },
          {
            text: "この計画の市民や市役所への影響",
            subPoints: [],
          },
          {
            text: "先行取組の検証と課題",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸多賀駅周辺地区整備事業について",
        points: [
          {
            text: "事業の進捗状況",
            subPoints: [],
          },
          {
            text: "駅舎・自由通路の設計概要",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=613",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1680",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20251201_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-1",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 1,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "猛暑の中での熱中症対策について",
      "不登校児童生徒の健康診断について",
      "学校図書館蔵書整備・充実のための学校図書購入費について",
    ],
    outline: [
      {
        title: "猛暑の中での熱中症対策について",
        points: [
          {
            text: "投票所の暑さ対策について",
            subPoints: ["現状について", "今後の対策について"],
          },
          {
            text: "閉校となった学校のエアコンの利活用について",
            subPoints: [
              "閉校となった学校のエアコン数について",
              "エアコンの再利用について",
            ],
          },
          {
            text: "エアコン設置によるかみすわ山荘の利用促進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "不登校児童生徒の健康診断について",
        points: [
          {
            text: "健康診断未受診者の現状について",
            subPoints: [],
          },
          {
            text: "未受診者への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校図書館蔵書整備・充実のための学校図書購入費について",
        points: [
          {
            text: "本市の学校図書購入費用の推移について",
            subPoints: [],
          },
          {
            text: "今後の方針について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=589",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-2",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 2,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "関係人口の拡大・創出に向けた取組について",
      "特別支援教育におけるＩＣＴ環境の整備について",
      "日立市立小中学校における体育館への空調設備の整備について",
    ],
    outline: [
      {
        title: "関係人口の拡大・創出に向けた取組について",
        points: [
          {
            text: "新しいひとの流れをつくる具体的施策について",
            subPoints: [],
          },
          {
            text: "継続的な関係人口施策にするための仕組みづくりについて",
            subPoints: [],
          },
          {
            text: "転出者にアプローチする効果的な情報発信について",
            subPoints: [],
          },
        ],
      },
      {
        title: "特別支援教育におけるＩＣＴ環境の整備について",
        points: [],
      },
      {
        title: "日立市立小中学校における体育館への空調設備の整備について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=590",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-3",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 3,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子どもたちの救急搬送時における選定療養費について",
      "公共施設等の利活用に関する民間提案制度について",
      "市内北部地域の公共施設について",
    ],
    outline: [
      {
        title: "子どもたちの救急搬送時における選定療養費について",
        points: [
          {
            text: "子どもたちの救急搬送の現状について",
            subPoints: [],
          },
          {
            text: "小中学校等の救急搬送時の選定療養費補助について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共施設等の利活用に関する民間提案制度について",
        points: [
          {
            text: "本市として利活用を考えていかなければならない公共施設の現状について",
            subPoints: [],
          },
          {
            text: "公共施設等の利活用に関する民間提案制度の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内北部地域の公共施設について",
        points: [
          {
            text: "実施設計を終了している日高中学校屋内運動場の空調設備設置について",
            subPoints: [
              "設置に向けた財源確保の検討状況について",
              "日高中学校以外の小中学校屋内運動場空調設備設置に向けた今後の取組について",
            ],
          },
          {
            text: "公共施設マネジメント中期行動計画の中で今年度までに方針を検討予定のじゅうおう市民プールについて",
            subPoints: [
              "じゅうおう市民プールの施設の現状について",
              "今後の方向性について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=591",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-4",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 4,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新産業廃棄物最終処分場整備について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "新産業廃棄物最終処分場整備について",
        points: [
          {
            text: "住民説明会の開催について",
            subPoints: [],
          },
          {
            text: "豪雨時の見回りについて",
            subPoints: [],
          },
          {
            text: "交通安全の確保について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "東海第二発電所中央制御室の火災事故について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=592",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-5",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 5,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市内の子育て関連施設における使用済みおむつ用ごみ箱設置について",
      "学校での特別な支援が必要な子どもへの措置について",
      "私立保育園等との連携について",
      "飼い主のいない猫に対する行政の役割について",
      "教員及び指導主事に係る視察制度の整備と予算の確保について",
    ],
    outline: [
      {
        title: "市内の子育て関連施設における使用済みおむつ用ごみ箱設置について",
        points: [
          {
            text: "日立市保健センターの現状と課題",
            subPoints: [],
          },
          {
            text: "今後の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校での特別な支援が必要な子どもへの措置について",
        points: [
          {
            text: "本市の生活指導員配置の現状",
            subPoints: [],
          },
          {
            text: "今後の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "私立保育園等との連携について",
        points: [
          {
            text: "市と私立保育園等との連携の現状",
            subPoints: [],
          },
          {
            text: "今後の連携の在り方",
            subPoints: [],
          },
        ],
      },
      {
        title: "飼い主のいない猫に対する行政の役割について",
        points: [
          {
            text: "ボランティア団体との連携",
            subPoints: [],
          },
          {
            text: "飼い主のいない猫に対する問題への今後の対応",
            subPoints: [],
          },
        ],
      },
      {
        title: "教員及び指導主事に係る視察制度の整備と予算の確保について",
        points: [
          {
            text: "教員の先進地視察についての現状と今後の方向性",
            subPoints: [],
          },
          {
            text: "指導主事の先進地視察についての現状と今後の方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=593",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-6",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-08",
    dayIndex: 1,
    order: 6,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "サイクルツーリズムによる地域振興策について",
      "リチウムイオン電池の取扱いについて",
      "高齢者の終活支援について",
    ],
    outline: [
      {
        title: "サイクルツーリズムによる地域振興策について",
        points: [
          {
            text: "レンタサイクル事業について",
            subPoints: [
              "レンタサイクル貸出しの現状について",
              "レンタサイクル事業の今後の進め方について",
            ],
          },
        ],
      },
      {
        title: "リチウムイオン電池の取扱いについて",
        points: [
          {
            text: "使用済みリチウムイオン電池取扱いの現状について",
            subPoints: [],
          },
          {
            text: "使用済みリチウムイオン電池回収場所の充実について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者の終活支援について",
        points: [
          {
            text: "本市における終活支援の現状について",
            subPoints: [],
          },
          {
            text: "終活情報登録事業の創設について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=594",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1668",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-7",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-09",
    dayIndex: 2,
    order: 7,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域農業を守る持続可能な農業について",
      "オーガニック食材を活用した給食の提供について",
      "日立市北部における公共交通ネットワークのさらなる充実について",
    ],
    outline: [
      {
        title: "地域農業を守る持続可能な農業について",
        points: [
          {
            text: "未来につながる安定した食料供給の基盤づくり推進について",
            subPoints: [],
          },
          {
            text: "有機農業を推進するための取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "オーガニック食材を活用した給食の提供について",
        points: [],
      },
      {
        title: "日立市北部における公共交通ネットワークのさらなる充実について",
        points: [
          {
            text: "小木津・十王エリアにおける「移動の足」の確保について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=595",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-8",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-09",
    dayIndex: 2,
    order: 8,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "大企業の事業再編報道を受けての常陸多賀駅周辺地区整備事業について",
      "防災・減災の知識と意識を身につけた防災士の活用について",
      "子宮頸がんから女性の命を守るためのＨＰＶ検査単独法の導入について",
    ],
    outline: [
      {
        title:
          "大企業の事業再編報道を受けての常陸多賀駅周辺地区整備事業について",
        points: [],
      },
      {
        title: "防災・減災の知識と意識を身につけた防災士の活用について",
        points: [
          {
            text: "防災士養成講座の拡充について",
            subPoints: [],
          },
          {
            text: "中高生の防災士養成拡大について",
            subPoints: [],
          },
          {
            text: "日立市防災士会の設立について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "子宮頸がんから女性の命を守るためのＨＰＶ検査単独法の導入について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=596",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-9",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-09",
    dayIndex: 2,
    order: 9,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "健康寿命延伸に向けた取組について",
      "子ども・子育て環境の充実に向けた保育士確保の取組について",
      "教員の働き方改革につながるデジタル採点システムについて",
    ],
    outline: [
      {
        title: "健康寿命延伸に向けた取組について",
        points: [
          {
            text: "市民が主体的に健康づくりを実践できる取組について",
            subPoints: [],
          },
          {
            text: "生活習慣病の発症・重症化予防の取組について",
            subPoints: [],
          },
          {
            text: "元気な高齢者を増やすための取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "子ども・子育て環境の充実に向けた保育士確保の取組について",
        points: [],
      },
      {
        title: "教員の働き方改革につながるデジタル採点システムについて",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=597",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-10",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-09",
    dayIndex: 2,
    order: 10,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ふるさと納税の受入手法や返礼品の拡充について",
      "デジタル技術を活用した新たなプロモーションについて",
      "空き地の適正管理について",
    ],
    outline: [
      {
        title: "ふるさと納税の受入手法や返礼品の拡充について",
        points: [
          {
            text: "現地決済型ふるさと納税の導入について",
            subPoints: [],
          },
          {
            text: "代行サービスの返礼品導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "デジタル技術を活用した新たなプロモーションについて",
        points: [],
      },
      {
        title: "空き地の適正管理について",
        points: [
          {
            text: "空き地の適正管理を促す仕組みづくりについて",
            subPoints: [
              "雑草除去受託制度の創設について",
              "個人を対象とした草刈機の貸出しについて",
            ],
          },
          {
            text: "空き地の利活用に向けたマッチング制度の導入について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=598",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-3-teirei-11",
    sessionKey: "hitachi-r7-3-teirei",
    sessionName: "令和7年第3回定例会",
    questionDate: "2025-09-09",
    dayIndex: 2,
    order: 11,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "次年度予算編成について",
      "東海第二原発再稼働問題について",
      "産業政策と雇用について",
      "部活動の地域展開について",
    ],
    outline: [
      {
        title: "次年度予算編成について",
        points: [
          {
            text: "現年度の歳入、歳出見通しの概要と課題等",
            subPoints: [],
          },
          {
            text: "次年度予算編成の方針",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "東海村長の再稼働容認発言への見解及び再稼働への考え方",
            subPoints: [],
          },
          {
            text: "東海第二原発の安全性の根拠と広域避難計画の実効性",
            subPoints: [],
          },
        ],
      },
      {
        title: "産業政策と雇用について",
        points: [
          {
            text: "日立製作所等大企業の各種再編の日立市への影響と対策",
            subPoints: [],
          },
          {
            text: "日立市内の雇用状況の実態と実効性ある対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の地域展開について",
        points: [
          {
            text: "日立市の目指すべき方向性",
            subPoints: [],
          },
          {
            text: "推進体制とロードマップ",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=599",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1670",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250908_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-1",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 1,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域包括支援センターの現状等について",
      "保育園、幼稚園、小学校の連携・接続と入学前支援について",
      "旧東小沢小学校の跡地活用の検討経過について",
      "認定スクールトレーナーの活用について",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=573",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-2",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 2,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子育て支援の充実について",
      "市民がお出かけしやすい環境整備について",
    ],
    outline: [
      {
        title: "子育て支援の充実について",
        points: [
          {
            text: "医療福祉費支給制度（マル福）における小児医療費の自己負担金の助成について",
            subPoints: [
              "現状と課題について",
              "周知方法の改善について",
              "マイナンバーカードを活用した手続の簡略化について",
            ],
          },
          {
            text: "朝の子どもの居場所確保について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民がお出かけしやすい環境整備について",
        points: [
          {
            text: "乗合タクシー「みなみ号」の予約方法の拡充について",
            subPoints: [
              "自動音声予約システムの導入について",
              "ネット予約の利便性向上について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=574",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-3",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 3,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["市民生活へのさらなる応援策について"],
    outline: [
      {
        title: "市民生活へのさらなる応援策について",
        points: [
          {
            text: "貸出しをスタートした猫よけ器について",
            subPoints: [
              "現状について",
              "オンラインによる貸出申請について",
              "支所での貸出しについて",
            ],
          },
          {
            text: "市営住宅における移動販売の受入れについて",
            subPoints: [],
          },
          {
            text: "福祉車両の貸出しについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=575",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-4",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 4,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "行政経営改革の推進について",
      "働き方改革の推進について",
      "奥日立きららの里の活性化について",
    ],
    outline: [
      {
        title: "行政経営改革の推進について",
        points: [
          {
            text: "業務改革（ＢＰＲ）の取組について",
            subPoints: [],
          },
          {
            text: "窓口受付時間及び休日開庁の見直しについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "働き方改革の推進について",
        points: [
          {
            text: "フレックスタイム制及び選択的週休３日制の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "奥日立きららの里の活性化について",
        points: [
          {
            text: "Ｅバイクと公共交通を活用した「手ぶらでキャンプ」の実現について",
            subPoints: [],
          },
          {
            text: "レンタサイクルの拠点整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=576",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-5",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 5,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "立哨の問題解決へ向けた行政としての関わりについて",
      "本市における「子ども主体の学び」の実施について",
    ],
    outline: [
      {
        title: "立哨の問題解決へ向けた行政としての関わりについて",
        points: [
          {
            text: "学校との連携の在り方",
            subPoints: [],
          },
          {
            text: "交通防犯やコミュニティとの連携",
            subPoints: [],
          },
        ],
      },
      {
        title: "本市における「子ども主体の学び」の実施について",
        points: [
          {
            text: "公立小中学校の教育における現状",
            subPoints: [],
          },
          {
            text: "公立小中学校及び教員への普及や促進",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=577",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-6",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-16",
    dayIndex: 1,
    order: 6,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "住宅確保要配慮者の居住支援及び受入れ環境整備に係る取組について",
      "協働で育む「スポーツのまち　日立」の取組推進について",
      "常陸多賀駅周辺地区まちづくりグランドデザインについて",
    ],
    outline: [
      {
        title: "住宅確保要配慮者の居住支援及び受入れ環境整備に係る取組について",
        points: [
          {
            text: "今後の取組について",
            subPoints: [],
          },
          {
            text: "居住支援協議会設立の考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "協働で育む「スポーツのまち　日立」の取組推進について",
        points: [
          {
            text: "スポーツ施設におけるネーミングライツ導入について",
            subPoints: [],
          },
          {
            text: "伝える・つながるスポーツ情報発信の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸多賀駅周辺地区まちづくりグランドデザインについて",
        points: [
          {
            text: "駅西口における「駅とまちをつなぐ公共公益空間」づくりの考え方について",
            subPoints: [],
          },
          {
            text: "よかっぺ通りにおける「歩いて楽しい街並み、まちのメインストリート」の在り方について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=578",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1658",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-7",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 7,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["高齢者への支援策について", "教育支援のさらなる取組について"],
    outline: [
      {
        title: "高齢者への支援策について",
        points: [
          {
            text: "要介護認定の期間短縮に向けた取組について",
            subPoints: [
              "本市の要介護認定の現状について",
              "介護認定調査員の現状について",
              "要介護認定の遅れをなくすための今後の取組について",
            ],
          },
          {
            text: "福祉施設送迎運転に従事する高齢者への支援について",
            subPoints: [
              "福祉施設送迎運転に従事する高齢者の現状について",
              "「生きがいづくりチャレンジ応援事業」を活用した福祉車両運転に従事する高齢者のキャリアアップに向けた取組について",
            ],
          },
        ],
      },
      {
        title: "教育支援のさらなる取組について",
        points: [
          {
            text: "個別の支援や配慮が必要と思われる子どもたちへの就学前の支援について",
            subPoints: [
              "就学相談会の実施状況について",
              "就学の流れと特別支援教育等について学べる保護者向けの「就学前学習会」について",
            ],
          },
          {
            text: "子どもたちに文化に触れる機会を提供する「日立市文化少年団」について",
            subPoints: [
              "令和７年度の加入状況について",
              "「日立市文化少年団」の今後の課題解決に向けた取組について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=579",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-8",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 8,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "生活保護世帯への熱中症対策について",
      "家族介護用品購入費助成事業の拡充について",
      "高齢者の聞こえの支援について",
      "共創プロジェクト「デジタル健康・医療・介護の推進」について",
    ],
    outline: [
      {
        title: "生活保護世帯への熱中症対策について",
        points: [],
      },
      {
        title: "家族介護用品購入費助成事業の拡充について",
        points: [],
      },
      {
        title: "高齢者の聞こえの支援について",
        points: [],
      },
      {
        title: "共創プロジェクト「デジタル健康・医療・介護の推進」について",
        points: [
          {
            text: "健康データの集約・活用について",
            subPoints: [],
          },
          {
            text: "健康アプリの活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=580",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-9",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 9,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害対策について",
      "学校再編推進事業について",
      "共創プロジェクトの推進について",
    ],
    outline: [
      {
        title: "災害対策について",
        points: [
          {
            text: "庁舎安全対策の進捗と期待される効果や課題",
            subPoints: [],
          },
          {
            text: "市内の河川対策の現状と方向性及び課題",
            subPoints: [],
          },
          {
            text: "風水害時の避難所開設と環境改善及び市民への広報",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校再編推進事業について",
        points: [
          {
            text: "学校再編の推進状況と課題",
            subPoints: [],
          },
          {
            text: "学校再編計画見直しの概要と課題",
            subPoints: [],
          },
          {
            text: "統合準備委員会の運営及び市民への情報提供",
            subPoints: [],
          },
        ],
      },
      {
        title: "共創プロジェクトの推進について",
        points: [
          {
            text: "共創プロジェクトの新たな体制と推進状況",
            subPoints: [],
          },
          {
            text: "３つのテーマ及び政策課題等の中長期的な方向性",
            subPoints: [],
          },
          {
            text: "期待される日立市への効果",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=581",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-10",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 10,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "実施されようとしている地域コミュニティの取組について",
      "旧平沢中学校の施設の活用について",
    ],
    outline: [
      {
        title: "実施されようとしている地域コミュニティの取組について",
        points: [
          {
            text: "地域による再生資源集積所の当番廃止後の再生資源回収事業報償金について",
            subPoints: [],
          },
          {
            text: "交流センターの休館日について",
            subPoints: [],
          },
        ],
      },
      {
        title: "旧平沢中学校の施設の活用について",
        points: [
          {
            text: "旧平沢中学校の学校施設開放について",
            subPoints: [
              "これまでの活用状況について",
              "閉校後の学校施設開放の課題について",
            ],
          },
          {
            text: "市民が利用できる施設としての活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=582",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-11",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 11,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "ゼロカーボンシティひたち実現に向けた取組について",
      "日立市心身障害者通院通所交通費助成について",
    ],
    outline: [
      {
        title: "ゼロカーボンシティひたち実現に向けた取組について",
        points: [
          {
            text: "取組の現状について",
            subPoints: [],
          },
          {
            text: "ゼロカーボン実現への考え方について",
            subPoints: [
              "環境面から見た市としての支援の考え方について",
              "産業振興面から見た市としての支援の考え方について",
            ],
          },
        ],
      },
      {
        title: "日立市心身障害者通院通所交通費助成について",
        points: [
          {
            text: "福祉タクシーの現状について",
            subPoints: [],
          },
          {
            text: "日立市心身障害者通院通所交通費助成の拡充について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=583",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-2-teirei-12",
    sessionKey: "hitachi-r7-2-teirei",
    sessionName: "令和7年第2回定例会",
    questionDate: "2025-06-17",
    dayIndex: 2,
    order: 12,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民が安全で安心して暮らせるまちづくりについて",
      "物価高騰対策について",
      "持続的な地域経済の発展に向けた施策について",
    ],
    outline: [
      {
        title: "市民が安全で安心して暮らせるまちづくりについて",
        points: [
          {
            text: "犯罪が起きにくい環境を整備することについて",
            subPoints: [],
          },
          {
            text: "停電時でも稼働する防犯灯及び防犯カメラへの切替えについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "物価高騰対策について",
        points: [
          {
            text: "支援事業の実施状況と効果について",
            subPoints: [],
          },
          {
            text: "地域活性化や人口減少対策を踏まえた今後の支援事業について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続的な地域経済の発展に向けた施策について",
        points: [
          {
            text: "中小企業に対する施策の具体的な成果及び課題について",
            subPoints: [],
          },
          {
            text: "持続的に地域経済を発展させるための新たな施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=584",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1660",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250616_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-daihyo-1",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-10",
    dayIndex: null,
    order: 1,
    memberName: "飛田 謙一",
    familyName: "飛田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "小川市政１０年間の振り返りについて",
      "市政経営への戦略的転換に込めた思いについて",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=557",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1646",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250310_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-daihyo-2",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-10",
    dayIndex: null,
    order: 2,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "市長の施政方針について",
      "財政政策について",
      "子どもの権利を守る環境整備について",
      "地域経済の活性化とにぎわい創出について",
      "上下水道事業について",
    ],
    outline: [
      {
        title: "市長の施政方針について",
        points: [
          {
            text: "日立市再生に向けた今任期中２年間の自己評価について",
            subPoints: [],
          },
          {
            text: "第３期総合戦略について",
            subPoints: [],
          },
        ],
      },
      {
        title: "財政政策について",
        points: [],
      },
      {
        title: "子どもの権利を守る環境整備について",
        points: [],
      },
      {
        title: "地域経済の活性化とにぎわい創出について",
        points: [
          {
            text: "持続可能な市内産業の振興について",
            subPoints: [],
          },
          {
            text: "観光の魅力度向上について",
            subPoints: [],
          },
          {
            text: "経済波及効果について",
            subPoints: [],
          },
        ],
      },
      {
        title: "上下水道事業について",
        points: [
          {
            text: "水道事業の広域化について",
            subPoints: [],
          },
          {
            text: "安全安心な上下水道事業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=558",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1646",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250310_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-daihyo-3",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-10",
    dayIndex: null,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "令和７年度の市政運営について",
      "市内大型商業施設のにぎわい醸成について",
      "コンパクトなまちづくりに向けた今後の取組について",
      "「さくらのまち日立」の在り方について",
    ],
    outline: [
      {
        title: "令和７年度の市政運営について",
        points: [
          {
            text: "経営改革の考え方について",
            subPoints: [],
          },
          {
            text: "財政運営について",
            subPoints: [
              "厳しくなる財政運営の指標について",
              "事業への予算配分に当たっての基本的な考え方について",
            ],
          },
          {
            text: "行政におけるデジタル化の現状及び課題について",
            subPoints: [
              "デジタル化の現状について",
              "デジタル化推進に当たっての課題について",
            ],
          },
        ],
      },
      {
        title: "市内大型商業施設のにぎわい醸成について",
        points: [
          {
            text: "シーマークスクエアの現状について",
            subPoints: [],
          },
          {
            text: "ヒタチエの今後とシーマークスクエアとのすみ分けについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "コンパクトなまちづくりに向けた今後の取組について",
        points: [],
      },
      {
        title: "「さくらのまち日立」の在り方について",
        points: [
          {
            text: "公共財産及び行政施設についての現状について",
            subPoints: [],
          },
          {
            text: "企業や民間に対する考え方と取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=559",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1646",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250310_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-1",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 1,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市内ＪＲ各駅のＡＥＤ設置環境の充実について",
      "道路維持管理業務の効率化について",
      "学校体育館等の貸出しにおける市民の利便性向上について",
      "災害時の避難所トイレの環境整備に向けた取組について",
    ],
    outline: [
      {
        title: "市内ＪＲ各駅のＡＥＤ設置環境の充実について",
        points: [],
      },
      {
        title: "道路維持管理業務の効率化について",
        points: [],
      },
      {
        title: "学校体育館等の貸出しにおける市民の利便性向上について",
        points: [],
      },
      {
        title: "災害時の避難所トイレの環境整備に向けた取組について",
        points: [
          {
            text: "指定避難所へのマンホールトイレ整備の加速化について",
            subPoints: [],
          },
          {
            text: "さらなる共助体制確立に向けた取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=560",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-2",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 2,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "常陸多賀駅周辺地区における整備の状況について",
      "ライフデザインの視点から考えるさらなる少子化対策について",
      "林野火災等への対応について",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=561",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-3",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 3,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "自衛隊への個人情報提供について",
      "介護保険制度について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "自衛隊への個人情報提供について",
        points: [],
      },
      {
        title: "介護保険制度について",
        points: [
          {
            text: "市内の訪問介護事業所の状況について",
            subPoints: [],
          },
          {
            text: "訪問介護サービスを継続して受けるための支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "東海第二発電所の火災発生について",
            subPoints: [],
          },
          {
            text: "日立市原子力災害広域避難計画について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=562",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-4",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 4,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "教育現場の人員配置と環境整備",
      "公立保育園等における一律の午睡の見直し",
    ],
    outline: [
      {
        title: "教育現場の人員配置と環境整備",
        points: [
          {
            text: "学校経理図書事務員の配置",
            subPoints: ["学校図書事務員について", "学校事務員について"],
          },
          {
            text: "不登校児童生徒支援事業について",
            subPoints: [
              "大久保中学校の校内フリースクールの現状",
              "今後の事業の継続",
            ],
          },
        ],
      },
      {
        title: "公立保育園等における一律の午睡の見直し",
        points: [
          {
            text: "午睡の現状",
            subPoints: [],
          },
          {
            text: "午睡の必要がない園児への対応",
            subPoints: [],
          },
          {
            text: "個々の園児に合った午睡時間の選択肢",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=563",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-5",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 5,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市内北部地区で発生した停電について",
      "行政による出会いと結婚応援策について",
      "本市の充実した学校図書館運営について",
    ],
    outline: [
      {
        title: "市内北部地区で発生した停電について",
        points: [
          {
            text: "停電時の市の対応について",
            subPoints: [],
          },
          {
            text: "停電時の東京電力と市の連携について",
            subPoints: [],
          },
        ],
      },
      {
        title: "行政による出会いと結婚応援策について",
        points: [
          {
            text: "いばらき出会いサポートセンターの入会登録料について",
            subPoints: [],
          },
          {
            text: "出会いの相談仲介を行うマリッジサポーターについて",
            subPoints: [],
          },
          {
            text: "従業員の婚活を応援する市内企業の募集について",
            subPoints: [],
          },
        ],
      },
      {
        title: "本市の充実した学校図書館運営について",
        points: [
          {
            text: "学校図書事務員と学校事務員との兼務について",
            subPoints: [
              "国が計画を進めようとする中で専任職員を削減する経緯について",
              "学校図書館運営に関わることのできる司書教諭の現状について",
              "専任職員削減後の「心の居場所」としての学校図書館について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=564",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-6",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-11",
    dayIndex: 1,
    order: 6,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "経営改革に向けた取組について",
      "新年度予算編成について",
      "東海第二原発再稼働について",
    ],
    outline: [
      {
        title: "経営改革に向けた取組について",
        points: [
          {
            text: "日立市の自治体経営の理念と課題及び経緯と方向性",
            subPoints: [],
          },
          {
            text: "第９次までの行財政改革の成果と検証及び課題",
            subPoints: [],
          },
          {
            text: "今までの政策・事業の評価の検証と課題",
            subPoints: [],
          },
          {
            text: "会計年度任用職員削減と働き方改革との整合性(教職員、市職員等との)",
            subPoints: [],
          },
          {
            text: "組織改革の狙いと期待される効果",
            subPoints: [],
          },
        ],
      },
      {
        title: "新年度予算編成について",
        points: [
          {
            text: "各種財政指標の分析を含めた令和５年度決算の検証",
            subPoints: [],
          },
          {
            text: "予算の編成・査定方針と基準及び編成の成果と課題",
            subPoints: [],
          },
          {
            text: "新年度の主要事業と費目別要求額と査定額及び理由",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "火災事故の経過(原電からの報告、説明等)と市長の見解",
            subPoints: [],
          },
          {
            text: "原子力規制委員長や県知事の発言等への見解",
            subPoints: [],
          },
          {
            text: "県及び市の広域避難計画の実効性の担保",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=565",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1648",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-7",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-12",
    dayIndex: 2,
    order: 7,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "山林火災時等の自主避難者の受入れについて",
      "市営住宅駐車場の利用について",
    ],
    outline: [
      {
        title: "山林火災時等の自主避難者の受入れについて",
        points: [
          {
            text: "山林火災時の避難所の開設基準について",
            subPoints: [],
          },
          {
            text: "交流センターの自主避難所としての活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市営住宅駐車場の利用について",
        points: [
          {
            text: "介護用駐車場の確保について",
            subPoints: [],
          },
          {
            text: "駐車場の使用料を市で徴収することについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=566",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1650",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-8",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-12",
    dayIndex: 2,
    order: 8,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "イトヨの里泉が森公園の里親活動への支援について",
      "事業者の承継に係る支援について",
      "超高齢社会におけるひとり暮らし高齢者へ安心を届ける支援について",
    ],
    outline: [
      {
        title: "イトヨの里泉が森公園の里親活動への支援について",
        points: [],
      },
      {
        title: "事業者の承継に係る支援について",
        points: [
          {
            text: "本市における事業承継の実態把握及び取組状況について",
            subPoints: [],
          },
          {
            text: "現状の課題及び今後の支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "超高齢社会におけるひとり暮らし高齢者へ安心を届ける支援について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=567",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1650",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r7-1-teirei-9",
    sessionKey: "hitachi-r7-1-teirei",
    sessionName: "令和7年第1回定例会",
    questionDate: "2025-03-12",
    dayIndex: 2,
    order: 9,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "適応指導教室・ちゃれんじくらぶのさらなる拡充策について",
      "市民の視力・聴力低下への対応について",
    ],
    outline: [
      {
        title: "適応指導教室・ちゃれんじくらぶのさらなる拡充策について",
        points: [
          {
            text: "一人一人に応じた学習支援について",
            subPoints: [],
          },
          {
            text: "学校との連携について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の視力・聴力低下への対応について",
        points: [
          {
            text: "子どもたちの視力低下について",
            subPoints: [
              "本市児童生徒の視力の現状について",
              "学校等における今後の視力低下予防対策について",
            ],
          },
          {
            text: "加齢性難聴等の早期発見のための聴力検査の実施について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=568",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1650",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1015828.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/015/828/20250311_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-1",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 1,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域医療について",
      "高齢者の聞こえを支援することについて",
      "安全安心なまちづくりについて",
      "福祉のまち日立について",
    ],
    outline: [
      {
        title: "地域医療について",
        points: [
          {
            text: "生活を支える慢性期医療について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者の聞こえを支援することについて",
        points: [],
      },
      {
        title: "安全安心なまちづくりについて",
        points: [
          {
            text: "水田地区の水災害対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉のまち日立について",
        points: [
          {
            text: "児童発達支援センターの設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=541",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-2",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 2,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["国民健康保険について"],
    outline: [
      {
        title: "国民健康保険について",
        points: [
          {
            text: "被保険者の状況について",
            subPoints: [],
          },
          {
            text: "保険料の負担軽減について",
            subPoints: [],
          },
          {
            text: "健康保険証の新規発行終了について",
            subPoints: [],
          },
          {
            text: "マイナ保険証について",
            subPoints: [],
          },
          {
            text: "長期滞納者について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=542",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-3",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 3,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "人口減少時代における今後の自治体運営の在り方について",
      "生涯学習の場としての暇修館の活用について",
      "地域幸福度(Ｗｅｌｌ―ｂｅｉｎｇ)向上のための新たな指標取り入れについて",
      "時代に沿った新たな公園の在り方について",
    ],
    outline: [
      {
        title: "人口減少時代における今後の自治体運営の在り方について",
        points: [],
      },
      {
        title: "生涯学習の場としての暇修館の活用について",
        points: [
          {
            text: "活用状況について",
            subPoints: [],
          },
          {
            text: "今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "地域幸福度(Ｗｅｌｌ―ｂｅｉｎｇ)向上のための新たな指標取り入れについて",
        points: [
          {
            text: "これまでの取組について",
            subPoints: [],
          },
          {
            text: "市民の地域幸福度(Ｗｅｌｌ－ｂｅｉｎｇ)向上のための指標活用の考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "時代に沿った新たな公園の在り方について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=543",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-4",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 4,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "財政政策について",
      "市民生活における身近な不安解消に向けた取組について",
      "利用者目線での各助成制度の改善について",
    ],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "令和７年度の予算編成について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民生活における身近な不安解消に向けた取組について",
        points: [
          {
            text: "防犯まちづくりのさらなる推進に向けた取組について",
            subPoints: [],
          },
          {
            text: "ペットの火葬等に対する不安解消について",
            subPoints: [],
          },
        ],
      },
      {
        title: "利用者目線での各助成制度の改善について",
        points: [
          {
            text: "ひたちすこやか赤ちゃんクーポン券について",
            subPoints: [],
          },
          {
            text: "高齢者おでかけ支援事業タクシー乗車費助成券について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=544",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-5",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 5,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "デジタル郵便の導入について",
      "市営住宅における施策の方向性について",
      "防災・減災に向けた浸水対策について",
    ],
    outline: [
      {
        title: "デジタル郵便の導入について",
        points: [],
      },
      {
        title: "市営住宅における施策の方向性について",
        points: [
          {
            text: "家賃補助制度の導入について",
            subPoints: [],
          },
          {
            text: "核となる団地のリノベーションについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災に向けた浸水対策について",
        points: [
          {
            text: "住宅に関する自主防災への支援について",
            subPoints: [],
          },
          {
            text: "浸水対策工事への取組に関する市民相談について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=545",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-6",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-09",
    dayIndex: 1,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市民会館の利用について",
      "小中学校における障害のある児童生徒への対応について",
      "市に勤務する男性職員の育児休業取得について",
    ],
    outline: [
      {
        title: "日立市民会館の利用について",
        points: [
          {
            text: "エレベーター設置の可能性について",
            subPoints: [],
          },
          {
            text: "２階席移動のための対応策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小中学校における障害のある児童生徒への対応について",
        points: [
          {
            text: "医療的ケア・肢体不自由等の障害のある児童生徒の校外学習について",
            subPoints: [
              "校外学習時の学校対応の現状について",
              "校外学習時に民間事業所のサポートスタッフが同行することについて",
              "サポートスタッフの費用補助について",
            ],
          },
        ],
      },
      {
        title: "市に勤務する男性職員の育児休業取得について",
        points: [
          {
            text: "行政部門の男性職員の育児休業取得について",
            subPoints: [
              "育児休業取得の現状について",
              "今後の取得率向上に向けた取組について",
            ],
          },
          {
            text: "消防部門の男性職員の育児休業取得について",
            subPoints: [
              "育児休業取得の現状について",
              "今後の取得率向上に向けた取組について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=546",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1636",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-7",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 7,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["東滑川海浜緑地について", "安心して子育てのできる環境整備について"],
    outline: [
      {
        title: "東滑川海浜緑地について",
        points: [
          {
            text: "施設のリニューアルについて",
            subPoints: [],
          },
          {
            text: "園内でのテントの設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安心して子育てのできる環境整備について",
        points: [
          {
            text: "保育園の長期欠席について",
            subPoints: [
              "本市の退所条件等について",
              "里帰り出産等の長期欠席を認めることについて",
            ],
          },
          {
            text: "市有施設授乳室への緊急用ボタン設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=547",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-8",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 8,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害時の対応について",
      "日立市の観光物産振興について",
      "増加傾向にある空き家への対応について",
    ],
    outline: [
      {
        title: "災害時の対応について",
        points: [
          {
            text: "災害支援員の導入について",
            subPoints: [],
          },
          {
            text: "ペットと一緒に避難できる避難所の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の観光物産振興について",
        points: [
          {
            text: "日立市における観光物産振興の現状と課題について",
            subPoints: [],
          },
          {
            text: "日立市における今後の観光物産振興について",
            subPoints: [],
          },
        ],
      },
      {
        title: "増加傾向にある空き家への対応について",
        points: [
          {
            text: "「第２期空家等対策計画」策定後の課題について",
            subPoints: [],
          },
          {
            text: "空き家に対する補助金の利用状況及び新たな施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=548",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-9",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 9,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "犯罪被害から市民を守るための対策について",
      "更年期障害の理解を深める取組について",
    ],
    outline: [
      {
        title: "犯罪被害から市民を守るための対策について",
        points: [
          {
            text: "児童生徒が闇バイト等の犯罪に巻き込まれないための教育について",
            subPoints: [],
          },
          {
            text: "日立市安全・安心・住まいる助成制度について",
            subPoints: [
              "助成制度の申請状況について",
              "助成制度のオンライン申請について",
            ],
          },
        ],
      },
      {
        title: "更年期障害の理解を深める取組について",
        points: [
          {
            text: "更年期障害の認識について",
            subPoints: [],
          },
          {
            text: "相談窓口の現状について",
            subPoints: [],
          },
          {
            text: "理解を深めるための今後の取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=549",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-10",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 10,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "公立小中学校の校則の見直しについて",
      "インクルーシブ遊具導入促進について",
    ],
    outline: [
      {
        title: "公立小中学校の校則の見直しについて",
        points: [
          {
            text: "公立小中学校においての校則の見直し",
            subPoints: [],
          },
          {
            text: "校則の中に含まれる合理的でない部分の見直し",
            subPoints: [],
          },
          {
            text: "校則について子どもの人権に配慮した見直し",
            subPoints: [],
          },
          {
            text: "児童生徒主体のゼロベースでの校則の見直し",
            subPoints: [],
          },
          {
            text: "教育委員会におけるガイドラインの作成",
            subPoints: [],
          },
          {
            text: "今年度中の公立小中学校における学校ホームページでの校則の公開",
            subPoints: [],
          },
        ],
      },
      {
        title: "インクルーシブ遊具導入促進について",
        points: [
          {
            text: "公園遊具設置の際のインクルーシブ遊具の導入",
            subPoints: [],
          },
          {
            text: "設置計画初期段階でより多くの当事者から意見を収集する方法",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=550",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-11",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 11,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市民の交通安全意識の向上について",
      "市営住宅の運営について",
      "投票環境の整備について",
    ],
    outline: [
      {
        title: "市民の交通安全意識の向上について",
        points: [
          {
            text: "交通安全に対する取組の現状について",
            subPoints: [],
          },
          {
            text: "道路交通法改正による交通安全の意識の向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市営住宅の運営について",
        points: [
          {
            text: "市営住宅の管理戸数について",
            subPoints: [],
          },
          {
            text: "市営住宅入居の現状について",
            subPoints: [],
          },
          {
            text: "公営住宅間の住み替えについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "投票環境の整備について",
        points: [
          {
            text: "指定病院・老人ホーム等での不在者投票の現状について",
            subPoints: [],
          },
          {
            text: "コミュニケーションボード等の導入について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=551",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-4-teirei-12",
    sessionKey: "hitachi-r6-4-teirei",
    sessionName: "令和6年第4回定例会",
    questionDate: "2024-12-10",
    dayIndex: 2,
    order: 12,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "共創プロジェクトについて",
      "東海第二原発再稼働等について",
      "小中学校の統廃合について",
      "ひたちシーサイドマラソン２０２４について",
    ],
    outline: [
      {
        title: "共創プロジェクトについて",
        points: [
          {
            text: "３つのテーマ事業の推進体制と経過",
            subPoints: [],
          },
          {
            text: "推進事業の現状と課題",
            subPoints: [],
          },
          {
            text: "これからの推進事業の進め方と広報啓発",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働等について",
        points: [
          {
            text: "日本原電等の安全対策などの経過",
            subPoints: [],
          },
          {
            text: "原子力災害広域避難計画住民説明会の概要",
            subPoints: [],
          },
          {
            text: "原子力安全対策懇談会の公開等",
            subPoints: [],
          },
        ],
      },
      {
        title: "小中学校の統廃合について",
        points: [
          {
            text: "「久慈中」校名存続への署名活動等の経過と見解",
            subPoints: [],
          },
          {
            text: "これからの統廃合の進め方",
            subPoints: [],
          },
        ],
      },
      {
        title: "ひたちシーサイドマラソン２０２４について",
        points: [
          {
            text: "全体の概要及び課題と成果",
            subPoints: [],
          },
          {
            text: "次年度に向けて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=552",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1638",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20241202_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-1",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 1,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ＩＣＴ技術を活用した防災対策について",
      "救急体制の現状について",
      "持続可能なコミュニティ活動の実現に向けて",
    ],
    outline: [
      {
        title: "ＩＣＴ技術を活用した防災対策について",
        points: [
          {
            text: "現在の災害関連情報の提供方法について",
            subPoints: [],
          },
          {
            text: "現状を踏まえた課題及び効果的な災害関連情報の提供について",
            subPoints: [],
          },
        ],
      },
      {
        title: "救急体制の現状について",
        points: [
          {
            text: "１１９番映像通報システムの対応状況について",
            subPoints: [],
          },
          {
            text: "情報技術を活用した救急活動について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続可能なコミュニティ活動の実現に向けて",
        points: [
          {
            text: "新しい世代をコミュニティ活動に活かす取組について",
            subPoints: [],
          },
          {
            text: "コミュニティ間の連携について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=525",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-2",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 2,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "デジタル化の推進について",
      "公設児童クラブの利便性向上について",
      "旧中里小学校を活用した地域の活性化について",
    ],
    outline: [
      {
        title: "デジタル化の推進について",
        points: [
          {
            text: "デジタル技術を活用した交流センターの活性化について",
            subPoints: [
              "リモート窓口の設置について",
              "施設予約の利便性向上について",
            ],
          },
          {
            text: "福祉分野におけるオンライン申請の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公設児童クラブの利便性向上について",
        points: [
          {
            text: "対象要件の拡充について",
            subPoints: [],
          },
          {
            text: "一時預かりの拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "旧中里小学校を活用した地域の活性化について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=526",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-3",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 3,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域防災力向上について",
      "福祉のまち日立について",
      "安全安心な環境づくりについて",
    ],
    outline: [
      {
        title: "地域防災力向上について",
        points: [
          {
            text: "風水害への備えの見直し、強化する取組について",
            subPoints: [],
          },
          {
            text: "女性の視点から見る防災・減災について",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉のまち日立について",
        points: [
          {
            text: "超高齢社会の介護人材不足問題解決に向けて",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全安心な環境づくりについて",
        points: [
          {
            text: "ＡＥＤ利用実績と応急手当救命講習の実施状況について",
            subPoints: [],
          },
          {
            text: "ＡＥＤを利用しやすい環境づくりについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=527",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-4",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 4,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者等の行方不明事案への対応について",
      "市民の移動手段の確保について",
      "地域担当職員制度の導入について",
      "市民・日立市・未来のために活躍する職員力・組織力の強化について",
    ],
    outline: [
      {
        title: "高齢者等の行方不明事案への対応について",
        points: [],
      },
      {
        title: "市民の移動手段の確保について",
        points: [],
      },
      {
        title: "地域担当職員制度の導入について",
        points: [
          {
            text: "地域の実情・課題・問題を把握しより良い環境をつくるための地域(小学校学区単位)を担当する職員制度の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民・日立市・未来のために活躍する職員力・組織力の強化について",
        points: [
          {
            text: "心があり活躍できる職員採用への取組について",
            subPoints: [],
          },
          {
            text: "業務本来の目的を認識した仕事への取組、効果を意識した個々の職員・組織の取組強化の重要性について",
            subPoints: [],
          },
          {
            text: "事務事業に対する、失敗・改善すべき点の洗い出し・情報を共有する事の大切さについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=528",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-5",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 5,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "公立小中学校体育館へのエアコン設置について",
      "公園トイレ整備について",
      "地方就職学生支援事業について",
    ],
    outline: [
      {
        title: "公立小中学校体育館へのエアコン設置について",
        points: [
          {
            text: "学校体育館へのエアコン設置の実施設計の成果について",
            subPoints: [],
          },
          {
            text: "夏季の公設児童クラブ等における学校体育館利用の状況について",
            subPoints: [],
          },
          {
            text: "学校施設環境改善交付金を活用したエアコン設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公園トイレ整備について",
        points: [
          {
            text: "公園トイレの現状について",
            subPoints: [],
          },
          {
            text: "コンビニトイレ協力店登録事業について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地方就職学生支援事業について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=529",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-6",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-09",
    dayIndex: 1,
    order: 6,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市庁舎安全対策計画について",
      "市営斎場の利便性の向上について",
      "さくらを未来に継承するための取組について",
      "認知症の人に寄り添った地域社会の構築について",
    ],
    outline: [
      {
        title: "日立市庁舎安全対策計画について",
        points: [],
      },
      {
        title: "市営斎場の利便性の向上について",
        points: [
          {
            text: "今後の火葬需要への対応について",
            subPoints: [],
          },
          {
            text: "日立市中央斎場のバリアフリー化について",
            subPoints: [],
          },
          {
            text: "火葬場使用料について",
            subPoints: [],
          },
        ],
      },
      {
        title: "さくらを未来に継承するための取組について",
        points: [
          {
            text: "さくらのストーリー性を活かした魅力発信について",
            subPoints: [],
          },
          {
            text: "テングス病や害虫の対策について",
            subPoints: [],
          },
          {
            text: "さくらを守り育てる基金の創設について",
            subPoints: [],
          },
          {
            text: "樹木医の育成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "認知症の人に寄り添った地域社会の構築について",
        points: [
          {
            text: "認知症に関する知識及び理解をさらに深める取組の推進について",
            subPoints: [],
          },
          {
            text: "認知症の人の尊厳ある暮らしを守るケア技法であるユマニチュードの普及について",
            subPoints: [],
          },
          {
            text: "地域における認知症ピアサポート環境の整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=530",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1626",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-7",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 7,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["保育行政について", "東海第二発電所再稼働問題について"],
    outline: [
      {
        title: "保育行政について",
        points: [
          {
            text: "市内の公立・私立保育園等の職員の配置基準改正後の状況について",
            subPoints: [],
          },
          {
            text: "保育施設での事故を減らす取組について",
            subPoints: [],
          },
          {
            text: "保育士の負担軽減について",
            subPoints: [],
          },
          {
            text: "保育園等の副食費について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "安全性向上対策工事完了時期の延期に関する市への説明について",
            subPoints: [],
          },
          {
            text: "防潮堤の基礎工事を見直す事による安全性の確保について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=531",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-8",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 8,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市職員における女性活躍の推進について",
      "学校体育館への冷房機器の設置について",
    ],
    outline: [
      {
        title: "日立市職員における女性活躍の推進について",
        points: [
          {
            text: "女性職員の幹部への登用",
            subPoints: [],
          },
          {
            text: "女性キャリアのためのポジティブアクション",
            subPoints: ["女性枠試行", "研修の実施"],
          },
          {
            text: "非正規雇用問題の改善に向けた取組",
            subPoints: [],
          },
          {
            text: "女性職員の防災担当部署への配置",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校体育館への冷房機器の設置について",
        points: [
          {
            text: "設置計画",
            subPoints: [],
          },
          {
            text: "早急に現状を改善するための措置",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=532",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-9",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 9,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "県発表の救急搬送における選定療養費の取扱いについて",
      "道路施設の維持管理について",
      "福祉行政の新たな取組について",
    ],
    outline: [
      {
        title: "県発表の救急搬送における選定療養費の取扱いについて",
        points: [
          {
            text: "日立総合病院における救急搬送の状況について",
            subPoints: [],
          },
          {
            text: "本市の対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "道路施設の維持管理について",
        points: [
          {
            text: "道路施設維持管理の現状について",
            subPoints: [],
          },
          {
            text: "道路センターについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉行政の新たな取組について",
        points: [
          {
            text: "若年がん患者への在宅療養生活支援について",
            subPoints: [],
          },
          {
            text: "「こども誰でも通園制度」の進捗状況について",
            subPoints: [],
          },
          {
            text: "公立保育園での完全給食に向けた取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=533",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-10",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 10,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市の防災体制の充実について",
      "５０歳以上の市民への帯状疱疹ワクチン接種について",
    ],
    outline: [
      {
        title: "日立市の防災体制の充実について",
        points: [
          {
            text: "公共施設等を利用した車両避難場所の確保について",
            subPoints: [],
          },
          {
            text: "学校統合後の避難所の扱いについて",
            subPoints: [],
          },
          {
            text: "災害時における「自助」の意識の醸成について",
            subPoints: [
              "市の避難所における備蓄品の状況について",
              "「自助」の意識の醸成について",
            ],
          },
          {
            text: "ユニボイスを活用した「耳で聴くハザードマップ」の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "５０歳以上の市民への帯状疱疹ワクチン接種について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=534",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-11",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 11,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "デジタル改善目安箱導入による市民の声の収集について",
      "子育て世帯に寄り添った利便性向上について",
      "魅力ある公園を維持するための取組について",
    ],
    outline: [
      {
        title: "デジタル改善目安箱導入による市民の声の収集について",
        points: [],
      },
      {
        title: "子育て世帯に寄り添った利便性向上について",
        points: [
          {
            text: "保育園における一時預かりのデジタル化について",
            subPoints: [],
          },
          {
            text: "Ｈｉタッチらんど・ハレニコ！の利便性向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "魅力ある公園を維持するための取組について",
        points: [
          {
            text: "除草作業の人的負担軽減に向けた取組について",
            subPoints: [],
          },
          {
            text: "将来の維持管理を見据えた整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=535",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-3-teirei-12",
    sessionKey: "hitachi-r6-3-teirei",
    sessionName: "令和6年第3回定例会",
    questionDate: "2024-09-10",
    dayIndex: 2,
    order: 12,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害対策について",
      "東海第二原発再稼働について",
      "次年度予算編成について",
      "部活動の地域移行について",
    ],
    outline: [
      {
        title: "災害対策について",
        points: [
          {
            text: "巨大地震等への対応と今後の対策",
            subPoints: [],
          },
          {
            text: "台風等、水害対策の現状と課題",
            subPoints: [],
          },
          {
            text: "避難所の環境改善等",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "日本原電の安全性向上対策工事の工期延長等への見解",
            subPoints: [],
          },
          {
            text: "原子力災害広域避難ガイドマップの作成",
            subPoints: [],
          },
        ],
      },
      {
        title: "次年度予算編成について",
        points: [
          {
            text: "現年度の歳入、歳出予算の見通し",
            subPoints: [],
          },
          {
            text: "各種事業の費用対効果の検証と編成方針",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の地域移行について",
        points: [
          {
            text: "国の実行会議における論点整理への見解",
            subPoints: [],
          },
          {
            text: "文化活動の取組の現状と課題等",
            subPoints: [],
          },
          {
            text: "実効性ある運営体制等の構築",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=536",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1628",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240902_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-1",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 1,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市の道路行政における生活道路の整備方針と修繕について",
      "日立市の水田稲作の現状と新たな取組について",
      "「自立持続可能性自治体」日立市へ変わるための施策について",
    ],
    outline: [
      {
        title: "日立市の道路行政における生活道路の整備方針と修繕について",
        points: [
          {
            text: "生活道路の現状と整備方針について",
            subPoints: [],
          },
          {
            text: "舗装道路の計画的な修繕について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の水田稲作の現状と新たな取組について",
        points: [
          {
            text: "水田稲作の現状と課題について",
            subPoints: [],
          },
          {
            text: "新たな施策への取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "「自立持続可能性自治体」日立市へ変わるための施策について",
        points: [
          {
            text: "時代の変化に応じた中小企業に対する施策について",
            subPoints: [],
          },
          {
            text: "活気あるまち「日立」にするための新たな業種の企業を誘致する施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=510",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-2",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 2,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市職員の時間外勤務削減について",
      "いばらきパートナーシップ宣誓制度利用者への福利厚生について",
    ],
    outline: [
      {
        title: "市職員の時間外勤務削減について",
        points: [
          {
            text: "市職員の時間外勤務の現状",
            subPoints: [],
          },
          {
            text: "時間外勤務の上限超過についての市としての認識",
            subPoints: [],
          },
          {
            text: "毎月の時間外勤務の上限超過に係る要因の整理・分析及び検証",
            subPoints: [],
          },
          {
            text: "庁内での情報共有",
            subPoints: [],
          },
          {
            text: "業務削減・業務改善の方向性",
            subPoints: [],
          },
          {
            text: "具体的な対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "いばらきパートナーシップ宣誓制度利用者への福利厚生について",
        points: [
          {
            text: "市としての見解",
            subPoints: [],
          },
          {
            text: "今後の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=511",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-3",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "ひたちナビのさらなる充実策について",
      "住宅用火災警報器の普及について",
    ],
    outline: [
      {
        title: "ひたちナビのさらなる充実策について",
        points: [
          {
            text: "スマート窓口との連携について",
            subPoints: [],
          },
          {
            text: "防災機能の向上について",
            subPoints: [
              "防災行政無線の放送内容のお知らせについて",
              "マイ・タイムライン作成機能の付与について",
              "防災ヘルプ機能の付与について",
            ],
          },
        ],
      },
      {
        title: "住宅用火災警報器の普及について",
        points: [
          {
            text: "住宅用火災警報器の普及活動について",
            subPoints: [],
          },
          {
            text: "全戸設置に向けた今後の取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=512",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-4",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 4,
    memberName: "永山 堯康",
    familyName: "永山",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "地方創生に向けた今後の取組について",
      "人口減少対策における産業振興について",
      "小中学校における「総合的な学力」の育成について",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=513",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-5",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 5,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "マイナンバーカードの利活用について",
      "東海第二発電所の安全対策について",
      "有機フッ素化合物(ＰＦＡＳ)による環境汚染に対しての住民不安への対応について",
    ],
    outline: [
      {
        title: "マイナンバーカードの利活用について",
        points: [
          {
            text: "マイナンバーカードの交付状況について",
            subPoints: [],
          },
          {
            text: "本市における利活用の状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の安全対策について",
        points: [
          {
            text: "安全性向上対策工事における防潮堤工事の状況等について",
            subPoints: [],
          },
          {
            text: "火災発生への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "有機フッ素化合物(ＰＦＡＳ)による環境汚染に対しての住民不安への対応について",
        points: [
          {
            text: "浄水場の原水におけるＰＦＯＳ、ＰＦＯＡの検査について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=514",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-6",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-10",
    dayIndex: 1,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "本市の小児医療について",
      "福祉避難所について",
      "福祉相談窓口のさらなる充実策について",
      "小中学校における休み(欠席)の取扱いについて",
    ],
    outline: [
      {
        title: "本市の小児医療について",
        points: [
          {
            text: "小児医療を取り巻く状況について",
            subPoints: [],
          },
          {
            text: "今後の小児医療への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉避難所について",
        points: [
          {
            text: "市民への福祉避難所の周知について",
            subPoints: [],
          },
          {
            text: "福祉避難所の備蓄品・資機材等の実態調査について",
            subPoints: [],
          },
          {
            text: "福祉避難所開設運営訓練の実施について",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉相談窓口のさらなる充実策について",
        points: [],
      },
      {
        title: "小中学校における休み(欠席)の取扱いについて",
        points: [
          {
            text: "今年度から導入された「ラーケーション」について",
            subPoints: [],
          },
          {
            text: "忌引きの取扱いについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=515",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1614",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-7",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 7,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "加齢性難聴について",
      "障害者や高齢者などの投票所へ行くことが困難な方への対応について",
      "福祉のまち日立について",
    ],
    outline: [
      {
        title: "加齢性難聴について",
        points: [
          {
            text: "高齢者の聞こえの支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "障害者や高齢者などの投票所へ行くことが困難な方への対応について",
        points: [
          {
            text: "投票所へ行くことが困難な方への対応の現状について",
            subPoints: [],
          },
          {
            text: "オンデマンド型移動期日前投票所の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "福祉のまち日立について",
        points: [
          {
            text: "本市における５歳児健康診査について",
            subPoints: [],
          },
          {
            text: "低出生体重児の就学について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=516",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-8",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 8,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "戦略的なシティプロモーションについて",
      "自伐型林業事業について",
      "「国際交流都市　ひたち」の歩みと未来について",
    ],
    outline: [
      {
        title: "戦略的なシティプロモーションについて",
        points: [
          {
            text: "現状の分析について",
            subPoints: [],
          },
          {
            text: "情報収集の在り方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "自伐型林業事業について",
        points: [
          {
            text: "事業の進捗状況について",
            subPoints: [],
          },
          {
            text: "今後の仕組みづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "「国際交流都市　ひたち」の歩みと未来について",
        points: [
          {
            text: "これまでの姉妹都市の交流について",
            subPoints: [],
          },
          {
            text: "在住外国人へのサポートの取組と課題について",
            subPoints: [],
          },
          {
            text: "友好都市交流の新たな可能性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=517",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-9",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 9,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "ＬＩＮＥを活用した情報発信力の強化について",
      "ＳＮＳを活用した広聴機能の強化について",
      "持続可能な地域交通の確保に向けた取組について",
    ],
    outline: [
      {
        title: "ＬＩＮＥを活用した情報発信力の強化について",
        points: [
          {
            text: "若者にも届く情報発信について",
            subPoints: [],
          },
          {
            text: "ニーズに合わせた情報提供について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＳＮＳを活用した広聴機能の強化について",
        points: [],
      },
      {
        title: "持続可能な地域交通の確保に向けた取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=518",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-10",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 10,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "消防施設の浸水対策について",
      "災害時における情報収集と提供について",
      "断水時における応急給水拠点の設定について",
      "上下水道事業のＧＸ化について",
    ],
    outline: [
      {
        title: "消防施設の浸水対策について",
        points: [],
      },
      {
        title: "災害時における情報収集と提供について",
        points: [
          {
            text: "ＳＮＳを活用した災害情報の自動収集について",
            subPoints: [],
          },
          {
            text: "防災士や消防団の協力による災害情報の収集について",
            subPoints: [],
          },
          {
            text: "収集された災害情報の提供について",
            subPoints: [],
          },
        ],
      },
      {
        title: "断水時における応急給水拠点の設定について",
        points: [],
      },
      {
        title: "上下水道事業のＧＸ化について",
        points: [
          {
            text: "上下水道施設への小水力発電設備導入について",
            subPoints: [],
          },
          {
            text: "浄水場への太陽光発電パネル設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=519",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-11",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 11,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "本庁舎浸水対策に関する在り方検討ワーキングの中間報告について",
      "学校再編について",
      "部活動の地域移行について",
      "新産業廃棄物最終処分場整備について",
    ],
    outline: [
      {
        title: "本庁舎浸水対策に関する在り方検討ワーキングの中間報告について",
        points: [
          {
            text: "２０２３年９．８豪雨による浸水と要因の検証",
            subPoints: [],
          },
          {
            text: "ワーキングにおける河川対策の検討過程等",
            subPoints: [],
          },
          {
            text: "庁舎対策等、今後の検討作業工程と方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校再編について",
        points: [
          {
            text: "今までの統合準備等の経過と検証及び課題",
            subPoints: [],
          },
          {
            text: "久慈中と坂本中統合に対する地元の動きと見解",
            subPoints: [],
          },
          {
            text: "学校再編のロードマップと統合準備の進め方",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の地域移行について",
        points: [
          {
            text: "日立市の目指す地域移行の理念と目的等",
            subPoints: [],
          },
          {
            text: "改革集中期間以降を見据えた重点課題と方向性",
            subPoints: [],
          },
          {
            text: "モデル事業の概要と検証課題",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場整備について",
        points: [
          {
            text: "整備事業における安全対策等と諸課題",
            subPoints: [],
          },
          {
            text: "諏訪地区など周辺エリアに対する対応と課題",
            subPoints: [],
          },
          {
            text: "新設道路工事に伴う諸課題と対応",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=520",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-2-teirei-12",
    sessionKey: "hitachi-r6-2-teirei",
    sessionName: "令和6年第2回定例会",
    questionDate: "2024-06-11",
    dayIndex: 2,
    order: 12,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市民の新たな移動手段の確保について",
      "小学生の登校時間について",
      "市内における猫対策について",
    ],
    outline: [
      {
        title: "市民の新たな移動手段の確保について",
        points: [
          {
            text: "バス減便による市民への影響について",
            subPoints: [],
          },
          {
            text: "定額タクシーの導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小学生の登校時間について",
        points: [
          {
            text: "本市の現状について",
            subPoints: [],
          },
          {
            text: "今後の対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内における猫対策について",
        points: [
          {
            text: "猫の登録制度について",
            subPoints: [],
          },
          {
            text: "超音波式猫被害軽減器(猫除け器)の貸出しについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=521",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1616",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240610_0001.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-1",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 1,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["不登校支援について", "運動公園野球場再整備事業について"],
    outline: [
      {
        title: "不登校支援について",
        points: [
          {
            text: "情報提供体制の整備",
            subPoints: ["行政主体による支援", "民間団体による支援"],
          },
          {
            text: "継続的な支援のための情報の共有",
            subPoints: [],
          },
          {
            text: "不登校支援を行う民間団体への補助",
            subPoints: [],
          },
          {
            text: "児童生徒の「主体的な学び」の積極的な導入",
            subPoints: [],
          },
        ],
      },
      {
        title: "運動公園野球場再整備事業について",
        points: [
          {
            text: "事業全体の財源構造",
            subPoints: [],
          },
          {
            text: "事業見直しの必要性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=499",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-2",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 2,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "防災対策について",
      "東海第二原発再稼働について",
      "学校と市役所の休職等について",
      "日立市の公共交通政策について",
    ],
    outline: [
      {
        title: "防災対策について",
        points: [
          {
            text: "震災と豪雨災害等の教訓から今後の防災対策",
            subPoints: [],
          },
          {
            text: "自助、共助、公助の基本的役割分担と推進",
            subPoints: [],
          },
          {
            text: "避難所の在り方",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "再稼働の安全性の判断と根拠及び事前了解権",
            subPoints: [],
          },
          {
            text: "広域避難計画案の諸課題と実効性の担保",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校と市役所の休職等について",
        points: [
          {
            text: "小中学校等における教職員の休職等の実態と対策",
            subPoints: [],
          },
          {
            text: "市役所における市職員の休職等の実態と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の公共交通政策について",
        points: [
          {
            text: "公共交通の現状と課題及び対策",
            subPoints: [],
          },
          {
            text: "中長期的公共交通政策",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=500",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-3",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 3,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "開催されなかった２０２１年日立市成人祝について",
      "公立小中学校内のエアコン清掃について",
      "在宅寝たきり老人等介護慰労金支給事業について",
    ],
    outline: [
      {
        title: "開催されなかった２０２１年日立市成人祝について",
        points: [
          {
            text: "中止に伴う代替事業について",
            subPoints: [],
          },
          {
            text: "代替行事の開催について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公立小中学校内のエアコン清掃について",
        points: [
          {
            text: "現状について",
            subPoints: [],
          },
          {
            text: "民間委託について",
            subPoints: [],
          },
        ],
      },
      {
        title: "在宅寝たきり老人等介護慰労金支給事業について",
        points: [
          {
            text: "現状について",
            subPoints: [],
          },
          {
            text: "市民への周知について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=501",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-4",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 4,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "災害時の避難所におけるトイレ対策について",
      "障がい者就労支援のためのチャレンジド・オフィスひたちについて",
      "リニューアルオープン後の久慈サンピア日立について",
      "多様な経験を有する社会人経験枠の職員採用について",
    ],
    outline: [
      {
        title: "災害時の避難所におけるトイレ対策について",
        points: [
          {
            text: "マンホールトイレの整備について",
            subPoints: [
              "本市のマンホールトイレの整備状況について",
              "避難所となる施設へのマンホールトイレ整備の今後の方向性について",
            ],
          },
          {
            text: "トイレトレーラーの導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "障がい者就労支援のためのチャレンジド・オフィスひたちについて",
        points: [
          {
            text: "チャレンジド・オフィスひたちの現状について",
            subPoints: [],
          },
          {
            text: "支援職員体制にソーシャルワーカーを配置することについて",
            subPoints: [],
          },
          {
            text: "手狭なオフィススペースについて",
            subPoints: [],
          },
          {
            text: "庁舎内やエレベーターへのチャレンジド・オフィスひたちの案内表示について",
            subPoints: [],
          },
        ],
      },
      {
        title: "リニューアルオープン後の久慈サンピア日立について",
        points: [
          {
            text: "久慈サンピア日立の現状について",
            subPoints: [],
          },
          {
            text: "利用者増に向けたさらなる取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "多様な経験を有する社会人経験枠の職員採用について",
        points: [
          {
            text: "社会人経験枠の職員採用を実施していない理由について",
            subPoints: [],
          },
          {
            text: "社会人経験枠の職員採用についての今後の考え方について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=502",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-5",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 5,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "ひたちシーサイドマラソンについて",
      "市民の安全・安心な環境整備について",
    ],
    outline: [
      {
        title: "ひたちシーサイドマラソンについて",
        points: [
          {
            text: "準備状況について",
            subPoints: [
              "受入れ環境について",
              "参加者の会場への輸送対策について",
              "コース沿道の応援について",
            ],
          },
          {
            text: "マラソン大会における魅力発信について",
            subPoints: [
              "参加者や観客が楽しむイベントについて",
              "地域のにぎわいづくりについて",
            ],
          },
          {
            text: "子供が楽しめる会場イベントについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の安全・安心な環境整備について",
        points: [
          {
            text: "高齢者の緊急通報システムについて",
            subPoints: [],
          },
          {
            text: "災害時における地域の情報通信について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=503",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-6",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-12",
    dayIndex: 1,
    order: 6,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市が持つ地域資源情報の活用について",
      "サイクルツーリズムを活用した観光振興について",
      "高齢化により増え続ける一般廃棄物について",
      "オストメイト（内部障がい者）の現状と支援の拡充について",
    ],
    outline: [
      {
        title: "日立市が持つ地域資源情報の活用について",
        points: [
          {
            text: "地域情報発信の現状について",
            subPoints: [],
          },
          {
            text: "効果的な観光情報発信の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "サイクルツーリズムを活用した観光振興について",
        points: [
          {
            text: "サイクルツーリズムのこれまでの取組について",
            subPoints: [],
          },
          {
            text: "今後の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢化により増え続ける一般廃棄物について",
        points: [
          {
            text: "高齢者の使用済み紙おむつの現状について",
            subPoints: [],
          },
          {
            text: "一般廃棄物を資源化することについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "オストメイト（内部障がい者）の現状と支援の拡充について",
        points: [
          {
            text: "オストメイトの現状について",
            subPoints: [],
          },
          {
            text: "ストーマ用装具の給付基準額の見直しについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=504",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1602",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-7",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-13",
    dayIndex: 2,
    order: 7,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市原子力災害広域避難計画について",
      "新産業廃棄物最終処分場整備について",
      "安心して必要な介護が受けられる介護保険制度について",
    ],
    outline: [
      {
        title: "日立市原子力災害広域避難計画について",
        points: [
          {
            text: "計画への住民意見の反映について",
            subPoints: [],
          },
          {
            text: "住民の意見を伺うための今後の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場整備について",
        points: [],
      },
      {
        title: "安心して必要な介護が受けられる介護保険制度について",
        points: [
          {
            text: "令和６年４月からの介護保険料について",
            subPoints: [],
          },
          {
            text: "介護従事者の処遇改善について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=505",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1604",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-8",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-13",
    dayIndex: 2,
    order: 8,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域医療構想を踏まえての医療体制について",
      "持続可能な農業の推進について",
      "災害時における避難支援の在り方について",
      "買物困難である高齢者への支援策について",
    ],
    outline: [
      {
        title: "地域医療構想を踏まえての医療体制について",
        points: [
          {
            text: "回復期病床の不足解消について",
            subPoints: [],
          },
          {
            text: "在宅医療体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続可能な農業の推進について",
        points: [
          {
            text: "市独自の補助事業・支援事業の現状及び課題について",
            subPoints: [],
          },
          {
            text: "未来につながる食料安定供給の取組について",
            subPoints: [],
          },
          {
            text: "荒廃農地の再生・活用推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "災害時における避難支援の在り方について",
        points: [
          {
            text: "障がいのある方が避難できる避難所について",
            subPoints: [],
          },
          {
            text: "障がいのある方の避難を想定した訓練の実施について",
            subPoints: [],
          },
        ],
      },
      {
        title: "買物困難である高齢者への支援策について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=506",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1604",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-9",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-13",
    dayIndex: 2,
    order: 9,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ＳＤＧｓ（持続可能な開発目標）における食品ロス削減に向けた取組について",
      "地域で育む共生社会における地域子ども食堂の在り方について",
      "新しい技術を活用した市道の危険箇所発見について",
    ],
    outline: [
      {
        title:
          "ＳＤＧｓ（持続可能な開発目標）における食品ロス削減に向けた取組について",
        points: [],
      },
      {
        title: "地域で育む共生社会における地域子ども食堂の在り方について",
        points: [
          {
            text: "地域子ども食堂の取組状況について",
            subPoints: [],
          },
          {
            text: "実施をとおし挙げられる具体的な課題について",
            subPoints: [],
          },
          {
            text: "課題解決に向けた取組方針について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新しい技術を活用した市道の危険箇所発見について",
        points: [
          {
            text: "安全点検の体制及び危険箇所発見の現状について",
            subPoints: [],
          },
          {
            text: "道路損傷自動検知システムの導入に向けた考え方について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=507",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1604",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240304.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-daihyo-1",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-11",
    dayIndex: null,
    order: 1,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "小川市長の施政方針について",
      "これからの財政運営について",
      "不登校・ひきこもり・孤独・孤立への総合的な対策について",
      "市民の移動手段の確保について",
      "株式会社日立製作所との共創プロジェクトについて",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=496",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1600",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240307.0001.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-daihyo-2",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-11",
    dayIndex: null,
    order: 2,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "市長の施政方針について",
      "次期総合戦略策定の方向性について",
      "真に災害に強いまちづくりの考え方について",
      "教育政策について",
      "環境政策について",
    ],
    outline: [
      {
        title: "市長の施政方針について",
        points: [
          {
            text: "今任期中の１年間の自己評価について",
            subPoints: [],
          },
          {
            text: "当初予算の特徴について",
            subPoints: [],
          },
        ],
      },
      {
        title: "次期総合戦略策定の方向性について",
        points: [],
      },
      {
        title: "真に災害に強いまちづくりの考え方について",
        points: [],
      },
      {
        title: "教育政策について",
        points: [
          {
            text: "日立市学校教育振興計画について",
            subPoints: [],
          },
          {
            text: "教職員の働き方改革について",
            subPoints: [],
          },
        ],
      },
      {
        title: "環境政策について",
        points: [
          {
            text: "ゼロカーボンシティひたちについて",
            subPoints: [],
          },
          {
            text: "循環型社会のさらなる推進について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=497",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1600",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240307.0001.pdf",
  },
  {
    id: "hitachi-r6-1-teirei-daihyo-3",
    sessionKey: "hitachi-r6-1-teirei",
    sessionName: "令和6年第1回定例会",
    questionDate: "2024-03-11",
    dayIndex: null,
    order: 3,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "市政運営における福祉行政の方向性について",
      "被災者に寄り添う防災対策について",
      "不登校児童生徒への支援について",
      "日立風流物継承のための取組について",
    ],
    outline: [
      {
        title: "市政運営における福祉行政の方向性について",
        points: [],
      },
      {
        title: "被災者に寄り添う防災対策について",
        points: [
          {
            text: "災害ボランティアによる支援について",
            subPoints: [],
          },
          {
            text: "他自治体からの受援体制について",
            subPoints: [],
          },
          {
            text: "避難者へのきめ細やかな対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "不登校児童生徒への支援について",
        points: [
          {
            text: "新たな不登校を生まない取組について",
            subPoints: [],
          },
          {
            text: "フリースクールについて",
            subPoints: [
              "校内フリースクールの設置について",
              "民間フリースクールについて",
            ],
          },
        ],
      },
      {
        title: "日立風流物継承のための取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=498",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1600",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1011670.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/011/670/20240307.0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-1",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 1,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市教職員の働き方改革と労働環境改善について",
      "台風１３号及び線状降水帯による本庁舎被災について",
    ],
    outline: [
      {
        title: "日立市教職員の働き方改革と労働環境改善について",
        points: [
          {
            text: "各学校における業務見直しと進捗状況確認のための調査",
            subPoints: [],
          },
          {
            text: "部活動の地域移行の現状と今後のスケジュール",
            subPoints: [],
          },
          {
            text: "教職員の保護者対応についての課題と今後の取組",
            subPoints: [],
          },
          {
            text: "日立市立学校における教職員の時間外労働",
            subPoints: [],
          },
          {
            text: "時間外勤務短縮のための市独自の抜本的な改革",
            subPoints: [],
          },
        ],
      },
      {
        title: "台風１３号及び線状降水帯による本庁舎被災について",
        points: [
          {
            text: "本庁舎建設に伴う河川の改修",
            subPoints: ["本庁舎被災との関連性", "基準となった雨量"],
          },
          {
            text: "本庁舎建設時の市民懇話会の対応",
            subPoints: [],
          },
          {
            text: "本庁舎建築設計及び建設時の検証",
            subPoints: [],
          },
          {
            text: "本庁舎被災に関する市民の声の受止めと対応",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=480",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-2",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 2,
    memberName: "赤津 光司",
    familyName: "赤津",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "公園ボランティアにおける公園管理の課題について",
      "生涯学習施設の充実について",
      "悩みを抱える子どもたちへの気づきについて",
    ],
    outline: [
      {
        title: "公園ボランティアにおける公園管理の課題について",
        points: [
          {
            text: "公園ボランティアの現状について",
            subPoints: [],
          },
          {
            text: "今後の公園管理について",
            subPoints: [],
          },
        ],
      },
      {
        title: "生涯学習施設の充実について",
        points: [
          {
            text: "生涯学習施設の環境整備について",
            subPoints: [
              "公立図書館等学習室のＷｉ－Ｆｉ環境及び電源設備の設置状況について",
              "市内図書館及び教育プラザ学習室の電源設置について",
            ],
          },
        ],
      },
      {
        title: "悩みを抱える子どもたちへの気づきについて",
        points: [
          {
            text: "家庭環境等による子どもたちの悩みを学校で早期発見する体制と支援について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=481",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-3",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "マイ・タイムライン普及のための取組について",
      "空き家対策の推進について",
      "行政窓口のサービス向上について",
      "視覚に障がいを持つ方に対する施策について",
    ],
    outline: [
      {
        title: "マイ・タイムライン普及のための取組について",
        points: [
          {
            text: "マイ・タイムラインの普及状況について",
            subPoints: [],
          },
          {
            text: "市内全域への普及について",
            subPoints: [],
          },
        ],
      },
      {
        title: "空き家対策の推進について",
        points: [
          {
            text: "空き家対策の現状について",
            subPoints: [],
          },
          {
            text: "空き家を増やさない施策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "行政窓口のサービス向上について",
        points: [
          {
            text: "被災者支援窓口の体制づくりについて",
            subPoints: [],
          },
          {
            text: "「行かない窓口」の導入について",
            subPoints: [],
          },
          {
            text: "窓口への軟骨伝導イヤホンの配置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "視覚に障がいを持つ方に対する施策について",
        points: [
          {
            text: "障害者差別解消法に対する日立市の取組について",
            subPoints: [],
          },
          {
            text: "視覚に障がいを持つ方に対する音声コード「ユニボイス」の活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=482",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-4",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 4,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "財政政策について",
      "教職員の負担軽減と学校教育のさらなる質の向上について",
      "オンライン診療の普及促進に向けた取組について",
    ],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "課題克服に向けた財政運営について",
            subPoints: [
              "災害復旧を踏まえた令和６年度の予算編成について",
              "今後の財政運営について",
            ],
          },
        ],
      },
      {
        title: "教職員の負担軽減と学校教育のさらなる質の向上について",
        points: [
          {
            text: "留守番電話の導入による教職員の負担軽減について",
            subPoints: [
              "全校への留守番電話の早期設置について",
              "留守番電話の有効な運用について",
            ],
          },
          {
            text: "２学期制の導入検討について",
            subPoints: [],
          },
        ],
      },
      {
        title: "オンライン診療の普及促進に向けた取組について",
        points: [
          {
            text: "導入医療機関の増加に向けた取組について",
            subPoints: [
              "医療機関への働きかけについて",
              "オンライン診療医師確保のための支援制度について",
            ],
          },
          {
            text: "オンライン診療受診に関する啓発活動について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=483",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-5",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 5,
    memberName: "高橋 央",
    familyName: "高橋",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "若者のシビックプライド醸成について",
      "今後に向けた防災対策について",
    ],
    outline: [
      {
        title: "若者のシビックプライド醸成について",
        points: [
          {
            text: "ひたち若者かがやき会議の裾野拡大について",
            subPoints: [],
          },
          {
            text: "大学連携を核とした若者の政策反映について",
            subPoints: [],
          },
        ],
      },
      {
        title: "今後に向けた防災対策について",
        points: [
          {
            text: "早期情報収集から発信・対応に向けた取組について",
            subPoints: [
              "中小河川や道路のリアルタイムでの状況把握について",
              "ひたちナビやＳＮＳを活用した情報収集について",
              "システムの一元化とＡＩの活用について",
            ],
          },
          {
            text: "市民の防災意識醸成に向けた取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=484",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-6",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 6,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "国民健康保険制度について",
      "大田尻川の油流出被害について",
      "新産業廃棄物最終処分場建設について",
      "原子力安全対策について",
    ],
    outline: [
      {
        title: "国民健康保険制度について",
        points: [
          {
            text: "保険料の負担増を抑制することについて",
            subPoints: [],
          },
          {
            text: "子供の均等割の軽減拡充について",
            subPoints: [],
          },
          {
            text: "短期被保険者証・資格証明書の発行について",
            subPoints: [],
          },
          {
            text: "マイナンバーカードを国民健康保険証として登録することについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "大田尻川の油流出被害について",
        points: [],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [],
      },
      {
        title: "原子力安全対策について",
        points: [
          {
            text: "東海第二発電所における安全性向上対策工事の防潮堤施工不良問題について",
            subPoints: [],
          },
          {
            text: "原子力災害広域避難訓練について",
            subPoints: [],
          },
          {
            text: "安定ヨウ素剤の配布等について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=485",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-7",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-11",
    dayIndex: 1,
    order: 7,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "台風１３号の水害及び防災対策について",
      "東海第二原発再稼働問題について",
      "次年度の予算編成について",
      "新産業廃棄物最終処分場建設について",
      "部活動の地域移行について",
    ],
    outline: [
      {
        title: "台風１３号の水害及び防災対策について",
        points: [
          {
            text: "水害の検証と要因等の分析及び体制",
            subPoints: [],
          },
          {
            text: "復旧及び今後の対策（本庁舎、河川等の対策）",
            subPoints: [],
          },
          {
            text: "総合的な防災対策の強化",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "安全性向上対策の防潮堤施工不良問題",
            subPoints: [],
          },
          {
            text: "日本原電による拡散シミュレーション",
            subPoints: [],
          },
          {
            text: "広域避難計画と訓練等",
            subPoints: [],
          },
        ],
      },
      {
        title: "次年度の予算編成について",
        points: [
          {
            text: "日立市の財政（診断）状況",
            subPoints: [],
          },
          {
            text: "予算要求の概要と編成方針",
            subPoints: [],
          },
          {
            text: "次年度予算編成の重点政策等",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "９．８豪雨時の処分場建設計画地の状況と安全性",
            subPoints: [],
          },
          {
            text: "県との確認書における関連事業の進捗状況と課題",
            subPoints: [],
          },
          {
            text: "住民への説明会や情報提供",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の地域移行について",
        points: [
          {
            text: "検討状況と諸課題及び対応",
            subPoints: [],
          },
          {
            text: "日立市の基本的方向性と今後のスケジュール",
            subPoints: [],
          },
          {
            text: "全市的で持続可能な運営体制の構築",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=486",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1588",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-8",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 8,
    memberName: "磯野 敦",
    familyName: "磯野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "学校再編後の学校施設の有効活用について",
      "地域リハビリテーションセンターについて",
      "燃えるごみ集積所の環境改善について",
    ],
    outline: [
      {
        title: "学校再編後の学校施設の有効活用について",
        points: [
          {
            text: "統廃合後の東小沢小学校の利活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域リハビリテーションセンターについて",
        points: [],
      },
      {
        title: "燃えるごみ集積所の環境改善について",
        points: [
          {
            text: "市内ごみ集積所のボックス化について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=487",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-9",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 9,
    memberName: "岡部 真二",
    familyName: "岡部",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民生活に必要な移動手段の確保について",
      "諸物価高騰に対する支援給付事業について",
      "地域医療体制の確保について",
    ],
    outline: [
      {
        title: "市民生活に必要な移動手段の確保について",
        points: [
          {
            text: "公共交通不存在地区・不便地区の移動手段確保について",
            subPoints: [],
          },
          {
            text: "日立市の新たな地域交通ネットワークについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "諸物価高騰に対する支援給付事業について",
        points: [
          {
            text: "地方創生臨時交付金を活用した物価高騰対策の取組について",
            subPoints: [],
          },
          {
            text: "今後の地方創生臨時交付金の活用の考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域医療体制の確保について",
        points: [
          {
            text: "超高齢化社会に対する地域医療提供体制について",
            subPoints: [],
          },
          {
            text: "医師及び看護師等の医療従事者の確保について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=488",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-10",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 10,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "台風１３号豪雨災害を教訓とした更なる安全・安心のまちづくりについて",
      "持続可能な効率的水道事業の取組について",
      "複雑化する不法投棄の対策について",
    ],
    outline: [
      {
        title:
          "台風１３号豪雨災害を教訓とした更なる安全・安心のまちづくりについて",
        points: [
          {
            text: "現在の復旧状況について",
            subPoints: [],
          },
          {
            text: "豪雨災害の教訓と今後の取組について",
            subPoints: [],
          },
          {
            text: "災害復旧基本計画の方向性と次への備えについて",
            subPoints: [],
          },
          {
            text: "水害対策の今後の方向性について",
            subPoints: [],
          },
          {
            text: "災害をバネとする積極的な市政展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "持続可能な効率的水道事業の取組について",
        points: [
          {
            text: "水道施設の現状と喫緊の課題について",
            subPoints: [],
          },
          {
            text: "新しい技術を活用した水道事業促進の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "複雑化する不法投棄の対策について",
        points: [
          {
            text: "これまでの取組と現状の対応について",
            subPoints: [],
          },
          {
            text: "抑止力向上に向けた具体的な取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=489",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-11",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 11,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "市民を災害から守るための施策について",
      "公立の障がい者施設内への見守りカメラ設置について",
      "（仮称）まちなかにぎわい交流施設について",
    ],
    outline: [
      {
        title: "市民を災害から守るための施策について",
        points: [
          {
            text: "河川氾濫への備えについて",
            subPoints: ["水位計と河川監視カメラの整備について"],
          },
          {
            text: "避難所運営について",
            subPoints: [
              "避難所運営委員会の設置について",
              "避難所の暑さ対策について",
            ],
          },
        ],
      },
      {
        title: "公立の障がい者施設内への見守りカメラ設置について",
        points: [
          {
            text: "施設内への見守りカメラ設置の状況について",
            subPoints: [],
          },
          {
            text: "施設内への見守りカメラ設置の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "（仮称）まちなかにぎわい交流施設について",
        points: [
          {
            text: "（仮称）まちなかにぎわい交流施設の現状について",
            subPoints: [],
          },
          {
            text: "中高生世代の居場所づくりとしての活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=490",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-12",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 12,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害時にも対応することのできる炊飯施設の建設について",
      "市民が投票しやすい選挙投票所について",
      "高齢者の介護施策の現状と課題について",
      "産後ケア事業のさらなる充実策について",
    ],
    outline: [
      {
        title: "災害時にも対応することのできる炊飯施設の建設について",
        points: [],
      },
      {
        title: "市民が投票しやすい選挙投票所について",
        points: [
          {
            text: "市内投票所６６か所の現状と課題について",
            subPoints: [],
          },
          {
            text: "共通投票所の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者の介護施策の現状と課題について",
        points: [
          {
            text: "特別養護老人ホームへの入所について",
            subPoints: [
              "特別養護老人ホームの現状について",
              "入所待機者への支援策について",
            ],
          },
          {
            text: "高齢者保健福祉計画２０２４策定に係る実態調査の中の介護保険事業実態調査と在宅介護実態調査について",
            subPoints: [
              "調査結果から見えた課題について",
              "調査結果から見えた老老介護の実態について",
              "本市として今後進めていかなければならない介護施策について",
            ],
          },
        ],
      },
      {
        title: "産後ケア事業のさらなる充実策について",
        points: [
          {
            text: "利用条件を「市内に住所があり希望する方」へ見直すことについて",
            subPoints: [],
          },
          {
            text: "本市での里帰り出産時の利用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=491",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-4-teirei-13",
    sessionKey: "hitachi-r5-4-teirei",
    sessionName: "令和5年第4回定例会",
    questionDate: "2023-12-12",
    dayIndex: 2,
    order: 13,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "災害時の被災者支援について",
      "緊急時の新たな取組について",
      "努力義務化された自転車乗車用ヘルメットの着用について",
    ],
    outline: [
      {
        title: "災害時の被災者支援について",
        points: [
          {
            text: "災害により被災された方への対応について",
            subPoints: [],
          },
          {
            text: "民間住宅を活用した避難時の支援策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "緊急時の新たな取組について",
        points: [
          {
            text: "屋外型ＡＥＤ収納ボックスの設置について",
            subPoints: [],
          },
          {
            text: "１１９番映像通報システムについて",
            subPoints: [
              "１１９番映像通報システム試験運用の現状について",
              "１１９番映像通報システムの導入について",
            ],
          },
        ],
      },
      {
        title: "努力義務化された自転車乗車用ヘルメットの着用について",
        points: [
          {
            text: "ヘルメット着用の啓発について",
            subPoints: [],
          },
          {
            text: "自転車乗車用ヘルメット購入補助事業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=492",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1590",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20231211_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-1",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-20",
    dayIndex: 1,
    order: 1,
    memberName: "永山 堯康",
    familyName: "永山",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "為政者・小川春樹市長の３期目の目玉政策、覚悟について",
      "日立市における医師確保対策について",
      "社会の大変革を契機とする工業都市からの脱却について",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=466",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1570",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-2",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-20",
    dayIndex: 1,
    order: 2,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "非常時における備えについて",
      "ひたち型スマートライフの活用について",
      "さらなる発展のための県と連携した観光振興について",
    ],
    outline: [
      {
        title: "非常時における備えについて",
        points: [
          {
            text: "応急給水体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ひたち型スマートライフの活用について",
        points: [
          {
            text: "市民の満足度や生活の質向上につながるデジタル化推進の進捗状況について",
            subPoints: [],
          },
          {
            text: "「デジタル支所」の開設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "さらなる発展のための県と連携した観光振興について",
        points: [
          {
            text: "茨城デスティネーションキャンペーンについて",
            subPoints: [],
          },
          {
            text: "インバウンド誘客について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=467",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1570",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-3",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-20",
    dayIndex: 1,
    order: 3,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "本市における林業振興施策について",
      "防災・減災対策の取組について",
      "スポーツを通じたまちづくりの取組について",
      "新たな技術を活用した公共交通の導入について",
      "自主財源確保に向けたふるさと寄附金等の取組について",
    ],
    outline: [
      {
        title: "本市における林業振興施策について",
        points: [
          {
            text: "現在までの取組と課題について",
            subPoints: [],
          },
          {
            text: "今後の展望について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災対策の取組について",
        points: [
          {
            text: "消防団員確保の広報活動と現状について",
            subPoints: [],
          },
          {
            text: "次世代を担う子供達への関わりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "スポーツを通じたまちづくりの取組について",
        points: [
          {
            text: "スポーツチームとの連携による具体的な取組について",
            subPoints: [],
          },
          {
            text: "幅広い分野における連携の推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新たな技術を活用した公共交通の導入について",
        points: [],
      },
      {
        title: "自主財源確保に向けたふるさと寄附金等の取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=468",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1570",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-4",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-20",
    dayIndex: 1,
    order: 4,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子育て世帯の負担軽減について",
      "奨学金返還支援事業の対象となる奨学金の拡充について",
    ],
    outline: [
      {
        title: "子育て世帯の負担軽減について",
        points: [
          {
            text: "保育料の無償化について",
            subPoints: [],
          },
          {
            text: "学校給食費完全無償化の対象者拡充について",
            subPoints: [],
          },
          {
            text: "スクールカバンの配布について",
            subPoints: [],
          },
        ],
      },
      {
        title: "奨学金返還支援事業の対象となる奨学金の拡充について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=469",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1570",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-5",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-20",
    dayIndex: 1,
    order: 5,
    memberName: "石川 香",
    familyName: "石川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "長期休業期間における公設児童クラブのお弁当注文制度の導入について",
      "再生資源回収システムの見直しについて",
      "子育て支援施設での使用済み紙おむつの持ち帰りについて",
    ],
    outline: [
      {
        title:
          "長期休業期間における公設児童クラブのお弁当注文制度の導入について",
        points: [],
      },
      {
        title: "再生資源回収システムの見直しについて",
        points: [],
      },
      {
        title: "子育て支援施設での使用済み紙おむつの持ち帰りについて",
        points: [
          {
            text: "子どもセンター及び子どもすくすくセンターにおける使用済み紙おむつ取扱いの現状と今後の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=470",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1570",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-6",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-21",
    dayIndex: 2,
    order: 6,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "「ひたちの水」のさらなる活用策について",
      "市民に安心感をもたらす救急車について",
    ],
    outline: [
      {
        title: "「ひたちの水」のさらなる活用策について",
        points: [
          {
            text: "安全でおいしい「ひたちの水」のＰＲ促進について",
            subPoints: [],
          },
          {
            text: "ボトルディスペンサー式水飲栓の活用について",
            subPoints: [],
          },
          {
            text: "マイボトル運動の推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民に安心感をもたらす救急車について",
        points: [
          {
            text: "道路が狭隘なために高規格救急車が傷病者のもとまで行けない時の対応について",
            subPoints: [],
          },
          {
            text: "軽自動車救急車の導入について",
            subPoints: [],
          },
          {
            text: "安全な救急搬送について",
            subPoints: ["緊急車両存在装置について"],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=471",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1572",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-7",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-21",
    dayIndex: 2,
    order: 7,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "子育て支援政策について",
      "高齢者政策の諸課題と対策について",
      "道の駅日立おさかなセンターの諸課題について",
      "新産業廃棄物最終処分場建設について",
    ],
    outline: [
      {
        title: "子育て支援政策について",
        points: [
          {
            text: "日立市の子ども関連予算の経年変化と方向性",
            subPoints: [],
          },
          {
            text: "子育て支援政策の諸課題と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者政策の諸課題と対策について",
        points: [
          {
            text: "介護施設の待機者等の現状と課題認識",
            subPoints: [],
          },
          {
            text: "高齢者保健福祉計画改定の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "道の駅日立おさかなセンターの諸課題について",
        points: [
          {
            text: "運営状況における課題認識と対策",
            subPoints: [],
          },
          {
            text: "再生、活性化の方向性と整備構想等",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "事業全体の進捗状況",
            subPoints: [],
          },
          {
            text: "県との確認書における現状と課題",
            subPoints: [],
          },
          {
            text: "豪雨災害等安全対策の現状と課題",
            subPoints: [],
          },
          {
            text: "市民への説明会等情報提供",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=472",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1572",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-8",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-21",
    dayIndex: 2,
    order: 8,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "家庭ごみ・再生資源の諸課題について",
      "高齢者が安心して生活できる支援策について",
    ],
    outline: [
      {
        title: "家庭ごみ・再生資源の諸課題について",
        points: [
          {
            text: "燃えるごみと再生資源の集積所について",
            subPoints: [
              "現状について",
              "燃えるごみと再生資源の集積所を同じ場所にすることの方向性について",
            ],
          },
          {
            text: "日立市指定燃えるごみ処理袋について",
            subPoints: [
              "燃えるごみ処理袋の耐久性の改善策について",
              "破れやすい燃えるごみ処理袋について",
            ],
          },
        ],
      },
      {
        title: "高齢者が安心して生活できる支援策について",
        points: [
          {
            text: "高齢者補聴器購入費の助成について",
            subPoints: [],
          },
          {
            text: "高齢者徘徊損害賠償保険への加入について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=473",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1572",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-9",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-21",
    dayIndex: 2,
    order: 9,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民の声より、犬・猫のふん害について",
      "原子力災害時における避難方法の周知について",
      "教育行政について",
    ],
    outline: [
      {
        title: "市民の声より、犬・猫のふん害について",
        points: [],
      },
      {
        title: "原子力災害時における避難方法の周知について",
        points: [],
      },
      {
        title: "教育行政について",
        points: [
          {
            text: "全国学力・学習状況調査のＣＢＴ化について",
            subPoints: [],
          },
          {
            text: "公立小中学校で使用する教科書採択過程の公開及び透明性の確保について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=474",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1572",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-10",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-21",
    dayIndex: 2,
    order: 10,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害時の避難経路の充実について",
      "空き家を増やさない取組について",
      "久慈サンピア日立スポーツセンターの現状について",
    ],
    outline: [
      {
        title: "災害時の避難経路の充実について",
        points: [],
      },
      {
        title: "空き家を増やさない取組について",
        points: [
          {
            text: "現在の空き家の状況について",
            subPoints: [],
          },
          {
            text: "空き家を増やさない施策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "久慈サンピア日立スポーツセンターの現状について",
        points: [
          {
            text: "スポーツセンターの雨漏りについて",
            subPoints: [],
          },
          {
            text: "同施設の位置づけについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=475",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1572",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230620_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-daihyo-1",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-19",
    dayIndex: null,
    order: 1,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "小川市長の人づくりにかける思いについて",
      "人口減少・少子高齢化の現実から考える今後について",
      "「人」の移動手段の確保・利便性向上へ向けた取組について",
      "安全・安心のまちづくりについて",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=463",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1568",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230619_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-daihyo-2",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-19",
    dayIndex: null,
    order: 2,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "所信表明について",
      "財政政策について",
      "教育政策について",
      "産業政策について",
      "観光政策について",
    ],
    outline: [
      {
        title: "所信表明について",
        points: [
          {
            text: "元気あふれる日立市の再生について",
            subPoints: [],
          },
        ],
      },
      {
        title: "財政政策について",
        points: [
          {
            text: "持続可能な財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育政策について",
        points: [],
      },
      {
        title: "産業政策について",
        points: [
          {
            text: "新たな産業の誘致について",
            subPoints: [],
          },
          {
            text: "中小企業への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "観光政策について",
        points: [
          {
            text: "観光資源の新たな魅力づくりについて",
            subPoints: [],
          },
          {
            text: "今後の観光戦略について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=464",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1568",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230619_0001.pdf",
  },
  {
    id: "hitachi-r5-2-teirei-daihyo-3",
    sessionKey: "hitachi-r5-2-teirei",
    sessionName: "令和5年第2回定例会",
    questionDate: "2023-06-19",
    dayIndex: null,
    order: 3,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "小川市長が市長選挙で掲げた「日立市政第３ステージ４つの政策」について",
      "市長の今後４年間の市政運営について",
      "市民の健康を守るための医療政策について",
      "日立市で安心して子どもを産み育てられる取組について",
    ],
    outline: [
      {
        title:
          "小川市長が市長選挙で掲げた「日立市政第３ステージ４つの政策」について",
        points: [],
      },
      {
        title: "市長の今後４年間の市政運営について",
        points: [
          {
            text: "効率的で透明性の高い行政運営について",
            subPoints: [],
          },
          {
            text: "職員に対する基本姿勢について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の健康を守るための医療政策について",
        points: [
          {
            text: "国の第４期がん対策推進基本計画に沿った本市の取組について",
            subPoints: [],
          },
          {
            text: "新型コロナウイルス後遺症に苦しむ市民への支援について",
            subPoints: [],
          },
          {
            text: "帯状疱疹予防のためのワクチン接種費用の助成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市で安心して子どもを産み育てられる取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=465",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1568",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230619_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-1",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 1,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "小川市長３期目の政策について",
      "３．１１の教訓からこれからの災害対策について",
      "日立市財政の健全性について",
      "学校統廃合について",
    ],
    outline: [
      {
        title: "小川市長３期目の政策について",
        points: [
          {
            text: "東海第二原発再稼働問題について",
            subPoints: [
              "現時点における再稼働に対する市長見解",
              "市民の意向調査と広域避難計画の実効性等",
            ],
          },
          {
            text: "常陸多賀駅周辺地区整備について",
            subPoints: [
              "道路網と駅舎及び周辺整備事業の進捗と見通し",
              "多賀図書館移転等",
            ],
          },
        ],
      },
      {
        title: "３．１１の教訓からこれからの災害対策について",
        points: [
          {
            text: "被害想定と災害対策について",
            subPoints: [],
          },
          {
            text: "避難所想定施設と備蓄倉庫等について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市財政の健全性について",
        points: [
          {
            text: "予算編成の傾向と対策及び課題について",
            subPoints: [],
          },
          {
            text: "歳入の財源構造の経年変化と課題について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校統廃合について",
        points: [
          {
            text: "学校統廃合の進め方の課題と対策について",
            subPoints: [],
          },
          {
            text: "廃校後の施設活用の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=448",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-2",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 2,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コミュニティ活動の活性化について",
      "ニューツーリズムの推進について",
    ],
    outline: [
      {
        title: "コミュニティ活動の活性化について",
        points: [
          {
            text: "交流センターのデジタル化推進について",
            subPoints: [],
          },
          {
            text: "若者世代のコミュニティ参画について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ニューツーリズムの推進について",
        points: [
          {
            text: "サイクルツーリズムの推進について",
            subPoints: [
              "宿泊型のイベント開催について",
              "観光モデルコースの設定について",
            ],
          },
          {
            text: "日立アルプスの効果的な魅力発信について",
            subPoints: [
              "奥日立きららの里との連携による魅力向上について",
              "総合情報サイトの開設について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=449",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-3",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 3,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["東海村周辺の放射性物質の総量"],
    outline: [
      {
        title: "東海村周辺の放射性物質の総量",
        points: [
          {
            text: "燃料などの放射性物質",
            subPoints: [],
          },
          {
            text: "廃液など処分が難しい放射性物質",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=450",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-4",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 4,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "保育園・幼稚園・認定こども園の通園バスの安全対策について",
      "中学生の制服について",
    ],
    outline: [
      {
        title: "保育園・幼稚園・認定こども園の通園バスの安全対策について",
        points: [
          {
            text: "本市の安全対策の現状について",
            subPoints: [],
          },
          {
            text: "バス車両内の安全装置設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "中学生の制服について",
        points: [
          {
            text: "女子生徒のスラックス着用について",
            subPoints: [],
          },
          {
            text: "制服の自由選択制導入について",
            subPoints: [],
          },
          {
            text: "市内統一の制服について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=451",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-5",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 5,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "出産・子育て応援事業について",
      "市民が安全安心に集える交流センターについて",
    ],
    outline: [
      {
        title: "出産・子育て応援事業について",
        points: [
          {
            text: "妊産婦相談の現状について",
            subPoints: [],
          },
          {
            text: "相談体制の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民が安全安心に集える交流センターについて",
        points: [
          {
            text: "市内交流センター利用者駐車場について",
            subPoints: [
              "市内交流センターの駐車場台数について",
              "助川交流センターの駐車場拡充について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=452",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-6",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-06",
    dayIndex: 1,
    order: 6,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "第９期介護保険事業計画について",
      "日立市内のモータープールについて",
      "コロナ禍及び物価高騰から中小企業・小規模事業者を守る支援について",
      "原子力災害時に市民を守る取組について",
    ],
    outline: [
      {
        title: "第９期介護保険事業計画について",
        points: [
          {
            text: "計画策定スケジュールについて",
            subPoints: [],
          },
          {
            text: "保険料や利用料の負担軽減の現状について",
            subPoints: [],
          },
          {
            text: "特別養護老人ホームの待機者の状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市内のモータープールについて",
        points: [
          {
            text: "モータープールの現状について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "コロナ禍及び物価高騰から中小企業・小規模事業者を守る支援について",
        points: [
          {
            text: "市内の中小企業・小規模事業者の状況と支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "原子力災害時に市民を守る取組について",
        points: [
          {
            text: "広域避難計画について",
            subPoints: [],
          },
          {
            text: "安定ヨウ素剤の配布について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=453",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1558",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-7",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-07",
    dayIndex: 2,
    order: 7,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "こども家庭庁の設置と市町村の対応について",
      "保育所等利用待機児童の現状と今後の取組について",
      "コロナ禍における不登校の現状と多様な学びについて",
    ],
    outline: [
      {
        title: "こども家庭庁の設置と市町村の対応について",
        points: [
          {
            text: "本市の子ども家庭支援の現状とこども家庭センター設置に向けた対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "保育所等利用待機児童の現状と今後の取組について",
        points: [],
      },
      {
        title: "コロナ禍における不登校の現状と多様な学びについて",
        points: [
          {
            text: "本市の現状について",
            subPoints: [],
          },
          {
            text: "今後の取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=454",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1560",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-8",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-07",
    dayIndex: 2,
    order: 8,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "敬老高齢者元気応援事業について",
      "安全・安心なまちづくりへの取組について",
      "地域担当職員制度の導入について",
      "消防組織力の強化について",
      "市民・日立市・未来のために働く職員力・組織力の強化について",
    ],
    outline: [
      {
        title: "敬老高齢者元気応援事業について",
        points: [
          {
            text: "３年間事業を実施したことによる影響・効果から考える事業の継続について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全・安心なまちづくりへの取組について",
        points: [
          {
            text: "茨城県警察「ひばりくん防犯メール」の利用促進に向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域担当職員制度の導入について",
        points: [
          {
            text: "地域の実情・課題・問題を把握しより良い環境をつくるための地域（小学校学区単位）を担当する職員制度の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "消防組織力の強化について",
        points: [
          {
            text: "現状と今後から必要と考える組織力の増強及び労働環境の改善について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民・日立市・未来のために働く職員力・組織力の強化について",
        points: [
          {
            text: "業務本来の目的を認識した仕事への取組、効果を意識した個々の職員・組織の取組強化について",
            subPoints: [],
          },
          {
            text: "事務事業に対する、失敗・改善すべき点の洗い出し・情報を共有する仕組みの導入について",
            subPoints: [],
          },
          {
            text: "真の市民サービス向上に向けた、職員力・組織力向上と強化のための窓口開庁時間の短縮及び休日開庁の見直しについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=455",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1560",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-9",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-07",
    dayIndex: 2,
    order: 9,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "タブレットを活用した教育の充実について",
      "十王地区のにぎわいづくりについて",
    ],
    outline: [
      {
        title: "タブレットを活用した教育の充実について",
        points: [
          {
            text: "現在の活用状況について",
            subPoints: [],
          },
          {
            text: "今後の活用計画について",
            subPoints: [],
          },
          {
            text: "ＩＣＴ支援員等の増員について",
            subPoints: [],
          },
        ],
      },
      {
        title: "十王地区のにぎわいづくりについて",
        points: [
          {
            text: "ウミウのふるさとづくりについて",
            subPoints: [
              "徒歩鵜漁のイベント拡大について",
              "ウミウの学び場づくりについて",
            ],
          },
          {
            text: "伊師浜海水浴場駐車場の活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=456",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1560",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-10",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-07",
    dayIndex: 2,
    order: 10,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "小木津駅周辺の課題について",
      "公立小中学校のバリアフリー化について",
      "市営住宅共用部分の照明器具のＬＥＤ化について",
    ],
    outline: [
      {
        title: "小木津駅周辺の課題について",
        points: [
          {
            text: "小木津駅前への交番移設について",
            subPoints: [],
          },
          {
            text: "小木津駅前西口自転車駐車場への屋根の設置について",
            subPoints: [],
          },
          {
            text: "しゅくひがし児童公園について",
            subPoints: [
              "公園利用者の駐車スペースの確保について",
              "遊具撤去後の新たな遊具の設置について",
            ],
          },
        ],
      },
      {
        title: "公立小中学校のバリアフリー化について",
        points: [
          {
            text: "公立小中学校のバリアフリー化の現状について",
            subPoints: [],
          },
          {
            text: "今後の小中学校のバリアフリー化の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市営住宅共用部分の照明器具のＬＥＤ化について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=457",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1560",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r5-1-teirei-11",
    sessionKey: "hitachi-r5-1-teirei",
    sessionName: "令和5年第1回定例会",
    questionDate: "2023-03-07",
    dayIndex: 2,
    order: 11,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "県産業廃棄物最終処分場の整備について",
      "市民が安心して歩くことができる街灯の設置について",
      "安全に利用できる南部図書館について",
    ],
    outline: [
      {
        title: "県産業廃棄物最終処分場の整備について",
        points: [
          {
            text: "処分場西側からの雨水",
            subPoints: [],
          },
          {
            text: "大型トラックの通行",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民が安心して歩くことができる街灯の設置について",
        points: [
          {
            text: "新しい街灯が設置されるまでのプロセス",
            subPoints: [],
          },
          {
            text: "街灯設置の推移と今後",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全に利用できる南部図書館について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=458",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1560",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003798.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/798/20230228_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-1",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 1,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["ひたちＢＲＴの自動運転実証実験と利用者増の施策"],
    outline: [
      {
        title: "ひたちＢＲＴの自動運転実証実験と利用者増の施策",
        points: [
          {
            text: "自動運転バス実証実験",
            subPoints: [],
          },
          {
            text: "ひたちＢＲＴの利用者増の施策",
            subPoints: ["これまでの施策", "高齢者へのインセンティブ"],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=433",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-2",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 2,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "移住・定住に向けた住まいに関するさらなる支援について",
      "小児医療費の窓口負担について",
      "ＨＰＶワクチンの定期接種について",
      "訪問型家庭教育支援について",
    ],
    outline: [
      {
        title: "移住・定住に向けた住まいに関するさらなる支援について",
        points: [
          {
            text: "山側住宅団地以外の住宅に対する支援・助成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小児医療費の窓口負担について",
        points: [
          {
            text: "医療福祉費支給制度の現状について",
            subPoints: [],
          },
          {
            text: "窓口での自己負担金の撤廃について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＨＰＶワクチンの定期接種について",
        points: [
          {
            text: "ＨＰＶワクチン接種の本市の取組状況について",
            subPoints: [],
          },
          {
            text: "対象となる児童生徒がＨＰＶワクチン等のことを学ぶことについて",
            subPoints: [],
          },
          {
            text: "９価ＨＰＶワクチンの定期接種について",
            subPoints: [],
          },
        ],
      },
      {
        title: "訪問型家庭教育支援について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=434",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-3",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 3,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "小中学校における英語教育について",
      "ＰＰＰ／ＰＦＩの推進について",
      "ＳＤＧｓ（持続可能な開発目標）の推進について",
    ],
    outline: [
      {
        title: "小中学校における英語教育について",
        points: [
          {
            text: "これまでの取組による成果について",
            subPoints: [],
          },
          {
            text: "英語教育推進に向けたさらなる取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＰＰＰ／ＰＦＩの推進について",
        points: [
          {
            text: "本市の現状について",
            subPoints: [],
          },
          {
            text: "今後の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＳＤＧｓ（持続可能な開発目標）の推進について",
        points: [
          {
            text: "施策への反映、実施指針に基づく推進について",
            subPoints: [],
          },
          {
            text: "２０３０年の目標達成に向けたさらなる取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=435",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-4",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 4,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市長の市政運営にかける思いについて",
      "歴史を理解し未来につなげる取組について",
      "未来へつながる新たな施設の整備について",
      "安全で安心なまちづくりへの取組について",
    ],
    outline: [
      {
        title: "市長の市政運営にかける思いについて",
        points: [
          {
            text: "これまでの市政運営を振り返って",
            subPoints: [],
          },
          {
            text: "今後の市政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "歴史を理解し未来につなげる取組について",
        points: [
          {
            text: "魅力ある施設等の活用について",
            subPoints: [],
          },
          {
            text: "秋田県小坂町との連携について",
            subPoints: [],
          },
        ],
      },
      {
        title: "未来へつながる新たな施設の整備について",
        points: [
          {
            text: "市民交流・市民活動の拠点機能を兼ね備える施設の整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全で安心なまちづくりへの取組について",
        points: [
          {
            text: "不審者・異常行動者等に対する対応について",
            subPoints: [],
          },
          {
            text: "被害の防止につながる情報発信・伝達及び情報収集等への取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=436",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-5",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 5,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "開館から５７年が経過した日立市民会館について",
      "市内小中学校における水泳授業を実施するためのプールについて",
      "公立保育園での完全給食実施に向けた取組について",
    ],
    outline: [
      {
        title: "開館から５７年が経過した日立市民会館について",
        points: [
          {
            text: "日立市民会館の維持管理面での課題について",
            subPoints: [],
          },
          {
            text: "日立市民会館の再整備を含めた今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内小中学校における水泳授業を実施するためのプールについて",
        points: [
          {
            text: "学校プール利用の現状について",
            subPoints: [],
          },
          {
            text: "水泳授業を実施していくための民間屋内プールの活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公立保育園での完全給食実施に向けた取組について",
        points: [
          {
            text: "完全給食を実施するために必要な公立保育園の環境整備について",
            subPoints: [],
          },
          {
            text: "完全給食実施に向けた検討状況について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=437",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-6",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-05",
    dayIndex: 1,
    order: 6,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市内における小中学校の再編計画について",
      "デジタル化推進の取組について",
      "街のにぎわい創出の取組について",
      "常陸多賀駅周辺地区整備について",
      "スポーツを通じた「まちの活性化」について",
    ],
    outline: [
      {
        title: "市内における小中学校の再編計画について",
        points: [
          {
            text: "学校再編の進捗状況について",
            subPoints: [],
          },
          {
            text: "小中学校閉校予定地の利活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "デジタル化推進の取組について",
        points: [
          {
            text: "交流センターのネット予約の推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "街のにぎわい創出の取組について",
        points: [
          {
            text: "商店街が管理している街路灯について",
            subPoints: [],
          },
          {
            text: "コーディネーターの活動状況と機能拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸多賀駅周辺地区整備について",
        points: [
          {
            text: "進捗状況と今後の整備スケジュールについて",
            subPoints: [],
          },
          {
            text: "「つくる」と「つかう」がリンクした駅前空間再生について",
            subPoints: [],
          },
        ],
      },
      {
        title: "スポーツを通じた「まちの活性化」について",
        points: [
          {
            text: "ガバメントクラウドファンディングの在り方について",
            subPoints: [],
          },
          {
            text: "様々なスポーツチームとの連携について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=438",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1548",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-7",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-06",
    dayIndex: 2,
    order: 7,
    memberName: "白石 敦",
    familyName: "白石",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["財政政策について", "今後のスポーツ施策について"],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "令和５年度の予算編成について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "今後のスポーツ施策について",
        points: [
          {
            text: "小中学校の校庭芝生化のさらなる推進について",
            subPoints: [],
          },
          {
            text: "スポーツアカデミーの設立について",
            subPoints: [],
          },
          {
            text: "市民運動公園陸上競技場の整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=439",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1550",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-8",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-06",
    dayIndex: 2,
    order: 8,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民の健康づくりについて",
      "市民への居住支援の取組について",
      "環境美化に向けた草木対策について",
    ],
    outline: [
      {
        title: "市民の健康づくりについて",
        points: [
          {
            text: "帯状疱疹ワクチン接種補助について",
            subPoints: [],
          },
          {
            text: "歯と口腔の健康づくりについて",
            subPoints: [
              "歯周病対策による生活習慣病予防の取組について",
              "小中学校におけるフッ化物洗口の推進について",
            ],
          },
        ],
      },
      {
        title: "市民への居住支援の取組について",
        points: [
          {
            text: "市営住宅の環境整備について",
            subPoints: [],
          },
          {
            text: "空き家利活用の促進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "環境美化に向けた草木対策について",
        points: [
          {
            text: "空き地等の草木対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=440",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1550",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-9",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-06",
    dayIndex: 2,
    order: 9,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "物価高騰の中で国民健康保険料の負担を軽減することについて",
      "教育行政について",
      "東海第二発電所の再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "感染状況の把握について",
            subPoints: [],
          },
          {
            text: "ＰＣＲ検査の体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "物価高騰の中で国民健康保険料の負担を軽減することについて",
        points: [
          {
            text: "物価高騰の中での被保険者の負担軽減について",
            subPoints: [],
          },
          {
            text: "子供の均等割額の軽減措置の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育行政について",
        points: [
          {
            text: "少人数教育の推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の再稼働問題について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=441",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1550",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-10",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-06",
    dayIndex: 2,
    order: 10,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "小川市長２期８年の評価と政策課題について",
      "新型コロナウイルス対策について",
      "学校教育について",
      "日立駅前大型商業施設について",
    ],
    outline: [
      {
        title: "小川市長２期８年の評価と政策課題について",
        points: [
          {
            text: "２期８年の政策（事業）及び財政運営等の評価",
            subPoints: [],
          },
          {
            text: "日立市政の政策課題と方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "新型コロナウイルス対策について",
        points: [
          {
            text: "今までの対策の検証による評価と課題",
            subPoints: [],
          },
          {
            text: "第８波の認識と対応及び対策の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育について",
        points: [
          {
            text: "ＩＣＴ教育環境整備の現状と課題",
            subPoints: [],
          },
          {
            text: "部活動地域移行の課題と方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立駅前大型商業施設について",
        points: [
          {
            text: "エリアの再整備構想及び投資総額（財源）と効果",
            subPoints: [],
          },
          {
            text: "本館等へのテナントの誘致状況と課題と方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=442",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1550",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-4-teirei-11",
    sessionKey: "hitachi-r4-4-teirei",
    sessionName: "令和4年第4回定例会",
    questionDate: "2022-12-06",
    dayIndex: 2,
    order: 11,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "介護施設の新型コロナ感染状況と賃金保障について",
      "安心して飲める水道について",
      "再生資源の回収について",
      "ゼロカーボンシティひたちに向けた取組について",
    ],
    outline: [
      {
        title: "介護施設の新型コロナ感染状況と賃金保障について",
        points: [
          {
            text: "事業所における第７波の新型コロナ感染の状況",
            subPoints: [],
          },
          {
            text: "休館時の職員の賃金保障",
            subPoints: [],
          },
          {
            text: "介護職員の賃上げ",
            subPoints: [],
          },
        ],
      },
      {
        title: "安心して飲める水道について",
        points: [
          {
            text: "十王川系の検査実施方法",
            subPoints: [],
          },
          {
            text: "十王川系へシフトしたプロセス",
            subPoints: [],
          },
          {
            text: "上下水道フェアなど広報の取組",
            subPoints: [],
          },
        ],
      },
      {
        title: "再生資源の回収について",
        points: [
          {
            text: "自治会の当番制",
            subPoints: [],
          },
          {
            text: "販売店との連携",
            subPoints: [],
          },
        ],
      },
      {
        title: "ゼロカーボンシティひたちに向けた取組について",
        points: [
          {
            text: "ひたちゼロカーボンシティビジョン",
            subPoints: [],
          },
          {
            text: "再生可能エネルギー推進事業",
            subPoints: [],
          },
          {
            text: "ＣＯ2排出を減らすための事業者への支援",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=443",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1550",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20221205_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-1",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 1,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子どもたちの命と安全を守るための取組について",
      "障害者手帳の取得支援と利便性向上のための取組について",
    ],
    outline: [
      {
        title: "子どもたちの命と安全を守るための取組について",
        points: [
          {
            text: "暑さから子どもたちの命を守るための取組について",
            subPoints: [
              "学校体育館へのエアコン設置について",
              "久慈サンピア日立スポーツセンター体育館へのエアコン設置について",
            ],
          },
          {
            text: "犯罪から子どもたちを守るための取組について",
            subPoints: [
              "子どもたちを守るための防犯対策について",
              "通学路への防犯カメラ設置の拡充について",
            ],
          },
        ],
      },
      {
        title: "障害者手帳の取得支援と利便性向上のための取組について",
        points: [
          {
            text: "障害者手帳の申請に必要な診断書費用への助成について",
            subPoints: [],
          },
          {
            text: "障害者手帳のデジタル化による利便性向上について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=415",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-2",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 2,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者のおでかけ支援・健康づくり・交流促進への取組について",
      "魅力ある助川山市民の森の活用について",
      "安全・安心なまちづくりへの取組について",
      "防災・減災への取組について",
      "学校教育現場について",
    ],
    outline: [
      {
        title: "高齢者のおでかけ支援・健康づくり・交流促進への取組について",
        points: [
          {
            text: "高齢者おでかけのきっかけづくり・健康づくり・交流支援への取組としてのボウリング活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "魅力ある助川山市民の森の活用について",
        points: [
          {
            text: "利用する人の立場に立った整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全・安心なまちづくりへの取組について",
        points: [
          {
            text: "防犯カメラの設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災への取組について",
        points: [
          {
            text: "消防本部としての水害への備え・対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場について",
        points: [
          {
            text: "児童生徒・保護者・教職員・学校職員を取り巻く環境改善への取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=416",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-3",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 3,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "公設児童クラブの継続利用について",
      "自主学習環境の拡充について",
      "循環型社会の実現に向けたリユース促進について",
      "防災支援システムの構築について",
    ],
    outline: [
      {
        title: "公設児童クラブの継続利用について",
        points: [],
      },
      {
        title: "自主学習環境の拡充について",
        points: [
          {
            text: "交流センターへの学習環境整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "循環型社会の実現に向けたリユース促進について",
        points: [],
      },
      {
        title: "防災支援システムの構築について",
        points: [
          {
            text: "行政における情報収集の効率化支援について",
            subPoints: [],
          },
          {
            text: "市民への情報収集支援について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=417",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-4",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 4,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "かみね公園内の既存施設の整備について",
      "市民に寄り添った終活の支援について",
    ],
    outline: [
      {
        title: "かみね公園内の既存施設の整備について",
        points: [
          {
            text: "ホリゾンかみねとかみね市民プールについて",
            subPoints: [],
          },
          {
            text: "𠮷田正音楽記念館について",
            subPoints: [
              "𠮷田正音楽記念館の現状について",
              "１階映像シアターの活用について",
              "𠮷田正音楽記念館の更なる活用策について",
            ],
          },
        ],
      },
      {
        title: "市民に寄り添った終活の支援について",
        points: [
          {
            text: "福祉事務所が関わる引取手のいない遺骨について",
            subPoints: [],
          },
          {
            text: "個人の意思を尊重できる施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=418",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-5",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 5,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民が安全に暮らせるまちづくりについて",
      "将来を見据えた水道事業施策について",
    ],
    outline: [
      {
        title: "市民が安全に暮らせるまちづくりについて",
        points: [
          {
            text: "生活道路の安全性向上に向けた改善について",
            subPoints: [],
          },
          {
            text: "登下校時における児童の安全確保について",
            subPoints: [],
          },
        ],
      },
      {
        title: "将来を見据えた水道事業施策について",
        points: [
          {
            text: "安定水源確保への対応について",
            subPoints: [
              "十王浄水場の機能強化について",
              "日立市上下水道事業経営戦略に与える影響について",
            ],
          },
          {
            text: "今後の日立市上下水道事業経営戦略について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=419",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-6",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 6,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染等の対策について",
      "次年度の予算編成について",
      "日立市の特別支援教育について",
      "東海第二原発再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染等の対策について",
        points: [
          {
            text: "感染状況の経過と現状及び傾向分析等と対応",
            subPoints: [],
          },
          {
            text: "今までのコロナ対策事業の検証（体制と進捗状況）",
            subPoints: [],
          },
          {
            text: "今後の対策（市民、学校、事業所、広報、相談等）",
            subPoints: [],
          },
          {
            text: "コロナ及び物価高騰等の影響と対策（事業所、市民）",
            subPoints: [],
          },
        ],
      },
      {
        title: "次年度の予算編成について",
        points: [
          {
            text: "現年度の歳入、歳出の見通し等",
            subPoints: [],
          },
          {
            text: "過年度〜現年度事業の費用対効果等の検証と反映",
            subPoints: [],
          },
          {
            text: "次年度予算編成の基本的な考え方と重点政策等",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の特別支援教育について",
        points: [
          {
            text: "日立特別支援学校の位置づけと建て替え",
            subPoints: [],
          },
          {
            text: "特別支援教育の児童生徒数と教職員の現状と課題",
            subPoints: [],
          },
          {
            text: "特別支援教育（学校、学級）の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "政府の原発再稼働方針に対する市長見解",
            subPoints: [],
          },
          {
            text: "今後の対応（首長懇談会との関係ほか）",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=420",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-7",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-05",
    dayIndex: 1,
    order: 7,
    memberName: "杉本 和子",
    familyName: "杉本",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["新たなにぎわいの創出について"],
    outline: [
      {
        title: "新たなにぎわいの創出について",
        points: [
          {
            text: "交流人口拡大に向けたこれまでの観光施策について",
            subPoints: [],
          },
          {
            text: "新たなにぎわい創出に向けた取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=421",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1538",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-8",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 8,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対応地方創生臨時交付金について",
      "中心市街地の活性化について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対応地方創生臨時交付金について",
        points: [],
      },
      {
        title: "中心市街地の活性化について",
        points: [
          {
            text: "中心市街地の現状と課題及び今後の方向性について",
            subPoints: [],
          },
          {
            text: "イトーヨーカドー日立店閉店から",
            subPoints: [
              "閉店後の活用状況及び中心市街地の商業施設の在り方について",
              "イトーヨーカド一跡地の取得の報道を受けた市民の反応について",
            ],
          },
          {
            text: "日立駅東跨線人道橋の存続について",
            subPoints: [],
          },
          {
            text: "日立駅前の海岸線の整備について",
            subPoints: [
              "日立バイパス下の仮設道路の撤去について",
              "海岸線の回遊性による活性化について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=423",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-9",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 9,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立風流物展示施設等整備事業について",
      "日立市十王総合健康福祉センターの更なる充実策について",
      "日立特別支援学校での学校給食再調理について",
    ],
    outline: [
      {
        title: "日立風流物展示施設等整備事業について",
        points: [],
      },
      {
        title: "日立市十王総合健康福祉センターの更なる充実策について",
        points: [
          {
            text: "福祉プラザについて",
            subPoints: [
              "トレーニング器具の更新について",
              "大広間への洋式スペースの確保について",
            ],
          },
          {
            text: "十王デイサービスセンターの今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立特別支援学校での学校給食再調理について",
        points: [
          {
            text: "南高野学校給食共同調理場による再調理給食の提供について",
            subPoints: [],
          },
          {
            text: "基本計画策定を進めている日立特別支援学校への再調理室整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=424",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-10",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 10,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "本市の経済基盤を支えるものづくり産業の支援について",
      "奥日立きららの里について",
      "投票率の向上について",
      "日立ショッピングセンター周辺整備について",
    ],
    outline: [
      {
        title: "本市の経済基盤を支えるものづくり産業の支援について",
        points: [],
      },
      {
        title: "奥日立きららの里について",
        points: [],
      },
      {
        title: "投票率の向上について",
        points: [
          {
            text: "世代別の投票率について",
            subPoints: [],
          },
          {
            text: "現状の投票率に対する向上策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立ショッピングセンター周辺整備について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=425",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-11",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 11,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "特別支援教育の支援体制について",
      "コロナ禍におけるひとり親世帯への支援について",
      "オーガニック給食について",
    ],
    outline: [
      {
        title: "特別支援教育の支援体制について",
        points: [
          {
            text: "日立特別支援学校について",
            subPoints: [
              "現在抱えている課題について",
              "教員配置への対応について",
              "今後の在り方について",
            ],
          },
          {
            text: "特別支援学級について",
            subPoints: [
              "現在抱えている課題について",
              "各学校における特別支援教育の推進体制について",
            ],
          },
          {
            text: "（仮称）特別支援課の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "コロナ禍におけるひとり親世帯への支援について",
        points: [],
      },
      {
        title: "オーガニック給食について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=426",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-12",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 12,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["総合型地域スポーツクラブの現状と今後"],
    outline: [
      {
        title: "総合型地域スポーツクラブの現状と今後",
        points: [
          {
            text: "市内の地域スポーツクラブの現状",
            subPoints: [],
          },
          {
            text: "地域スポーツクラブから見た中学生部活動の受入れ",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=427",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-3-teirei-13",
    sessionKey: "hitachi-r4-3-teirei",
    sessionName: "令和4年第3回定例会",
    questionDate: "2022-09-06",
    dayIndex: 2,
    order: 13,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コロナ禍での「みんなでのばそう健康寿命」について",
      "コロナ禍における生活困窮者への支援について",
      "保育士の処遇改善について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "コロナ禍での「みんなでのばそう健康寿命」について",
        points: [
          {
            text: "健康診査について",
            subPoints: [],
          },
          {
            text: "運動、体操の取組について",
            subPoints: [],
          },
          {
            text: "メンタルヘルスについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "コロナ禍における生活困窮者への支援について",
        points: [
          {
            text: "相談体制と支援制度について",
            subPoints: [],
          },
          {
            text: "住宅に関する支援について",
            subPoints: [],
          },
          {
            text: "生活保護制度に係る扶養義務者への照会について",
            subPoints: [],
          },
        ],
      },
      {
        title: "保育士の処遇改善について",
        points: [],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "原子力災害発生時の情報伝達について",
            subPoints: [],
          },
          {
            text: "情報伝達に関する訓練等について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=428",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1540",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220905_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-1",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 1,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症について",
      "学校教育の諸課題について",
      "東海第二原発再稼働について",
      "新産業廃棄物最終処分場建設について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症について",
        points: [
          {
            text: "感染者の実態把握の現状と課題及び対策等",
            subPoints: [],
          },
          {
            text: "今までの感染症対策の検証",
            subPoints: [],
          },
          {
            text: "これからの感染症対策とウィズコロナへの対応",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育の諸課題について",
        points: [
          {
            text: "学校再編推進事業の進捗状況と課題",
            subPoints: [],
          },
          {
            text: "不登校の現状と分析及び対策",
            subPoints: [],
          },
          {
            text: "通学路の危険箇所対策等",
            subPoints: [],
          },
          {
            text: "部活動の課題と方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "首長懇談会の経過（内容等）と市長見解",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "基本計画の総括的評価と留意すべき基本的認識等",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=401",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-2",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 2,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "移住・定住促進に向けた空き家利活用の取組について",
      "公園の多様な活用について",
      "フリースクール支援について",
      "（仮称）会瀬スポーツ広場整備事業について",
    ],
    outline: [
      {
        title: "移住・定住促進に向けた空き家利活用の取組について",
        points: [
          {
            text: "二地域居住の推進について",
            subPoints: [],
          },
          {
            text: "空き家利活用促進に係る助成事業の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公園の多様な活用について",
        points: [
          {
            text: "インクルーシブな視点での遊具設置について",
            subPoints: [],
          },
          {
            text: "防災機能について",
            subPoints: [],
          },
          {
            text: "駐車場の確保について",
            subPoints: [],
          },
        ],
      },
      {
        title: "フリースクール支援について",
        points: [
          {
            text: "不登校児童生徒を支援する民間施設に関するガイドラインの作成について",
            subPoints: [],
          },
          {
            text: "官民双方の強みを活かすサポート体制づくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "（仮称）会瀬スポーツ広場整備事業について",
        points: [
          {
            text: "進捗状況と今後の整備スケジュールについて",
            subPoints: [],
          },
          {
            text: "駐車場整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=402",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-3",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 3,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["児童生徒のコロナ感染者数の増加"],
    outline: [
      {
        title: "児童生徒のコロナ感染者数の増加",
        points: [
          {
            text: "今年の児童生徒の市内感染者数",
            subPoints: [],
          },
          {
            text: "児童生徒の疑われる感染原因",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=403",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-4",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 4,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "サイクリング環境の整備について",
      "元気カフェ事業について",
      "学校教育現場について",
      "人口減少への取組について",
    ],
    outline: [
      {
        title: "サイクリング環境の整備について",
        points: [
          {
            text: "久慈川サイクリングコースの活用及び利用者の利便性向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "元気カフェ事業について",
        points: [
          {
            text: "事業の効果と課題について",
            subPoints: [],
          },
          {
            text: "既存施設・民間事業者の有効活用及び事業展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場について",
        points: [
          {
            text: "児童生徒・保護者・教職員を取り巻く環境改善への取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "人口減少への取組について",
        points: [
          {
            text: "現実から考える今後について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=404",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-5",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 5,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民が利用しやすい日立シビックセンターについて",
      "教育環境の充実について",
      "小学校休業等対応助成金について",
    ],
    outline: [
      {
        title: "市民が利用しやすい日立シビックセンターについて",
        points: [
          {
            text: "会議室等の施設使用料金について",
            subPoints: [],
          },
          {
            text: "マーブルホールのトイレ整備と階段に流れる水の対策について",
            subPoints: [],
          },
          {
            text: "子育て世代が利用しやすい施設整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育環境の充実について",
        points: [
          {
            text: "学校休業時のタブレット端末を活用した授業配信について",
            subPoints: [],
          },
          {
            text: "公設児童クラブを利用する子供たちのための学校施設利用について",
            subPoints: [
              "公設児童クラブの学校施設利用の現状について",
              "公設児童クラブが学校施設を利用することの今後の方向性について",
            ],
          },
        ],
      },
      {
        title: "小学校休業等対応助成金について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=405",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-6",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-06",
    dayIndex: 1,
    order: 6,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナ感染症対策について",
      "インボイス制度によるシルバー人材センター会員への影響について",
      "市営住宅の入居要件の緩和について",
      "東海第二発電所の再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナ感染症対策について",
        points: [
          {
            text: "新型コロナ感染症第６波の感染状況とワクチン接種について",
            subPoints: [],
          },
          {
            text: "ＰＣＲ検査を無料で実施することについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "インボイス制度によるシルバー人材センター会員への影響について",
        points: [],
      },
      {
        title: "市営住宅の入居要件の緩和について",
        points: [],
      },
      {
        title: "東海第二発電所の再稼働問題について",
        points: [
          {
            text: "再稼働に向けた工事について",
            subPoints: [],
          },
          {
            text: "広域避難計画について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=406",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1528",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-7",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-07",
    dayIndex: 2,
    order: 7,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["脱炭素・循環型社会に向けた取組について"],
    outline: [
      {
        title: "脱炭素・循環型社会に向けた取組について",
        points: [
          {
            text: "ごみの適正処理による循環型社会の形成について",
            subPoints: [
              "廃プラスチック類の分別回収について",
              "生ごみの分別回収について",
              "紙類ごみの分別回収について",
            ],
          },
          {
            text: "市民が再生資源を出しやすい環境づくりについて",
            subPoints: [
              "公平に再生資源を出せる取組について",
              "清掃センターに持ち込む再生資源の無料化について",
            ],
          },
          {
            text: "ごみ減量に向けた市民意識の向上策について",
            subPoints: [
              "市民が取り組める脱炭素化について",
              "一般廃棄物の焼却に伴う二酸化炭素排出量の目標値の設定について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=407",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1530",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-8",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-07",
    dayIndex: 2,
    order: 8,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市若者資格取得補助金について",
      "ＬＧＢＴＱの方が相談できる窓口設置について",
      "公共交通における乗合タクシーの活用について",
    ],
    outline: [
      {
        title: "日立市若者資格取得補助金について",
        points: [
          {
            text: "補助金の目的",
            subPoints: [],
          },
          {
            text: "補助金支給の実績",
            subPoints: [],
          },
          {
            text: "今後の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＬＧＢＴＱの方が相談できる窓口設置について",
        points: [
          {
            text: "相談窓口設置の目的",
            subPoints: [],
          },
          {
            text: "相談を受ける対象と相談内容",
            subPoints: [],
          },
          {
            text: "広報など今後の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共交通における乗合タクシーの活用について",
        points: [
          {
            text: "乗合タクシーの活用状況及び実証実験の結果",
            subPoints: [],
          },
          {
            text: "坂下地区「みなみ号」の運行体系の変更",
            subPoints: [],
          },
          {
            text: "公共交通施策への活用に向けた今後の方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=408",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1530",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-9",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-07",
    dayIndex: 2,
    order: 9,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市内の空き家対策について",
      "ｅスポーツの活用による健康維持と交流機会の創出について",
    ],
    outline: [
      {
        title: "市内の空き家対策について",
        points: [
          {
            text: "空き家利活用を促すための取組について",
            subPoints: [
              "補助金制度の拡充について",
              "空き家活用集中相談会の開催について",
              "中古住宅の流通を促す動画配信について",
            ],
          },
          {
            text: "空き家発生の抑制に向けた取組について",
            subPoints: [
              "「空き家予備軍」も対象とした出前講座の開催について",
              "空き家情報の早期把握について",
            ],
          },
        ],
      },
      {
        title: "ｅスポーツの活用による健康維持と交流機会の創出について",
        points: [
          {
            text: "身近な場所へのｅスポーツ環境整備について",
            subPoints: [],
          },
          {
            text: "ｅスポーツ普及に向けた資格習得について",
            subPoints: [],
          },
          {
            text: "ｅスポーツによる多世代交流について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=409",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1530",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-2-teirei-10",
    sessionKey: "hitachi-r4-2-teirei",
    sessionName: "令和4年第2回定例会",
    questionDate: "2022-06-07",
    dayIndex: 2,
    order: 10,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市地域集会所について",
      "教育行政について",
      "市民生活をサポートする取組について",
    ],
    outline: [
      {
        title: "日立市地域集会所について",
        points: [
          {
            text: "地域集会所の現状について",
            subPoints: [],
          },
          {
            text: "日立市地域集会所建設等補助制度の対象事業の中に解体費用を加えることについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育行政について",
        points: [
          {
            text: "学校給食費の無償化について",
            subPoints: [
              "学校給食費無償化に向けた取組の現状について",
              "公立中学校の給食費無償化について",
            ],
          },
          {
            text: "小中学校での清掃活動について",
            subPoints: [
              "ウィズコロナを考えた本市の学校清掃について",
              "学校校舎の高所窓ガラス拭き清掃の外部委託について",
            ],
          },
        ],
      },
      {
        title: "市民生活をサポートする取組について",
        points: [
          {
            text: "男性トイレ個室へのサニタリーボックスの設置について",
            subPoints: [],
          },
          {
            text: "日立市産前・産後ママサポート事業の利用料金について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=410",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1530",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220606_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-1",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 1,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナ感染拡大に伴う学校や保護者への対応について",
      "新型コロナ感染拡大に伴う市民や事業者への支援について",
      "新産業廃棄物最終処分場基本計画について",
    ],
    outline: [
      {
        title: "新型コロナ感染拡大に伴う学校や保護者への対応について",
        points: [
          {
            text: "学校における感染状況",
            subPoints: ["２月時点における判断のプロセス", "学年閉鎖等の状況"],
          },
        ],
      },
      {
        title: "新型コロナ感染拡大に伴う市民や事業者への支援について",
        points: [
          {
            text: "住民税非課税世帯等臨時特別給付金における家計急変世帯に対する申請数",
            subPoints: [],
          },
          {
            text: "生活困窮世帯等に対する日立市社会福祉協議会との連携",
            subPoints: [],
          },
          {
            text: "雇用維持の支援",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場基本計画について",
        points: [
          {
            text: "第４回までの基本計画策定委員会の受止め",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=389",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-2",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 2,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "歴史的建造物である暇修館と旧共楽館（日立武道館）の今後の活用について",
      "市民生活の利便性向上のためのデジタル活用について",
    ],
    outline: [
      {
        title:
          "歴史的建造物である暇修館と旧共楽館（日立武道館）の今後の活用について",
        points: [
          {
            text: "暇修館の活用と駐車場の整備について",
            subPoints: [
              "暇修館の活用について",
              "暇修館利用者のための駐車場整備について",
            ],
          },
          {
            text: "旧共楽館（日立武道館）の２階部分の活用について",
            subPoints: [],
          },
          {
            text: "文化財サポーター制度の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民生活の利便性向上のためのデジタル活用について",
        points: [
          {
            text: "コミュニティ活動におけるデジタル活用について",
            subPoints: [
              "日立市コミュニティ活動推進行動計画の中のデジタル化の推進について",
              "ＬＩＮＥ回覧の活用について",
            ],
          },
          {
            text: "日立市電子書籍貸出サービスの活用について",
            subPoints: [
              "高齢者のための電子書籍貸出サービスを活用した読書推進について",
              "子どものための電子書籍貸出サービスを活用した読書推進について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=390",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-3",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 3,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナ感染症対策について",
      "東海第二発電所の再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナ感染症対策について",
        points: [
          {
            text: "感染拡大を抑える検査体制について",
            subPoints: [
              "第６波の急激な感染拡大への対応について",
              "高齢者・障害者施設、医療関係施設、保育園、幼稚園、学校などで、定期的に無料で検査を行うことについて",
            ],
          },
          {
            text: "重症化を防ぐワクチン接種の取組について",
            subPoints: ["３回目接種について", "小児のワクチン接種について"],
          },
          {
            text: "自宅療養者への支援について",
            subPoints: [],
          },
          {
            text: "国民健康保険の傷病手当金について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の再稼働問題について",
        points: [
          {
            text: "東海第二発電所の燃料装荷について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=391",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-4",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 4,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コロナ禍における新たな生活様式での支援体制について",
      "ウィズコロナを体現する新たな観光スタイルの導入について",
      "日立市インターネットモニターの活用について",
    ],
    outline: [
      {
        title: "コロナ禍における新たな生活様式での支援体制について",
        points: [
          {
            text: "ＤＶと子ども虐待支援の現状について",
            subPoints: [
              "本市における実態と支援について",
              "配偶者暴力相談支援について",
              "啓発活動について",
            ],
          },
          {
            text: "ひきこもり支援の現状について",
            subPoints: [
              "本市における実態と支援について",
              "県や関連団体等との支援体制について",
              "本市における早期支援について",
            ],
          },
        ],
      },
      {
        title: "ウィズコロナを体現する新たな観光スタイルの導入について",
        points: [],
      },
      {
        title: "日立市インターネットモニターの活用について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=392",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-5",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 5,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "敬老高齢者元気応援事業について",
      "おいしいひたちごはん事業について",
      "新型コロナウイルス感染症の影響を受けている事業者への支援について",
      "児童・生徒の学習環境整備及び教職員の負担軽減について",
      "消防行政について",
    ],
    outline: [
      {
        title: "敬老高齢者元気応援事業について",
        points: [
          {
            text: "事業がもたらした効果と今後の展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "おいしいひたちごはん事業について",
        points: [
          {
            text: "事業の効果と課題及び今後の展開について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "新型コロナウイルス感染症の影響を受けている事業者への支援について",
        points: [
          {
            text: "路線バス・貸切バス事業者及びタクシー事業者への支援について",
            subPoints: [],
          },
          {
            text: "ホテル等の大宴会場を有している事業者への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "児童・生徒の学習環境整備及び教職員の負担軽減について",
        points: [
          {
            text: "リモート学習実施から見えてきた課題と課題解決への取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "消防行政について",
        points: [
          {
            text: "南部消防署整備がもたらした効果と課題及び課題解決への取組について",
            subPoints: [],
          },
          {
            text: "北部消防署及び十王出張所が抱える課題と課題解決への取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=393",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-6",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-08",
    dayIndex: 1,
    order: 6,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["若者応援に向けた環境づくりについて", "生活利便性の向上について"],
    outline: [
      {
        title: "若者応援に向けた環境づくりについて",
        points: [
          {
            text: "若者が気軽に集える場づくりについて",
            subPoints: [],
          },
          {
            text: "若者専用ネットワークの構築について",
            subPoints: [],
          },
        ],
      },
      {
        title: "生活利便性の向上について",
        points: [
          {
            text: "高齢者へのスマートフォン導入支援について",
            subPoints: [
              "購入費補助について",
              "定期的な巡回講座の開催について",
              "相談事業体制について",
            ],
          },
          {
            text: "インターネット診察予約システムの導入支援について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=394",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1518",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-7",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-09",
    dayIndex: 2,
    order: 7,
    memberName: "杉本 和子",
    familyName: "杉本",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "狭あい道路の整備と課題について",
      "堅破山登り口への道路整備について",
    ],
    outline: [
      {
        title: "狭あい道路の整備と課題について",
        points: [
          {
            text: "果樹農地の寄附に伴う損失の補償について",
            subPoints: [],
          },
          {
            text: "狭あい道路の建築後退について",
            subPoints: [],
          },
          {
            text: "建築後退の運用変更について",
            subPoints: [],
          },
          {
            text: "道路整備の条件について",
            subPoints: [],
          },
          {
            text: "狭あい道路に関する要綱等について",
            subPoints: [],
          },
        ],
      },
      {
        title: "堅破山登り口への道路整備について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=395",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1520",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-8",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-09",
    dayIndex: 2,
    order: 8,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "「かみね公園活性化基本計画」を実現するための飲食・物販部門への官民連携「パークＰＦＩ」の導入について",
      "ひとり親世帯の方へ向けた養育費の確保支援について",
      "清掃センターの混雑解消対策について",
    ],
    outline: [
      {
        title:
          "「かみね公園活性化基本計画」を実現するための飲食・物販部門への官民連携「パークＰＦＩ」の導入について",
        points: [],
      },
      {
        title: "ひとり親世帯の方へ向けた養育費の確保支援について",
        points: [
          {
            text: "養育費の取決めに対するサポートについて",
            subPoints: [],
          },
          {
            text: "養育費の確保支援事業について",
            subPoints: [],
          },
        ],
      },
      {
        title: "清掃センターの混雑解消対策について",
        points: [
          {
            text: "清掃センターへのごみ持込みの現状について",
            subPoints: [],
          },
          {
            text: "混雑時の対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=396",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1520",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220308_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-daihyo-1",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-07",
    dayIndex: null,
    order: 1,
    memberName: "白石 敦",
    familyName: "白石",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: ["市長の施政方針について", "産業政策について", "教育施策について"],
    outline: [
      {
        title: "市長の施政方針について",
        points: [
          {
            text: "これまでの市政運営を振り返って",
            subPoints: ["現総合計画後期基本計画について"],
          },
          {
            text: "令和４年度の市政運営について",
            subPoints: [
              "「ひたち型スマートライフ」の構築について",
              "「ゼロカーボンシティひたち」の実現に向けて",
              "「かがやく若者であふれるひたち」の実現に向けて",
              "ひたちＢＲＴを活かしたまちづくりについて",
            ],
          },
          {
            text: "新型コロナウイルス感染症対策について",
            subPoints: [],
          },
          {
            text: "財政政策について",
            subPoints: [
              "将来を見据えた財政運営について",
              "今後の自主財源確保について",
            ],
          },
        ],
      },
      {
        title: "産業政策について",
        points: [
          {
            text: "産学官連携による人材育成について",
            subPoints: [],
          },
          {
            text: "創業支援の取組について",
            subPoints: [
              "創業者の育成について",
              "創業者コミュニティの構築について",
            ],
          },
          {
            text: "中小企業への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育施策について",
        points: [
          {
            text: "キャリア教育の拡充について",
            subPoints: [],
          },
          {
            text: "コロナ禍における学校教育について",
            subPoints: [],
          },
          {
            text: "教職員の働き方改革について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=385",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1516",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220307_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-daihyo-2",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-07",
    dayIndex: null,
    order: 2,
    memberName: "飛田 謙一",
    familyName: "飛田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "新しい総合計画のスタートに当たって",
      "市政の発展を支える財政運営について",
      "日立市の観光振興について",
    ],
    outline: [
      {
        title: "新しい総合計画のスタートに当たって",
        points: [
          {
            text: "市政運営にかける小川市長の思いについて",
            subPoints: [],
          },
          {
            text: "新しい総合計画の推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市政の発展を支える財政運営について",
        points: [],
      },
      {
        title: "日立市の観光振興について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=386",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1516",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220307_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-daihyo-3",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-07",
    dayIndex: null,
    order: 3,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "市政運営における人材確保について",
      "行政のデジタル化推進について",
      "都市基盤整備について",
      "環境政策について",
      "消防施設の充実について",
    ],
    outline: [
      {
        title: "市政運営における人材確保について",
        points: [],
      },
      {
        title: "行政のデジタル化推進について",
        points: [
          {
            text: "教育環境の整備について",
            subPoints: [],
          },
          {
            text: "市民の健康情報の活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "都市基盤整備について",
        points: [
          {
            text: "市民生活のための住環境の確保について",
            subPoints: [
              "交通網の整備による交通手段の確保について",
              "住政策の今後について",
            ],
          },
          {
            text: "南部地区の産業立地について",
            subPoints: [],
          },
          {
            text: "南部地域におけるスポーツ施設の整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "環境政策について",
        points: [
          {
            text: "環境都市宣言後の環境の現状と今後の脱炭素化に向けた取組について",
            subPoints: [
              "環境都市宣言後の現状と今後について",
              "脱炭素化に向けた取組について",
            ],
          },
          {
            text: "自然災害における個別避難計画の策定について",
            subPoints: [],
          },
        ],
      },
      {
        title: "消防施設の充実について",
        points: [
          {
            text: "消防署の更新について",
            subPoints: [],
          },
          {
            text: "消防水利の更新について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=387",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1516",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220307_0001.pdf",
  },
  {
    id: "hitachi-r4-1-teirei-daihyo-4",
    sessionKey: "hitachi-r4-1-teirei",
    sessionName: "令和4年第1回定例会",
    questionDate: "2022-03-07",
    dayIndex: null,
    order: 4,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: "ひたち未来",
    isRepresentative: true,
    format: null,
    items: [
      "小川市政の政策及び事業評価と課題等について",
      "新型コロナウイルス感染症対策について",
      "新産業廃棄物最終処分場建設について",
      "東海第二原発再稼働について",
      "学校教育現場の諸問題について",
      "産業政策について",
    ],
    outline: [
      {
        title: "小川市政の政策及び事業評価と課題等について",
        points: [
          {
            text: "２期までの政策及び事業評価",
            subPoints: [],
          },
          {
            text: "日立市政の主要政策課題と対応方針",
            subPoints: [],
          },
          {
            text: "財政診断と見通し及び財政運営方針",
            subPoints: [],
          },
          {
            text: "ＥＢＰＭ政策立案システム",
            subPoints: [],
          },
        ],
      },
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "コロナ感染拡大の影響と対策",
            subPoints: [],
          },
          {
            text: "各種対策の事業評価と検証",
            subPoints: [],
          },
          {
            text: "ワクチン接種の経過と見通し",
            subPoints: [],
          },
          {
            text: "アフターコロナへの対応",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "確認書締結と基本計画案策定の経過と検証",
            subPoints: [],
          },
          {
            text: "茨城県の各種対策事業の検証システム等",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "市長の再稼働判断の視点と条件等",
            subPoints: [],
          },
          {
            text: "一般市民の意向把握と情報提供等",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場の諸問題について",
        points: [
          {
            text: "コロナ感染拡大の影響と対策",
            subPoints: [],
          },
          {
            text: "家庭の各種状況把握と対策",
            subPoints: [],
          },
          {
            text: "ヤングケアラーの実態と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "産業政策について",
        points: [
          {
            text: "基幹産業のグループ再編と構造変化への対応",
            subPoints: [],
          },
          {
            text: "新たな産業政策転換への視点と方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=388",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1516",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003803.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/803/20220307_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-1-1",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-06",
    dayIndex: 1,
    order: 1,
    orderPerDay: true,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "公共施設マネジメントの取組と考え方",
      "コミュニティの持続可能性と町内会",
    ],
    outline: [
      {
        title: "公共施設マネジメントの取組と考え方",
        points: [
          {
            text: "マネジメントの前期行動計画の進捗",
            subPoints: [],
          },
          {
            text: "削減目標１５％縮減の根拠",
            subPoints: [],
          },
        ],
      },
      {
        title: "コミュニティの持続可能性と町内会",
        points: [
          {
            text: "町内会の実態調査",
            subPoints: [],
          },
          {
            text: "コミュニティの持続のために",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=371",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1506",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-1-2",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-06",
    dayIndex: 1,
    order: 2,
    orderPerDay: true,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "奥日立きららの里について",
      "公共交通の未来について",
      "ひたちナビについて",
    ],
    outline: [
      {
        title: "奥日立きららの里について",
        points: [
          {
            text: "きららの里の設置目的について",
            subPoints: [],
          },
          {
            text: "施設の現状と課題について",
            subPoints: [],
          },
          {
            text: "民間との協働による再生について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公共交通の未来について",
        points: [
          {
            text: "ＡＩデマンド乗合タクシーの効果・課題について",
            subPoints: [],
          },
          {
            text: "公共交通の将来的な方向性について",
            subPoints: [],
          },
          {
            text: "民間との協働について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ひたちナビについて",
        points: [
          {
            text: "ひたちナビの現状と分析について",
            subPoints: [],
          },
          {
            text: "操作性の問題について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=372",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1506",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-1-3",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-06",
    dayIndex: 1,
    order: 3,
    orderPerDay: true,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["財政政策について", "デジタル社会の実現に向けた取組について"],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "令和４年度の予算編成について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "デジタル社会の実現に向けた取組について",
        points: [
          {
            text: "本市が目指すデジタル社会について",
            subPoints: [],
          },
          {
            text: "デジタル化の推進と計画的な取組について",
            subPoints: [
              "データの利活用によるまちづくりについて",
              "デジタル化によるメリットを享受できる施策について",
              "推進体制の構築について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=373",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1506",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-1-4",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-06",
    dayIndex: 1,
    order: 4,
    orderPerDay: true,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "不登校児童生徒の支援策について",
      "商店会等が所有する街路灯について",
    ],
    outline: [
      {
        title: "不登校児童生徒の支援策について",
        points: [
          {
            text: "フリースクールの推進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "商店会等が所有する街路灯について",
        points: [
          {
            text: "直面している現状と課題について",
            subPoints: [],
          },
          {
            text: "今後の対策と対応について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=374",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1506",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-1-5",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-06",
    dayIndex: 1,
    order: 5,
    orderPerDay: true,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "ＩＣＴを活用した児童生徒への支援について",
      "少子高齢化対策事業について",
      "安全に利用できる河原子北浜海岸の駐車場整備について",
    ],
    outline: [
      {
        title: "ＩＣＴを活用した児童生徒への支援について",
        points: [
          {
            text: "タブレット端末を活用した児童生徒の支援について",
            subPoints: [],
          },
          {
            text: "デジタル教科書の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "少子高齢化対策事業について",
        points: [
          {
            text: "敬老会の在り方について",
            subPoints: [],
          },
          {
            text: "出産費用の助成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全に利用できる河原子北浜海岸の駐車場整備について",
        points: [
          {
            text: "河原子北浜海岸の駐車場の整備について",
            subPoints: [
              "河原子北浜海岸の駐車場の現状について",
              "今後の駐車場整備の方向性について",
            ],
          },
          {
            text: "駐車場入り口の安全対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=375",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1506",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-2-1",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-07",
    dayIndex: 2,
    order: 1,
    orderPerDay: true,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["男女雇用機会均等について", "県産業廃棄物最終処分場の整備について"],
    outline: [
      {
        title: "男女雇用機会均等について",
        points: [
          {
            text: "審議会の場の男女比率の経年変化",
            subPoints: [],
          },
          {
            text: "本市職員の管理職の男女比率",
            subPoints: [],
          },
          {
            text: "本市職員の男女別の勤続年数",
            subPoints: [],
          },
        ],
      },
      {
        title: "県産業廃棄物最終処分場の整備について",
        points: [
          {
            text: "基本計画策定委員会について",
            subPoints: [],
          },
          {
            text: "確認書について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=376",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1508",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-2-2",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-07",
    dayIndex: 2,
    order: 2,
    orderPerDay: true,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "教育行政について",
      "公立保育園における３歳以上児給食の主食持参について",
      "日立市女性センターの名称について",
    ],
    outline: [
      {
        title: "教育行政について",
        points: [
          {
            text: "日立特別支援学校への幼稚部設置について",
            subPoints: [],
          },
          {
            text: "小中学校の受水槽・高架水槽の適正管理について",
            subPoints: [
              "受水槽・高架水槽の現状について",
              "学校における管理体制について",
              "受水槽・高架水槽の計画的な改修等について",
            ],
          },
        ],
      },
      {
        title: "公立保育園における３歳以上児給食の主食持参について",
        points: [
          {
            text: "園児が持参する主食の現状について",
            subPoints: [],
          },
          {
            text: "私立保育園での主食提供について",
            subPoints: [],
          },
          {
            text: "公立保育園での完全給食実施の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市女性センターの名称について",
        points: [
          {
            text: "女性センターの名称についての市民の意識について",
            subPoints: [],
          },
          {
            text: "女性センターの名称変更について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=377",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1508",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-2-3",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-07",
    dayIndex: 2,
    order: 3,
    orderPerDay: true,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "生涯学習の環境づくりについて",
      "自然を活かした特色ある公園等の整備について",
    ],
    outline: [
      {
        title: "生涯学習の環境づくりについて",
        points: [
          {
            text: "新たな学びの場づくりについて",
            subPoints: [],
          },
          {
            text: "就労に向けた支援の拡充について",
            subPoints: [
              "奨学金制度を活用した支援について",
              "資格取得補助制度の拡充について",
            ],
          },
          {
            text: "生涯学習のさらなる活性化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "自然を活かした特色ある公園等の整備について",
        points: [
          {
            text: "小貝ヶ浜緑地の整備について",
            subPoints: [],
          },
          {
            text: "イトヨの里泉が森公園の整備について",
            subPoints: [],
          },
          {
            text: "赤羽緑地の整備について",
            subPoints: [],
          },
          {
            text: "いぶき山イブキ樹叢の活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=378",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1508",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-2-4",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-07",
    dayIndex: 2,
    order: 4,
    orderPerDay: true,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "国民健康保険制度について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "ワクチン接種について",
            subPoints: [],
          },
          {
            text: "「自宅療養者」への支援について",
            subPoints: [],
          },
          {
            text: "コロナ禍における介護サービス事業所等の状況と対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "国民健康保険制度について",
        points: [
          {
            text: "保険料の考え方について",
            subPoints: [],
          },
          {
            text: "納付金の推移について",
            subPoints: [],
          },
          {
            text: "１８歳未満の子供の均等割をなくすことについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "広域避難計画について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=379",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1508",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-4-teirei-2-5",
    sessionKey: "hitachi-r3-4-teirei",
    sessionName: "令和3年第4回定例会",
    questionDate: "2021-12-07",
    dayIndex: 2,
    order: 5,
    orderPerDay: true,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "東海第二原発再稼働問題について",
      "イトーヨーカドー日立店閉店への対策について",
      "部活動改革について",
      "コミュニティ政策について",
    ],
    outline: [
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "原発問題「自分ごと化会議」など市民の意見反映",
            subPoints: [],
          },
          {
            text: "広域避難計画の策定及び実効性",
            subPoints: [],
          },
          {
            text: "再稼働の是非の判断（時期及び想定根拠）",
            subPoints: [],
          },
        ],
      },
      {
        title: "イトーヨーカドー日立店閉店への対策について",
        points: [
          {
            text: "これからの商業政策の基本的方向性と展望",
            subPoints: [],
          },
          {
            text: "日立駅前エリア政策の基本方針と施設利用",
            subPoints: [],
          },
          {
            text: "全国（市内外）からの利用者公募、提案募集",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動改革について",
        points: [
          {
            text: "部活動の現状と課題",
            subPoints: [],
          },
          {
            text: "検討会議の設置",
            subPoints: [],
          },
        ],
      },
      {
        title: "コミュニティ政策について",
        points: [
          {
            text: "コミュニティ政策の目指すべき方向性と推進体制",
            subPoints: [],
          },
          {
            text: "次年度の具体的な推進項目と事業化、予算化",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=380",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1508",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20211206_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-1",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 1,
    orderPerDay: true,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "コロナ禍におけるＩＣＴを活用した学校教育について",
      "県の新産業廃棄物最終処分場整備の受入れについて",
    ],
    outline: [
      {
        title: "コロナ禍におけるＩＣＴを活用した学校教育について",
        points: [
          {
            text: "タブレット端末の効果と課題",
            subPoints: [],
          },
          {
            text: "プロジェクター導入で見込まれる効果と課題",
            subPoints: [],
          },
          {
            text: "オンライン授業の実施",
            subPoints: [],
          },
        ],
      },
      {
        title: "県の新産業廃棄物最終処分場整備の受入れについて",
        points: [
          {
            text: "検証内容について",
            subPoints: [],
          },
          {
            text: "市内事業者への訪問や声について",
            subPoints: [],
          },
          {
            text: "市民の声について",
            subPoints: [],
          },
          {
            text: "市民の理解について",
            subPoints: [],
          },
          {
            text: "受入れ決定の市民への周知について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=354",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-2",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 2,
    orderPerDay: true,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "次年度の予算編成について",
      "通学路等の安全対策について",
      "新産業廃棄物最終処分場建設について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "感染者の現状と要因等の分析及び基本的な対応",
            subPoints: [],
          },
          {
            text: "子どもの感染対策と学校等の運営",
            subPoints: [],
          },
          {
            text: "ワクチンの接種状況と課題及び見通し",
            subPoints: [],
          },
        ],
      },
      {
        title: "次年度の予算編成について",
        points: [
          {
            text: "現年度予算の収支及び次年度予算の歳入見通し",
            subPoints: [],
          },
          {
            text: "次年度予算編成の基本方針と重点政策及び編成作業",
            subPoints: [],
          },
        ],
      },
      {
        title: "通学路等の安全対策について",
        points: [
          {
            text: "実態把握及び対策、改善等の現状と課題",
            subPoints: [],
          },
          {
            text: "新たな安全対策のシステム構築",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "建設受入れに至った検証経過とその内容（根拠）",
            subPoints: [],
          },
          {
            text: "茨城県の対応や対策に対する今後の検証の進め方",
            subPoints: [],
          },
          {
            text: "市民等に対する情報の公開と説明責任",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=355",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-3",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 3,
    orderPerDay: true,
    memberName: "杉本 和子",
    familyName: "杉本",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "十王地域の観光資源の活用について",
      "十王川の水質保全等とその対策について",
    ],
    outline: [
      {
        title: "十王地域の観光資源の活用について",
        points: [],
      },
      {
        title: "十王川の水質保全等とその対策について",
        points: [
          {
            text: "太陽光発電所建設による水質への影響とその対策について",
            subPoints: [],
          },
          {
            text: "農地転用の搬入土砂による水質への影響と未然防止対策について",
            subPoints: [],
          },
          {
            text: "農地転用許可済み標識の掲示について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=356",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-4",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 4,
    orderPerDay: true,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "子供の貧困や孤食について",
      "東日本大震災以降の防災力向上について",
      "安定した上下水道サービスの提供について",
    ],
    outline: [
      {
        title: "子供の貧困や孤食について",
        points: [
          {
            text: "子供の貧困や孤食への支援について",
            subPoints: [],
          },
          {
            text: "地域子ども食堂に対する運営支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東日本大震災以降の防災力向上について",
        points: [
          {
            text: "震災から１０年間における取組の評価と今後の課題について",
            subPoints: [],
          },
          {
            text: "女性の視点から見る防災について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安定した上下水道サービスの提供について",
        points: [
          {
            text: "上下水道管の維持管理について",
            subPoints: [],
          },
          {
            text: "災害に強い水道の確立に向けて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=357",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-5",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 5,
    orderPerDay: true,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "東海第二発電所再稼働問題について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "拡大の状況と医療への影響について",
            subPoints: [],
          },
          {
            text: "感染拡大を食い止める取組について",
            subPoints: [
              "隔離施設や臨時医療施設について",
              "新型コロナウイルスワクチン接種について",
              "学校、幼稚園、保育園、放課後児童クラブ、高齢者・障害者施設などへの大規模検査について",
            ],
          },
        ],
      },
      {
        title: "東海第二発電所再稼働問題について",
        points: [
          {
            text: "東海第二発電所の再稼働に関する市長の見解について",
            subPoints: [],
          },
          {
            text: "日立市原子力安全対策懇談会の今後の開催について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=358",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-1-6",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-06",
    dayIndex: 1,
    order: 6,
    orderPerDay: true,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "救急車の迅速な救急搬送について",
      "市民が安全に生活できるまちづくりの取組について",
      "アーバンスポーツの普及と施設整備について",
    ],
    outline: [
      {
        title: "救急車の迅速な救急搬送について",
        points: [
          {
            text: "救急車適正利用の取組について",
            subPoints: [],
          },
          {
            text: "全ての救急車両へのＥＴＣ搭載と活用について",
            subPoints: [
              "救急搬送時における高速道路への進入・退出手続について",
              "全ての救急車両へのＥＴＣ搭載と活用について",
            ],
          },
        ],
      },
      {
        title: "市民が安全に生活できるまちづくりの取組について",
        points: [
          {
            text: "個人住宅への防犯改修促進に向けた取組について",
            subPoints: [],
          },
          {
            text: "防犯カメラ設置に対する補助金について",
            subPoints: [],
          },
        ],
      },
      {
        title: "アーバンスポーツの普及と施設整備について",
        points: [
          {
            text: "青少年へのアーバンスポーツの普及について",
            subPoints: [],
          },
          {
            text: "アーバンスポーツパークの整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=359",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1496",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-1",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 1,
    orderPerDay: true,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "地域資源を活かした賑わいづくりについて",
      "市民への市政情報発信について",
    ],
    outline: [
      {
        title: "地域資源を活かした賑わいづくりについて",
        points: [
          {
            text: "日立ロングトレイルについて",
            subPoints: [],
          },
          {
            text: "日立アルプスハイキングコースの魅力度向上について",
            subPoints: [],
          },
          {
            text: "観光情報を取得しやすい環境づくりについて",
            subPoints: [],
          },
          {
            text: "海と山を活かした新たなスポーツ大会について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民への市政情報発信について",
        points: [
          {
            text: "出前講座の実施について",
            subPoints: [],
          },
          {
            text: "インターネットを活用した出前講座について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=361",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-2",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 2,
    orderPerDay: true,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "有権者が投票しやすい環境整備について",
      "防災・減災への取組について",
      "市民・日立市・未来のために働く職員の労働環境改善及び組織力の強化について",
      "学校教育現場の状況について",
    ],
    outline: [
      {
        title: "有権者が投票しやすい環境整備について",
        points: [
          {
            text: "投票所設置箇所の見直し及び移動投票所の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災への取組について",
        points: [
          {
            text: "大規模盛り土区域等における防災・減災への取組について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "市民・日立市・未来のために働く職員の労働環境改善及び組織力の強化について",
        points: [
          {
            text: "適切な人員配置及び業務量偏りの改善について",
            subPoints: [],
          },
          {
            text: "真の市民サービス向上のための休館・休園日の見直し及び開庁時間短縮について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場の状況について",
        points: [
          {
            text: "子どもたち・保護者を取り巻く環境について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=362",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-3",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 3,
    orderPerDay: true,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害時の避難所情報発信について",
      "コロナ禍が続く中での福祉行政について",
    ],
    outline: [
      {
        title: "災害時の避難所情報発信について",
        points: [
          {
            text: "避難所の混雑状況を可視化するシステムの導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "コロナ禍が続く中での福祉行政について",
        points: [
          {
            text: "生活保護担当ケースワーカーについて",
            subPoints: ["職員体制について", "女性ケースワーカーの登用について"],
          },
          {
            text: "帯状疱疹予防のためのワクチン接種について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=363",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-4",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 4,
    orderPerDay: true,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["多様な老後生活と介護サービス"],
    outline: [
      {
        title: "多様な老後生活と介護サービス",
        points: [
          {
            text: "要介護者数の推移と介護サービスの種類",
            subPoints: [],
          },
          {
            text: "特養の待機者と点数ランキング",
            subPoints: [],
          },
          {
            text: "老後生活の選択肢",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=364",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-5",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 5,
    orderPerDay: true,
    memberName: "白石 敦",
    familyName: "白石",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市立学校再編計画の取組について",
      "安全・安心なまちづくりについて",
    ],
    outline: [
      {
        title: "日立市立学校再編計画の取組について",
        points: [
          {
            text: "指定学校の変更に伴う影響について",
            subPoints: [],
          },
          {
            text: "今後の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安全・安心なまちづくりについて",
        points: [
          {
            text: "災害時における避難について",
            subPoints: [],
          },
          {
            text: "映像通報システムの導入について",
            subPoints: [],
          },
          {
            text: "市ホームページへの消防関連動画の掲載について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=365",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-3-teirei-2-6",
    sessionKey: "hitachi-r3-3-teirei",
    sessionName: "令和3年第3回定例会",
    questionDate: "2021-09-07",
    dayIndex: 2,
    order: 6,
    orderPerDay: true,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症について",
      "脱炭素社会の推進について",
      "熱中症予防対策について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症について",
        points: [
          {
            text: "新型コロナウイルスに感染させないための注意喚起について",
            subPoints: [],
          },
          {
            text: "ワクチン接種について",
            subPoints: [],
          },
          {
            text: "自宅療養者及び家族への支援の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "脱炭素社会の推進について",
        points: [
          {
            text: "ゼロカーボンシティ宣言について",
            subPoints: [],
          },
          {
            text: "「国内５２都市における脱炭素型ライフスタイルの効果を定量化」について",
            subPoints: [],
          },
          {
            text: "水素を活用したまちづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "熱中症予防対策について",
        points: [
          {
            text: "児童生徒への熱中症対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=366",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1498",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210906_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-1",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 1,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "インクルーシブな視点での遊具設置について",
      "（仮称）会瀬スポーツ広場の整備について",
    ],
    outline: [
      {
        title: "インクルーシブな視点での遊具設置について",
        points: [
          {
            text: "インクルーシブ遊具の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "（仮称）会瀬スポーツ広場の整備について",
        points: [
          {
            text: "進捗状況と今後の整備スケジュールについて",
            subPoints: [],
          },
          {
            text: "大規模大会等誘致の考え方について",
            subPoints: [],
          },
          {
            text: "駐車場整備について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=340",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-2",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 2,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["人口減少問題に対する今後の方針と具体的な施策について"],
    outline: [
      {
        title: "人口減少問題に対する今後の方針と具体的な施策について",
        points: [
          {
            text: "これまでの実績及び基本的な考え方と今後の方針について",
            subPoints: [],
          },
          {
            text: "必要とされる具体的な施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=341",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-3",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 3,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "就労支援施設への支援拡充について",
      "日立市の歴史と文化を学ぶ環境づくりについて",
    ],
    outline: [
      {
        title: "就労支援施設への支援拡充について",
        points: [
          {
            text: "作業量の確保について",
            subPoints: [],
          },
          {
            text: "自主製品の販路拡大について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の歴史と文化を学ぶ環境づくりについて",
        points: [
          {
            text: "施設整備と展示方法について",
            subPoints: [
              "日立風流物展示施設と郷土博物館の統合について",
              "見て、触れて、体感できる展示について",
              "収蔵品の展示について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=342",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-4",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 4,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "住宅団地で住み続けられる環境整備について",
      "施設整備によるにぎわいの創出について",
    ],
    outline: [
      {
        title: "住宅団地で住み続けられる環境整備について",
        points: [
          {
            text: "空き家・空き地を活用した商業施設の設置と交流スペースの併設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "施設整備によるにぎわいの創出について",
        points: [
          {
            text: "グラウンドゴルフの普及について",
            subPoints: [
              "練習環境の整備について",
              "用具のレンタルについて",
              "大規模大会の誘致について",
            ],
          },
          {
            text: "スケートボードの利用環境整備について",
            subPoints: [
              "スケートボードパークの整備について",
              "河原子北浜スポーツ広場内ニュースポーツ広場のセクション更新について",
            ],
          },
          {
            text: "エアー遊具の設置について",
            subPoints: [],
          },
          {
            text: "小型遊具及び健康遊具の設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=343",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-5",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 5,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コロナ禍における市民生活について",
      "本市の不登校児童生徒の現状と支援について",
    ],
    outline: [
      {
        title: "コロナ禍における市民生活について",
        points: [
          {
            text: "公共施設で歌うことについて",
            subPoints: [],
          },
          {
            text: "省エネエアコン購入費用補助について",
            subPoints: [],
          },
        ],
      },
      {
        title: "本市の不登校児童生徒の現状と支援について",
        points: [
          {
            text: "不登校児童生徒の現状について",
            subPoints: [],
          },
          {
            text: "不登校児童生徒を支援するための適応指導教室「ちゃれんじくらぶ」について",
            subPoints: [
              "学校ちゃれんじデーについて",
              "定期テストの受験について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=344",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-6",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市が目指す男女共同参画社会について",
      "市内小中学校特別支援学級の専門性向上について",
    ],
    outline: [
      {
        title: "日立市が目指す男女共同参画社会について",
        points: [
          {
            text: "第４次ひたち男女共同参画計画策定について",
            subPoints: [
              "策定前の市内企業等の男女共同参画に関する意識・実態調査について",
              "コロナ禍における新たな日常への対応を盛り込んだ計画策定について",
            ],
          },
          {
            text: "女性センターでのカウンセリング相談について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内小中学校特別支援学級の専門性向上について",
        points: [
          {
            text: "特別支援学級の担任教諭の現状について",
            subPoints: [],
          },
          {
            text: "教員の特別支援学校教諭免許取得促進について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=345",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-7",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 7,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["学区コミュニティ再活性化の仕掛け"],
    outline: [
      {
        title: "学区コミュニティ再活性化の仕掛け",
        points: [
          {
            text: "コミュニティ存続の危機感と取組の方向性",
            subPoints: [],
          },
          {
            text: "役員人材不足への助っ人を期待",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=346",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-8",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 8,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症拡大等の影響と対策について",
      "東海第二原発再稼働問題について",
      "新産業廃棄物最終処分場建設問題について",
      "ＧＩＧＡスクール構想等における諸課題と対策について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症拡大等の影響と対策について",
        points: [
          {
            text: "事業所の経営状況と雇用情勢の実態及び対策",
            subPoints: [],
          },
          {
            text: "飲食店、宿泊業等の実態と対策",
            subPoints: [],
          },
          {
            text: "子どもを取り巻く環境（経済困窮、児童虐待、ヤングケアラー等）の実態と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "首長懇談会の状況と今後の対応",
            subPoints: [],
          },
          {
            text: "広域避難計画策定などの現時点における諸課題",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設問題について",
        points: [
          {
            text: "茨城県が示した諸対策の検証及び評価",
            subPoints: [],
          },
          {
            text: "日立市としての判断の基準と時期",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＧＩＧＡスクール構想等における諸課題と対策について",
        points: [
          {
            text: "ハード、ソフトの環境整備の現状と諸課題",
            subPoints: [],
          },
          {
            text: "今後の対策と方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=347",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-9",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 9,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コロナ禍における市内の雇用状況と対策について",
      "新産業廃棄物最終処分場に関する本市の対応について",
    ],
    outline: [
      {
        title: "コロナ禍における市内の雇用状況と対策について",
        points: [
          {
            text: "雇用状況改善への対応策について",
            subPoints: [
              "市内の有効求人倍率や求人の職種などの雇用状況",
              "雇用調整助成金の申請件数など施策の状況",
            ],
          },
          {
            text: "コロナ禍における雇用相談への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場に関する本市の対応について",
        points: [
          {
            text: "候補地発表から１年経過しての現在の受止め",
            subPoints: [],
          },
          {
            text: "市における「課題への対応策」の有効性の検討状況について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=348",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-2-teirei-10",
    sessionKey: "hitachi-r3-2-teirei",
    sessionName: "令和3年第2回定例会",
    questionDate: "2021-06-14",
    dayIndex: 1,
    order: 10,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["新型コロナウイルス感染症対策について", "原子力防災対策について"],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "ＰＣＲ等の検査について",
            subPoints: [],
          },
          {
            text: "新型コロナウイルスワクチン接種について",
            subPoints: [
              "新型コロナウイルスワクチン接種について",
              "未接種の方への支援について",
              "副反応について",
              "ワクチン接種に関するハラスメントについて",
            ],
          },
        ],
      },
      {
        title: "原子力防災対策について",
        points: [
          {
            text: "日本原電の再稼働の表明について",
            subPoints: [],
          },
          {
            text: "日立市の屋内退避及び避難誘導計画について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=349",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1488",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210614_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-1",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 1,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["コロナ禍における市政運営について"],
    outline: [
      {
        title: "コロナ禍における市政運営について",
        points: [
          {
            text: "事業実施の考え方について",
            subPoints: [],
          },
          {
            text: "市民にとってより良い計画の策定について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=330",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-2",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 2,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "敬老高齢者元気応援事業について",
      "新型コロナウイルスの影響を受けた事業者への支援について",
      "災害時における迅速かつ有効な対応について",
    ],
    outline: [
      {
        title: "敬老高齢者元気応援事業について",
        points: [
          {
            text: "敬老高齢者元気応援事業がもたらした効果と今後の展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新型コロナウイルスの影響を受けた事業者への支援について",
        points: [
          {
            text: "路線バス・貸切バス事業者及びタクシー事業者への支援について",
            subPoints: [],
          },
          {
            text: "ホテル等の大宴会場を有している事業者への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "災害時における迅速かつ有効な対応について",
        points: [
          {
            text: "避難所等への雨水貯留施設の整備について",
            subPoints: [],
          },
          {
            text: "避難所等への発電機の充実配備について",
            subPoints: [],
          },
          {
            text: "避難所等への職員配置体制について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=331",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-3",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 3,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者の外出支援について",
      "アフターコロナを見据えた市民の健康維持について",
    ],
    outline: [
      {
        title: "高齢者の外出支援について",
        points: [
          {
            text: "高齢者が外出しやすい交通手段について",
            subPoints: [],
          },
          {
            text: "外出促進のための交通結節点待合環境整備について",
            subPoints: [],
          },
          {
            text: "高齢者の公共交通利用を促す情報提供について",
            subPoints: [],
          },
        ],
      },
      {
        title: "アフターコロナを見据えた市民の健康維持について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=332",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-4",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 4,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "女性の医療的支援について",
      "市内で安心して出産できる体制づくりについて",
    ],
    outline: [
      {
        title: "女性の医療的支援について",
        points: [
          {
            text: "子宮頸がんから女性の命を守るために",
            subPoints: [
              "子宮頸がん検診について",
              "子宮頸がん検診の精度を上げるためのＨＰＶ検査併用について",
              "子宮頸がん予防のためのＨＰＶワクチン接種について",
            ],
          },
          {
            text: "医療用ウィッグ等の助成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内で安心して出産できる体制づくりについて",
        points: [
          {
            text: "瀬尾医院における分娩取扱いの中止について",
            subPoints: [
              "近年の瀬尾医院での分娩件数と日立総合病院の受入れ可能枠について",
              "瀬尾医院分娩中止後の日立総合病院との連携について",
              "里帰り出産受入れや宿泊を伴う産後ケアへの影響について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=333",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-5",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 5,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["自転車を使った地域振興策について", "日立市の公園整備について"],
    outline: [
      {
        title: "自転車を使った地域振興策について",
        points: [
          {
            text: "（仮称）日立市自転車利用推進計画の早期策定について",
            subPoints: [],
          },
          {
            text: "「大洗・ひたち海浜シーサイドルート」における市の取組について",
            subPoints: [],
          },
          {
            text: "久慈川サイクリングコースの再整備について",
            subPoints: [],
          },
          {
            text: "自転車損害賠償責任保険加入の啓発について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の公園整備について",
        points: [
          {
            text: "市内の公園整備について",
            subPoints: [],
          },
          {
            text: "南高野史跡公園の整備と活用について",
            subPoints: [
              "南高野史跡公園の位置づけと活用について",
              "南高野史跡公園整備の今後の方向性について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=334",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-6",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 6,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["近隣の原子力施設と日立市の避難計画"],
    outline: [
      {
        title: "近隣の原子力施設と日立市の避難計画",
        points: [
          {
            text: "近隣施設との安全協定",
            subPoints: [],
          },
          {
            text: "高レベル放射性廃液",
            subPoints: [],
          },
          {
            text: "避難計画とＪＲＲ－３の運転再開",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=335",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-7",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 7,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "東日本大震災１０年を迎えた災害対策について",
      "新産業廃棄物最終処分場建設について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "コロナによる市民生活への影響の実態把握及び諸対策における課題認識",
            subPoints: [],
          },
          {
            text: "今までの対策の総合的な検証、分析、評価を踏まえた今後の中長期的対策の方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "東日本大震災１０年を迎えた災害対策について",
        points: [
          {
            text: "原発事故等原子力災害への対策（再稼働含む）",
            subPoints: [],
          },
        ],
      },
      {
        title: "新産業廃棄物最終処分場建設について",
        points: [
          {
            text: "県への市長回答（意見）の判断根拠と表明時期等",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=336",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-8",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 8,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["新型コロナウイルス感染症対策について", "国民健康保険事業について"],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "この間の感染拡大について",
            subPoints: [],
          },
          {
            text: "社会的検査について",
            subPoints: [],
          },
          {
            text: "ワクチン接種について",
            subPoints: [],
          },
        ],
      },
      {
        title: "国民健康保険事業について",
        points: [
          {
            text: "賦課方式の統一について",
            subPoints: [],
          },
          {
            text: "子供の均等割の軽減について",
            subPoints: [],
          },
          {
            text: "コロナ対策としての保険料の減免と傷病手当金について",
            subPoints: [],
          },
          {
            text: "資格証明書について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=337",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-9",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-09",
    dayIndex: 1,
    order: 9,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "新産業廃棄物最終処分場整備に向けた課題への対応策と本市の対応について",
    ],
    outline: [
      {
        title:
          "新産業廃棄物最終処分場整備に向けた課題への対応策と本市の対応について",
        points: [
          {
            text: "茨城県から示された「課題への対応策」の検証について",
            subPoints: [],
          },
          {
            text: "県主催のフォローアップ説明会について",
            subPoints: [],
          },
          {
            text: "茨城県への回答時期と判断の過程について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=338",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1480",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210309_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-daihyo-1",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-08",
    dayIndex: null,
    order: 1,
    memberName: "蛭田 三雄",
    familyName: "蛭田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "東日本大震災１０年を迎えて",
      "新型コロナウイルス感染症対策について",
      "予算編成における財源確保について",
      "まちづくりの基本は「人」であるという認識について",
      "差し迫る２０２５年問題について",
      "デジタル庁設置について",
      "日立市の森林政策について",
      "教育政策について",
    ],
    outline: [
      {
        title: "東日本大震災１０年を迎えて",
        points: [],
      },
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "新型コロナウイルスワクチン接種について",
            subPoints: [],
          },
          {
            text: "感染症に対応する医療体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "予算編成における財源確保について",
        points: [],
      },
      {
        title: "まちづくりの基本は「人」であるという認識について",
        points: [],
      },
      {
        title: "差し迫る２０２５年問題について",
        points: [
          {
            text: "具体的な問題とは何かについて",
            subPoints: [],
          },
          {
            text: "問題解決の方法について",
            subPoints: [],
          },
          {
            text: "健康寿命の延伸について",
            subPoints: [],
          },
        ],
      },
      {
        title: "デジタル庁設置について",
        points: [],
      },
      {
        title: "日立市の森林政策について",
        points: [],
      },
      {
        title: "教育政策について",
        points: [
          {
            text: "実学（実生活に役立つ教育）について",
            subPoints: [],
          },
          {
            text: "学校運営協議会体制の充実について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=326",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1478",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210308_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-daihyo-2",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-08",
    dayIndex: null,
    order: 2,
    memberName: "吉田 修一",
    familyName: "吉田",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "令和３年度施政方針から",
      "財政政策について",
      "環境政策について",
      "教育行政について",
    ],
    outline: [
      {
        title: "令和３年度施政方針から",
        points: [
          {
            text: "今任期中の２年間を振り返って",
            subPoints: [],
          },
          {
            text: "「チャンス、チャレンジ、チェンジ」の精神について",
            subPoints: [],
          },
          {
            text: "当初予算編成の特徴点について",
            subPoints: ["事業選択の考え方について"],
          },
          {
            text: "令和３年度重点施策について",
            subPoints: [
              "コロナ禍における地方創生への取組について",
              "新型コロナウイルス感染症及び新たな感染症対策について",
            ],
          },
          {
            text: "次期総合計画策定に向けた基本的な考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "財政政策について",
        points: [
          {
            text: "財政施策の考え方について",
            subPoints: [
              "新型コロナウイルス感染症の影響による税収の見通しについて",
              "今後の新型コロナウイルス感染症に係る対策費等について",
            ],
          },
          {
            text: "交付税の見通しについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "環境政策について",
        points: [
          {
            text: "清掃センター設備の延命化と将来構想について",
            subPoints: [
              "延命化に向けた取組について",
              "新清掃センター建設に向けた取組について",
              "指定廃棄物の保管状況と今後の動向について",
            ],
          },
          {
            text: "持続可能な環境教育の取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育行政について",
        points: [
          {
            text: "教育現場（教職員）の働き方改革について",
            subPoints: [
              "教職員の勤務実態について",
              "給特法改正に関する教育委員会の考え方について",
              "教員が担う業務について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=327",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1478",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210308_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-daihyo-3",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-08",
    dayIndex: null,
    order: 3,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "施政方針並びに予算案大綱について",
      "新型コロナウイルス感染症について",
      "教育施策や生涯学習の取組について",
      "今後のコミュニティ活動の在り方について",
      "東日本大震災から１０年　未来への教訓と防災減災について",
    ],
    outline: [
      {
        title: "施政方針並びに予算案大綱について",
        points: [],
      },
      {
        title: "新型コロナウイルス感染症について",
        points: [
          {
            text: "市民の声からの取組について",
            subPoints: [],
          },
          {
            text: "ワクチンの円滑接種への対応について",
            subPoints: [],
          },
          {
            text: "医療機関・医療従事者への支援について",
            subPoints: [],
          },
          {
            text: "ワクチンに関する情報提供について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育施策や生涯学習の取組について",
        points: [
          {
            text: "日立市立小・中学校ＰＴＡ連合会の取組について",
            subPoints: [],
          },
          {
            text: "オンライン授業の推進について",
            subPoints: [],
          },
          {
            text: "少人数学級について",
            subPoints: [],
          },
          {
            text: "成人式の中止について",
            subPoints: [],
          },
          {
            text: "ラジオ体操の普及促進について",
            subPoints: [],
          },
        ],
      },
      {
        title: "今後のコミュニティ活動の在り方について",
        points: [
          {
            text: "学校再編に伴うコミュニティ組織の在り方について",
            subPoints: [],
          },
          {
            text: "市民が安心して集うことのできる交流センターについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "東日本大震災から１０年　未来への教訓と防災減災について",
        points: [
          {
            text: "風化に対する取組について",
            subPoints: [],
          },
          {
            text: "防災減災対策について",
            subPoints: [],
          },
          {
            text: "天気相談所の活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=328",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1478",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210308_0001.pdf",
  },
  {
    id: "hitachi-r3-1-teirei-daihyo-4",
    sessionKey: "hitachi-r3-1-teirei",
    sessionName: "令和3年第1回定例会",
    questionDate: "2021-03-08",
    dayIndex: null,
    order: 4,
    memberName: "永山 堯康",
    familyName: "永山",
    faction: "ひたち未来",
    isRepresentative: true,
    format: null,
    items: [
      "小川市長の市政運営について",
      "日立市のまちづくり理念像について",
      "成長産業分野への挑戦について",
      "日立の魅力再発見について",
      "防災・減災について",
      "職員の人材育成について",
    ],
    outline: [
      {
        title: "小川市長の市政運営について",
        points: [
          {
            text: "緊急事態のコロナ禍に対応するために",
            subPoints: [],
          },
          {
            text: "市政運営の基本的な姿勢について",
            subPoints: [],
          },
          {
            text: "持続可能な都市のために",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市のまちづくり理念像について",
        points: [],
      },
      {
        title: "成長産業分野への挑戦について",
        points: [],
      },
      {
        title: "日立の魅力再発見について",
        points: [
          {
            text: "水産業の振興と陸上養殖漁業について",
            subPoints: [],
          },
          {
            text: "（仮称）日立農産物・水産物展について",
            subPoints: [],
          },
          {
            text: "観光振興策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災について",
        points: [
          {
            text: "防災・減災の取組について",
            subPoints: [],
          },
          {
            text: "新型コロナウイルス感染症拡大における避難所対応について",
            subPoints: [],
          },
          {
            text: "市民への災害情報伝達について",
            subPoints: [],
          },
        ],
      },
      {
        title: "職員の人材育成について",
        points: [
          {
            text: "次期人材育成計画について",
            subPoints: [],
          },
          {
            text: "職員の採用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=329",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1478",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1003808.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/808/20210308_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-1",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 1,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["地域公共交通の維持について", "環境政策について"],
    outline: [
      {
        title: "地域公共交通の維持について",
        points: [
          {
            text: "地域公共交通事業者への支援について",
            subPoints: [
              "公共交通利用促進新規事業への支援について",
              "災害から車両を守るための支援について",
            ],
          },
          {
            text: "バスベイの整備について",
            subPoints: [],
          },
          {
            text: "ひたちナビを活用した公共交通運行システムとの連動について",
            subPoints: [],
          },
          {
            text: "公共交通の利便性向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "環境政策について",
        points: [
          {
            text: "ごみの減量化・資源化の取組について",
            subPoints: [
              "資源化できるごみの公共施設等拠点回収について",
              "資源ごみ持込みの無料化について",
            ],
          },
          {
            text: "燃えるごみ集積所のボックス化について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=314",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-2",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 2,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市内の雇用状況と雇用を守る施策について",
      "原子力災害と広域避難計画について",
    ],
    outline: [
      {
        title: "日立市内の雇用状況と雇用を守る施策について",
        points: [
          {
            text: "コロナ禍における雇用状況と雇用維持の施策について",
            subPoints: [],
          },
          {
            text: "大企業の事業再編に対する日立市の考えについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "原子力災害と広域避難計画について",
        points: [
          {
            text: "新安全協定に関する６市村の認識について",
            subPoints: [],
          },
          {
            text: "広域避難計画策定の課題と対策について",
            subPoints: [],
          },
          {
            text: "試験研究用等原子炉施設及び再処理施設に係る「屋内退避及び避難誘導計画」について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=315",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-3",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 3,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "学校再編について",
      "東海第二原発再稼働について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "感染拡大対策と新しい生活様式等の持続性",
            subPoints: [],
          },
          {
            text: "医療態勢の現状と対策",
            subPoints: [],
          },
          {
            text: "経済的困窮世帯等の現状と対策",
            subPoints: [],
          },
          {
            text: "飲食店等の現状と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校再編について",
        points: [
          {
            text: "コミュニティとの関係性と学校運営協議会の方向性",
            subPoints: [],
          },
          {
            text: "多様な学校運営形態の導入",
            subPoints: [],
          },
          {
            text: "施設整備の投資済額及び再編計画の財政フレーム",
            subPoints: [],
          },
          {
            text: "素案検証等の市長（総合教育会議議長）の考え方",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働について",
        points: [
          {
            text: "再稼働に向けた安全性の検証",
            subPoints: [],
          },
          {
            text: "実効性ある広域避難計画策定",
            subPoints: [],
          },
          {
            text: "市民の意向把握及び情報提供",
            subPoints: [],
          },
          {
            text: "市長の再稼働への判断（判断材料と時期等）",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=316",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-4",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 4,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "令和３年４月からの第８期日立市介護保険事業計画について",
      "（仮称）日立市立学校再編計画（素案）について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "発熱した場合の対応について",
            subPoints: [],
          },
          {
            text: "ＰＣＲ検査で感染拡大を食い止めることについて",
            subPoints: [],
          },
          {
            text: "医療機関や介護・福祉施設への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "令和３年４月からの第８期日立市介護保険事業計画について",
        points: [
          {
            text: "要介護者の総合事業の利用について",
            subPoints: [],
          },
          {
            text: "保険料・利用料の負担軽減等について",
            subPoints: [],
          },
          {
            text: "介護職員の処遇改善について",
            subPoints: [],
          },
        ],
      },
      {
        title: "（仮称）日立市立学校再編計画（素案）について",
        points: [
          {
            text: "意見募集について",
            subPoints: [],
          },
          {
            text: "意見・要望の計画への反映について",
            subPoints: [],
          },
          {
            text: "計画策定の時期について",
            subPoints: [],
          },
          {
            text: "学区コミュニティとの関係について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=317",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-5",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 5,
    memberName: "白石 敦",
    familyName: "白石",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "財政政策について",
      "ＧＩＧＡスクール構想における課題と対応について",
    ],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "令和２年度予算の執行状況について",
            subPoints: [],
          },
          {
            text: "令和３年度予算編成の特徴について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＧＩＧＡスクール構想における課題と対応について",
        points: [
          {
            text: "管理体制について",
            subPoints: [],
          },
          {
            text: "オンライン学習環境について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=318",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-6",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-07",
    dayIndex: 1,
    order: 6,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "子供たちへの安定した米飯給食の提供について",
      "高齢化等に対応できる市営住宅について",
      "本市の土木・建築等の技術職員不足について",
    ],
    outline: [
      {
        title: "子供たちへの安定した米飯給食の提供について",
        points: [
          {
            text: "本市の米飯給食提供の現状について",
            subPoints: [],
          },
          {
            text: "学校給食共同調理場への炊飯施設の増設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢化等に対応できる市営住宅について",
        points: [
          {
            text: "持ち家のある世帯の市営住宅への入居について",
            subPoints: [],
          },
          {
            text: "市営住宅集会所について",
            subPoints: [
              "市営住宅集会所の管理運営体制について",
              "市営住宅に住む方々の集会所の葬儀使用について",
            ],
          },
        ],
      },
      {
        title: "本市の土木・建築等の技術職員不足について",
        points: [
          {
            text: "本市の技術職員採用の現状について",
            subPoints: [],
          },
          {
            text: "本市で必要とする技術職員について",
            subPoints: [],
          },
          {
            text: "技術職員不足への今後の対応策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=319",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1468",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-7",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-08",
    dayIndex: 2,
    order: 7,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市地球温暖化防止対策実行計画について",
      "少子化対策について",
      "人口減少対策について",
    ],
    outline: [
      {
        title: "日立市地球温暖化防止対策実行計画について",
        points: [
          {
            text: "温室効果ガスの排出量削減の取組状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "少子化対策について",
        points: [
          {
            text: "これまでの施策の効果と今後の取組について",
            subPoints: [],
          },
          {
            text: "ライフデザインについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "人口減少対策について",
        points: [
          {
            text: "第２期総合戦略における人口減少対策への取組について",
            subPoints: [],
          },
          {
            text: "市内大学に通学する学生に卒業後も住み続けてもらう取組について",
            subPoints: [],
          },
          {
            text: "移住しやすい環境づくりへの取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=320",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1470",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-8",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-08",
    dayIndex: 2,
    order: 8,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "コロナ禍における教育課題について",
      "災害時の障がい者・子育て世代への支援策について",
      "感染防止のためのマスク着用について",
    ],
    outline: [
      {
        title: "コロナ禍における教育課題について",
        points: [
          {
            text: "学校行事の在り方について",
            subPoints: [],
          },
          {
            text: "子供たちのための学習室の更なる拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "災害時の障がい者・子育て世代への支援策について",
        points: [
          {
            text: "災害時の停電発生時にも障がい者を守るための福祉避難所について",
            subPoints: [],
          },
          {
            text: "在宅障がい者のための非常用電源設備購入費補助事業について",
            subPoints: [],
          },
          {
            text: "母子健康手帳の電子化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "感染防止のためのマスク着用について",
        points: [
          {
            text: "マスク等が着けられない方への意思表示カードについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=321",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1470",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-9",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-08",
    dayIndex: 2,
    order: 9,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "障害種別に関わらない福祉サービスの拡充について",
      "キッチンカーを活用したにぎわい創出の取組について",
      "コロナ禍におけるシティプロモーションの在り方について",
      "常陸多賀駅周辺地区整備計画について",
    ],
    outline: [
      {
        title: "障害種別に関わらない福祉サービスの拡充について",
        points: [
          {
            text: "医療福祉費支給制度の対象拡充について",
            subPoints: [],
          },
          {
            text: "精神障害者に対するタクシー助成の拡大について",
            subPoints: [],
          },
        ],
      },
      {
        title: "キッチンカーを活用したにぎわい創出の取組について",
        points: [
          {
            text: "既存キッチンカー事業者に対する支援について",
            subPoints: [],
          },
          {
            text: "新規参入者に対する支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "コロナ禍におけるシティプロモーションの在り方について",
        points: [],
      },
      {
        title: "常陸多賀駅周辺地区整備計画について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=322",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1470",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-10",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-08",
    dayIndex: 2,
    order: 10,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["防犯灯料金の負担とコミュニティの危機"],
    outline: [
      {
        title: "防犯灯料金の負担とコミュニティの危機",
        points: [
          {
            text: "情報化世代とアナログ町内会",
            subPoints: [],
          },
          {
            text: "公費負担による影響",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=323",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1470",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-4-teirei-11",
    sessionKey: "hitachi-r2-4-teirei",
    sessionName: "令和2年第4回定例会",
    questionDate: "2020-12-08",
    dayIndex: 2,
    order: 11,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "河原子中学校の学校環境について",
      "鮎川・城南道路の整備計画について",
      "テレワーク移住促進助成制度について",
      "かみね動物園の新たな可能性について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "検査及び医療体制の現状と今後について",
            subPoints: [],
          },
          {
            text: "感染症に対応する医療機関の現状と今後について",
            subPoints: [],
          },
        ],
      },
      {
        title: "河原子中学校の学校環境について",
        points: [],
      },
      {
        title: "鮎川・城南道路の整備計画について",
        points: [],
      },
      {
        title: "テレワーク移住促進助成制度について",
        points: [
          {
            text: "現時点での取組状況について",
            subPoints: [],
          },
          {
            text: "今後の事業展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "かみね動物園の新たな可能性について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=324",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1470",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20201201_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-1",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 1,
    memberName: "杉本 和子",
    familyName: "杉本",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["狭あい道路の整備について"],
    outline: [
      {
        title: "狭あい道路の整備について",
        points: [
          {
            text: "日立市総合計画に基づく狭あい道路の整備について",
            subPoints: [
              "実績及び整備見込みについて",
              "日立市都市計画マスタープランとの整合について",
            ],
          },
          {
            text: "建築後退を活用した狭あい道路の整備について",
            subPoints: [
              "建築後退用地に関する用地寄附と非課税措置の案内について",
              "農地等の無償提供を求める場合の対応策について",
            ],
          },
          {
            text: "狭あい道路解消の取組姿勢について",
            subPoints: [
              "狭あい道路整備の優先順位について",
              "通行不能となっている市道の整備について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=281",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-2",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 2,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新産業廃棄物最終処分場の整備について",
      "学校再編等について",
      "感染症対策について",
    ],
    outline: [
      {
        title: "新産業廃棄物最終処分場の整備について",
        points: [
          {
            text: "現時点における日立市としての見解と受け入れる場合の県に求める条件等について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校再編等について",
        points: [
          {
            text: "感染症対策等から考える今後の学校の在り方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "感染症対策について",
        points: [
          {
            text: "日立市の取組と今後の対応について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=282",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-3",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 3,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["道の駅日立おさかなセンターの魅力づくりについて"],
    outline: [
      {
        title: "道の駅日立おさかなセンターの魅力づくりについて",
        points: [
          {
            text: "再整備の検討状況について",
            subPoints: [],
          },
          {
            text: "海をテーマとした施設整備について",
            subPoints: [],
          },
          {
            text: "更なるにぎわいの創出について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=283",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-4",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 4,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "公設児童クラブの待機児童解消について",
      "マイナポイント事業を活用した地域での消費誘導策について",
    ],
    outline: [
      {
        title: "公設児童クラブの待機児童解消について",
        points: [
          {
            text: "クラブ室の確保について",
            subPoints: [
              "学校施設内におけるクラブ室の整備について",
              "学校近隣の公共施設活用について",
            ],
          },
          {
            text: "クラブ支援員・補助員の確保について",
            subPoints: [
              "地域人材の活用について",
              "処遇改善による人材確保について",
            ],
          },
        ],
      },
      {
        title: "マイナポイント事業を活用した地域での消費誘導策について",
        points: [
          {
            text: "マイナンバーカードの取得について",
            subPoints: [],
          },
          {
            text: "マイナンバーカードを活用した消費誘導策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=284",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-5",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 5,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["災害時の安心・安全の強化について", "公共施設内の環境改善について"],
    outline: [
      {
        title: "災害時の安心・安全の強化について",
        points: [
          {
            text: "災害が想定される福祉施設について",
            subPoints: [
              "本市のハザードマップから見える福祉施設の現状について",
              "福祉施設の「避難確保計画」策定について",
              "福祉施設での地域との連携による避難訓練について",
            ],
          },
        ],
      },
      {
        title: "公共施設内の環境改善について",
        points: [
          {
            text: "全熱交換換気システムの導入による公共施設内環境の改善について",
            subPoints: [],
          },
          {
            text: "公共施設の運用管理に係る統一的な方針を定める組織体制について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=285",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-6",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 6,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["子育て支援の更なる充実について", "職員の人材育成について"],
    outline: [
      {
        title: "子育て支援の更なる充実について",
        points: [
          {
            text: "保育の必要性の認定に「多胎児の育児」を追加することについて",
            subPoints: [],
          },
          {
            text: "ひとり親世帯の子どもの貧困を防ぐための養育費確保について",
            subPoints: [
              "養育費保証契約に関する助成について",
              "養育費の取決めに関する支援について",
            ],
          },
        ],
      },
      {
        title: "職員の人材育成について",
        points: [
          {
            text: "介助支援を求める市民をサポートするための介助研修について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=286",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-7",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 7,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["高齢者のための公共交通の在り方"],
    outline: [
      {
        title: "高齢者のための公共交通の在り方",
        points: [
          {
            text: "営業路線バスの高齢者対応",
            subPoints: [],
          },
          {
            text: "さらなる高齢者利用の工夫",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=287",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-8",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 8,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["新型コロナウイルス感染症対策から"],
    outline: [
      {
        title: "新型コロナウイルス感染症対策から",
        points: [
          {
            text: "総合的な担当セクションの明確化等",
            subPoints: [],
          },
          {
            text: "日立保健所との連携強化策",
            subPoints: [],
          },
          {
            text: "おうちでひたちごはん事業の実績と評価及び課題",
            subPoints: [],
          },
          {
            text: "ひたちのまちでお買い物事業制度設計過程の諸課題と対応策及び期待される効果",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=288",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-9",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 9,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "コロナ禍における市の施策について",
      "東海第二発電所の使用前検査について",
    ],
    outline: [
      {
        title: "コロナ禍における市の施策について",
        points: [
          {
            text: "インフルエンザ予防接種の助成を拡大することについて",
            subPoints: [],
          },
          {
            text: "高齢者肺炎球菌予防接種の助成を拡大することについて",
            subPoints: [],
          },
          {
            text: "少人数教育の拡充について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の使用前検査について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=289",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-3-teirei-10",
    sessionKey: "hitachi-r2-3-teirei",
    sessionName: "令和2年第3回定例会",
    questionDate: "2020-09-07",
    dayIndex: 1,
    order: 10,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: ["新産業廃棄物最終処分場候補地決定に対する本市の対応について"],
    outline: [
      {
        title: "新産業廃棄物最終処分場候補地決定に対する本市の対応について",
        points: [
          {
            text: "県の建設要請に対する本市の回答時期について",
            subPoints: [],
          },
          {
            text: "住民説明会で出された意見に対する考え方について",
            subPoints: [],
          },
          {
            text: "清掃センターの運用目標について",
            subPoints: [],
          },
          {
            text: "候補地周辺の交通量の実態について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=290",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1460",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200907_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-1",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 1,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["感染症対策への対応について"],
    outline: [
      {
        title: "感染症対策への対応について",
        points: [
          {
            text: "感染症対策への対応について",
            subPoints: [
              "日立市における新型コロナウイルス感染症への対応について",
              "今後の感染症対策について",
            ],
          },
          {
            text: "対応が困難と思われる市民への対応について",
            subPoints: [],
          },
          {
            text: "市内事業者を守るための取組について",
            subPoints: ["緊急経済対策について", "市内消費促進対策について"],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=248",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-2",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 2,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市内におけるＰＣＲ検査体制の整備について",
      "行政アプリの利用者拡大について",
    ],
    outline: [
      {
        title: "市内におけるＰＣＲ検査体制の整備について",
        points: [],
      },
      {
        title: "行政アプリの利用者拡大について",
        points: [
          {
            text: "アプリの今後の展開について",
            subPoints: [],
          },
          {
            text: "利用者拡大について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=249",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-3",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 3,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "まちの魅力と賑わい創出について",
      "本庁舎の交流機能と情報発信の向上について",
    ],
    outline: [
      {
        title: "まちの魅力と賑わい創出について",
        points: [
          {
            text: "眺望をいかした賑わいスポットの整備について",
            subPoints: [],
          },
          {
            text: "魅力ある河原子北浜エリアの整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "本庁舎の交流機能と情報発信の向上について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=250",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-4",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 4,
    memberName: "吉田 修一",
    familyName: "吉田",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["さくらのまち日立について"],
    outline: [
      {
        title: "さくらのまち日立について",
        points: [
          {
            text: "重点管理拠点以外のさくら更新の考え方及び民間所有のさくらへの関わり方について",
            subPoints: [],
          },
          {
            text: "回遊性を生み出すためのさくらの拠点づくりについて",
            subPoints: [],
          },
          {
            text: "市民や子供が学ぶ機会の創出について",
            subPoints: [],
          },
          {
            text: "他自治体（多品種）との計画的な苗木交換事業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=251",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-5",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 5,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "公共関与による新産業廃棄物最終処分場整備候補地の決定に対する本市の対応について",
      "災害時の避難所における感染症対策について",
      "地域包括支援センターが行政と連携して行うひとり暮らし高齢者の見守りについて",
    ],
    outline: [
      {
        title:
          "公共関与による新産業廃棄物最終処分場整備候補地の決定に対する本市の対応について",
        points: [],
      },
      {
        title: "災害時の避難所における感染症対策について",
        points: [
          {
            text: "本市避難所の「３密」対策について",
            subPoints: [],
          },
          {
            text: "避難所運営マニュアルの中の感染症対策について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "地域包括支援センターが行政と連携して行うひとり暮らし高齢者の見守りについて",
        points: [
          {
            text: "新型コロナウイルス感染症拡大の影響による高齢者からの地域包括支援センターへの相談について",
            subPoints: [],
          },
          {
            text: "地域包括支援センターが行政と連携して行うひとり暮らし高齢者の見守り事業について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=252",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-6",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 6,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症を心配する妊産婦への支援策について",
      "学校教育の保護者の負担軽減について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症を心配する妊産婦への支援策について",
        points: [
          {
            text: "妊婦への支援の現状とＰＣＲ検査について",
            subPoints: [],
          },
          {
            text: "妊産婦への特別定額給付金の拡充策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育の保護者の負担軽減について",
        points: [
          {
            text: "教材費の負担軽減について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=253",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-7",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 7,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "新型コロナウイルス感染症対策について",
      "子供を取り巻く環境について",
      "災害発生時の対応等について",
      "新型コロナウイルス感染症対策の支援について",
      "全庁的な勤務の在り方について",
    ],
    outline: [
      {
        title: "新型コロナウイルス感染症対策について",
        points: [
          {
            text: "今までの対応、対策の総合的評価と課題",
            subPoints: [],
          },
          {
            text: "「新しい生活様式」への対応及び広報等の戦略",
            subPoints: [],
          },
          {
            text: "日立モデル構築のための懇話会等の設置",
            subPoints: [],
          },
          {
            text: "医療体制の現状と課題及び公的支援等",
            subPoints: [],
          },
        ],
      },
      {
        title: "子供を取り巻く環境について",
        points: [
          {
            text: "「新しい生活様式」に対応する学校教育の環境整備等",
            subPoints: [],
          },
          {
            text: "授業時間数確保対策と心身の負担軽減策",
            subPoints: [],
          },
        ],
      },
      {
        title: "災害発生時の対応等について",
        points: [
          {
            text: "自然災害、原子力災害時の避難と避難所運営等",
            subPoints: [],
          },
        ],
      },
      {
        title: "新型コロナウイルス感染症対策の支援について",
        points: [
          {
            text: "給付金等の申請の現状と課題及びサポート",
            subPoints: [],
          },
          {
            text: "中小企業、飲食店、宿泊施設等への影響と支援策",
            subPoints: [],
          },
        ],
      },
      {
        title: "全庁的な勤務の在り方について",
        points: [
          {
            text: "分散業務等の評価と課題及び今後の勤務形態",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=254",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-8",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 8,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["新型コロナウイルス感染症の影響と対策について"],
    outline: [
      {
        title: "新型コロナウイルス感染症の影響と対策について",
        points: [
          {
            text: "緊急中小企業雇用維持支援事業について",
            subPoints: [
              "雇用調整助成金の相談件数と支給件数について",
              "支援事業の今後の取組について",
            ],
          },
          {
            text: "コロナ危機における子供や保護者を守る取組について",
            subPoints: [
              "児童虐待等の相談件数について",
              "子供や保護者を守るための今後の取組について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=255",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-2-teirei-9",
    sessionKey: "hitachi-r2-2-teirei",
    sessionName: "令和2年第2回定例会",
    questionDate: "2020-06-08",
    dayIndex: 1,
    order: 9,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: ["東海第二発電所の再稼働問題について"],
    outline: [
      {
        title: "東海第二発電所の再稼働問題について",
        points: [
          {
            text: "使用前検査について",
            subPoints: [
              "使用前検査の申請が出されたことについて",
              "使用前検査の中止を求めることについて",
            ],
          },
          {
            text: "広域避難計画について",
            subPoints: ["進捗状況について", "実効性ある避難計画について"],
          },
          {
            text: "東海第二発電所の再稼働の賛否を問う県民投票について",
            subPoints: [
              "県民投票条例制定のための直接請求がされたことについて",
              "県民投票が実施された場合の賛否結果への評価について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=256",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1452",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200608_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-1",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 1,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "在住外国人との共生に向けた取組について",
      "働く子育て世代への応援策について",
      "所有者不明土地について",
      "「鵜来来の湯十王」の集客増に向けた更なる取組について",
    ],
    outline: [
      {
        title: "在住外国人との共生に向けた取組について",
        points: [
          {
            text: "日本語教室の充実と人材の育成について",
            subPoints: [
              "本市における日本語教室の現状について",
              "日本語教室に必要な人材の育成について",
            ],
          },
          {
            text: "日本語教室の更なる活用に当たっての企業との協力について",
            subPoints: [],
          },
          {
            text: "外国人の子どもたちを受け入れている市内学校の現状と今後の支援体制について",
            subPoints: [
              "外国人の児童を受け入れている学校の現状について",
              "受け入れている学校への今後の支援体制について",
            ],
          },
          {
            text: "外国人への緊急時支援体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "働く子育て世代への応援策について",
        points: [
          {
            text: "公立保育園での使用済紙オムツの持ち帰りについて",
            subPoints: [
              "公立保育園での使用済紙オムツの保管状況について",
              "使用済紙オムツを行政が処分することへの今後の方向性について",
            ],
          },
        ],
      },
      {
        title: "所有者不明土地について",
        points: [
          {
            text: "本市における所有者不明土地にかかる固定資産税上の現状について",
            subPoints: [],
          },
        ],
      },
      {
        title: "「鵜来来の湯十王」の集客増に向けた更なる取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=239",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-2",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 2,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "空き家・空き地の利活用について",
      "常陸多賀駅周辺地区整備について",
      "ラグビー競技を実施できるスポーツ施設の整備について",
    ],
    outline: [
      {
        title: "空き家・空き地の利活用について",
        points: [
          {
            text: "空き家を減らす具体的な取組について",
            subPoints: [
              "空き家所有者への啓発促進について",
              "空き家情報の周知・広報の促進について",
            ],
          },
          {
            text: "小中学校跡地の利活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸多賀駅周辺地区整備について",
        points: [
          {
            text: "コミュニティや商店会との意見交換会の結果概要について",
            subPoints: [],
          },
          {
            text: "持続可能な街づくり体制の考え方について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ラグビー競技を実施できるスポーツ施設の整備について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=240",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-3",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 3,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ごみ等排出困難世帯回収支援への取組",
      "市報配布の在り方の検討と見直し",
    ],
    outline: [
      {
        title: "ごみ等排出困難世帯回収支援への取組",
        points: [
          {
            text: "検討会の報告書",
            subPoints: [],
          },
          {
            text: "先行自治体の実態",
            subPoints: [],
          },
          {
            text: "実施までのステップ",
            subPoints: [],
          },
        ],
      },
      {
        title: "市報配布の在り方の検討と見直し",
        points: [
          {
            text: "市報配布率の現状",
            subPoints: [],
          },
          {
            text: "有償配達員の市報配布例",
            subPoints: [],
          },
          {
            text: "配布方法の見直し",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=241",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-4",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 4,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "かみね公園の魅力度向上策について",
      "公共交通について",
      "ふるさと教育の取組について",
    ],
    outline: [
      {
        title: "かみね公園の魅力度向上策について",
        points: [
          {
            text: "魅力ある施設整備について",
            subPoints: [
              "レジャーランドのリニューアルについて",
              "レストラン整備について",
            ],
          },
          {
            text: "回遊性のある公園について",
            subPoints: [],
          },
          {
            text: "広報戦略について",
            subPoints: ["案内看板について", "広告による公園への誘導について"],
          },
        ],
      },
      {
        title: "公共交通について",
        points: [
          {
            text: "デマンド型乗合タクシーの拡充について",
            subPoints: [],
          },
          {
            text: "公共交通の利便性向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ふるさと教育の取組について",
        points: [
          {
            text: "郷土資料室の更なる活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=242",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-5",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 5,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市営住宅について",
      "子育て支援等への取組について",
      "消防職員の勤務状況について",
      "学校運営協議会について",
      "地域担当職員制度の導入について",
      "いのちを支える日立市自殺対策計画について",
    ],
    outline: [
      {
        title: "市営住宅について",
        points: [
          {
            text: "市営住宅の入居及び管理体制における課題と課題解決に向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援等への取組について",
        points: [
          {
            text: "児童クラブが抱える課題と課題解決に向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "消防職員の勤務状況について",
        points: [
          {
            text: "職場の執務環境における人員の確保等について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校運営協議会について",
        points: [
          {
            text: "市内先行導入及び試行導入から見えてきた課題と課題解決に向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域担当職員制度の導入について",
        points: [
          {
            text: "地域の実情・課題・問題を把握しより良い環境をつくるための地域（小学校学区単位）を担当する職員制度の導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "いのちを支える日立市自殺対策計画について",
        points: [
          {
            text: "具体的な施策の展開といのちを支える取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=243",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-6",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-10",
    dayIndex: 1,
    order: 6,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者の生活機能維持・向上のための早期対策について",
      "ＧＩＧＡスクール構想の実現による子どもの教育について",
      "死亡に関するワンストップ化について",
    ],
    outline: [
      {
        title: "高齢者の生活機能維持・向上のための早期対策について",
        points: [
          {
            text: "フレイル予防の取組について",
            subPoints: ["管理栄養士による訪問型栄養指導について"],
          },
          {
            text: "地域資源である市内大学との連携による新たな取組について",
            subPoints: [
              "認定栄養ケアステーションの整備について",
              "潜在栄養士の発掘とスキルアップ研修について",
            ],
          },
          {
            text: "男性のシルバーリハビリ体操教室について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＧＩＧＡスクール構想の実現による子どもの教育について",
        points: [
          {
            text: "本市の学校教育ＩＣТ化の現状について",
            subPoints: [],
          },
          {
            text: "学校教育におけるＩＣТ環境の整備について",
            subPoints: [],
          },
          {
            text: "ＩＣТを効果的に活用するための教師の指導力向上について",
            subPoints: [],
          },
        ],
      },
      {
        title: "死亡に関するワンストップ化について",
        points: [
          {
            text: "おくやみコーナーの設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=244",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1440",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-7",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-11",
    dayIndex: 2,
    order: 7,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "予約型乗合タクシーの試験運行について",
      "新型コロナウイルスによる市内業者の状況について",
      "東海第二原発再稼働問題",
    ],
    outline: [
      {
        title: "予約型乗合タクシーの試験運行について",
        points: [
          {
            text: "試験運行での利用状況や利用者の傾向について",
            subPoints: [],
          },
          {
            text: "本格導入に際しての必要経費について",
            subPoints: [],
          },
          {
            text: "今後の方向性について",
            subPoints: [
              "使いやすい運行形態への変更や今後の継続について",
              "他の地域への展開について",
            ],
          },
        ],
      },
      {
        title: "新型コロナウイルスによる市内業者の状況について",
        points: [
          {
            text: "製造業、飲食業など市内業者の状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題",
        points: [
          {
            text: "６市村首長懇談会における日本原電からの質問について",
            subPoints: [],
          },
          {
            text: "議題に対する首長からの質問や要望について",
            subPoints: [],
          },
          {
            text: "資源エネルギー庁が懇談会に同席した理由について",
            subPoints: [],
          },
          {
            text: "住民説明会の開催要請について",
            subPoints: [],
          },
          {
            text: "広域避難計画の現状と課題について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=245",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1442",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-8",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-11",
    dayIndex: 2,
    order: 8,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "国民健康保険事業について",
      "障害者施策について",
      "公立小中学校で使用する教科書について",
    ],
    outline: [
      {
        title: "国民健康保険事業について",
        points: [
          {
            text: "国民健康保険事業費納付金の現状と課題について",
            subPoints: [],
          },
          {
            text: "保険料の引下げについて",
            subPoints: [],
          },
          {
            text: "子どもの均等割の負担軽減について",
            subPoints: [],
          },
        ],
      },
      {
        title: "障害者施策について",
        points: [
          {
            text: "障害者差別解消法に係る市の取組について",
            subPoints: [],
          },
          {
            text: "介護保険優先原則について",
            subPoints: [],
          },
          {
            text: "障害者が地域で安心して暮らす取組について",
            subPoints: [
              "グループホームについて",
              "ホームヘルプサービスについて",
            ],
          },
          {
            text: "障害者の参政権を保障するための課題について",
            subPoints: [],
          },
        ],
      },
      {
        title: "公立小中学校で使用する教科書について",
        points: [
          {
            text: "教科書採択について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=246",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1442",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-9",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-11",
    dayIndex: 2,
    order: 9,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "日立市のＩＣТの考え方について",
      "障がい者に優しい取組について",
      "会瀬青少年の家の利用促進について",
    ],
    outline: [
      {
        title: "日立市のＩＣТの考え方について",
        points: [
          {
            text: "日立市の行政データの取扱いについて",
            subPoints: [],
          },
          {
            text: "庁内のＩＣТ化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "障がい者に優しい取組について",
        points: [
          {
            text: "障害者手帳更新費用の助成について",
            subPoints: [],
          },
          {
            text: "庁舎内における視覚障害者への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "会瀬青少年の家の利用促進について",
        points: [
          {
            text: "施設設備の更新による利用拡大について",
            subPoints: [],
          },
          {
            text: "日立バイパスから会瀬漁港への進入路を利用した利便性の改善について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=247",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1442",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200303_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-daihyo-1",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-09",
    dayIndex: null,
    order: 1,
    memberName: "蛭田 三雄",
    familyName: "蛭田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "令和２年度施政方針並びに予算案大綱より",
      "新型コロナウイルス対策について",
      "少子化対策の起爆剤について",
      "林業振興策について",
      "これからの学校教育について",
      "人口減少下における下水道事業の在り方について",
    ],
    outline: [
      {
        title: "令和２年度施政方針並びに予算案大綱より",
        points: [
          {
            text: "予算編成に当たっての考え方",
            subPoints: [],
          },
          {
            text: "人材育成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "新型コロナウイルス対策について",
        points: [
          {
            text: "医療体制について",
            subPoints: [],
          },
          {
            text: "検査体制について",
            subPoints: [],
          },
          {
            text: "広報体制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "少子化対策の起爆剤について",
        points: [],
      },
      {
        title: "林業振興策について",
        points: [
          {
            text: "成長産業化に向けた林業振興施策と財源確保",
            subPoints: [],
          },
        ],
      },
      {
        title: "これからの学校教育について",
        points: [
          {
            text: "新教育長の抱負",
            subPoints: [],
          },
          {
            text: "学校授業における道徳教育について",
            subPoints: [],
          },
          {
            text: "学校と地域でつくる学校運営協議会の今後について",
            subPoints: [],
          },
          {
            text: "水泳授業体制の見直しについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "人口減少下における下水道事業の在り方について",
        points: [
          {
            text: "日立・高萩広域公共下水道事業の日立市への業務委託について",
            subPoints: [],
          },
          {
            text: "池の川処理場の今後の在り方と汚水処理について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=235",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1438",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200306_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-daihyo-2",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-09",
    dayIndex: null,
    order: 2,
    memberName: "白石 敦",
    familyName: "白石",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "市長の施政方針について",
      "教育施策について",
      "まちづくり施策について",
      "上下水道施策について",
    ],
    outline: [
      {
        title: "市長の施政方針について",
        points: [
          {
            text: "財政政策について",
            subPoints: [],
          },
          {
            text: "さくらのまちづくりの推進について",
            subPoints: [],
          },
          {
            text: "持続可能なコミュニティ活動の在り方について",
            subPoints: [],
          },
          {
            text: "行政経営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育施策について",
        points: [
          {
            text: "教育長方針について",
            subPoints: [],
          },
          {
            text: "「教育は日立市で」を進めるために",
            subPoints: [],
          },
        ],
      },
      {
        title: "まちづくり施策について",
        points: [
          {
            text: "常陸多賀駅周辺地区の再開発について",
            subPoints: [],
          },
          {
            text: "ひたちＢＲТ循環ルート構想について",
            subPoints: [],
          },
        ],
      },
      {
        title: "上下水道施策について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=236",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1438",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200306_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-daihyo-3",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-09",
    dayIndex: null,
    order: 3,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "施政方針並びに予算案大綱について",
      "人口減少が市民生活に与える影響について",
      "ひたちらしさの活用と持続可能なまちづくりについて",
      "ジャイアントパンダの誘致について",
      "教育長の抱負について",
      "若者の雇用及び外国人の就業について",
      "日立市の公共交通の現状及び課題について",
      "東日本大震災から９年を迎えて",
    ],
    outline: [
      {
        title: "施政方針並びに予算案大綱について",
        points: [],
      },
      {
        title: "人口減少が市民生活に与える影響について",
        points: [],
      },
      {
        title: "ひたちらしさの活用と持続可能なまちづくりについて",
        points: [
          {
            text: "ひたちらしさを活かした戦略的プロモーションの取組状況について",
            subPoints: [],
          },
          {
            text: "ＳＤＧｓの本市の取組状況について",
            subPoints: [],
          },
          {
            text: "第２期日立市まち・ひと・しごと創生総合戦略の関係人口の具体的な取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ジャイアントパンダの誘致について",
        points: [],
      },
      {
        title: "教育長の抱負について",
        points: [],
      },
      {
        title: "若者の雇用及び外国人の就業について",
        points: [],
      },
      {
        title: "日立市の公共交通の現状及び課題について",
        points: [],
      },
      {
        title: "東日本大震災から９年を迎えて",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=237",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1438",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200306_0001.pdf",
  },
  {
    id: "hitachi-r2-1-teirei-daihyo-4",
    sessionKey: "hitachi-r2-1-teirei",
    sessionName: "令和2年第1回定例会",
    questionDate: "2020-03-09",
    dayIndex: null,
    order: 4,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: "ひたち未来",
    isRepresentative: true,
    format: null,
    items: [
      "財政状況及び市政推進について",
      "産業構造の変化と雇用について",
      "教育政策について",
      "ＣＯＶＩＤ－１９（新型コロナウイルス）対策について",
      "東海第二原発再稼働問題について",
      "コミュニティ政策について",
      "子育て支援について",
      "日立市公営企業の経営について",
      "救急救命について",
    ],
    outline: [
      {
        title: "財政状況及び市政推進について",
        points: [
          {
            text: "市長の財政状況の認識",
            subPoints: [],
          },
          {
            text: "市政推進における「選択と集中」",
            subPoints: [],
          },
        ],
      },
      {
        title: "産業構造の変化と雇用について",
        points: [
          {
            text: "日立市の産業構造変化の認識と対応",
            subPoints: [],
          },
          {
            text: "雇用の現状（影響）と対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育政策について",
        points: [
          {
            text: "市長の教育政策の基本方針",
            subPoints: [],
          },
          {
            text: "市長の小中学校統廃合への考え方",
            subPoints: [],
          },
          {
            text: "教育長の捉えている教育行政の諸課題と推進方向",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＣＯＶＩＤ－１９（新型コロナウイルス）対策について",
        points: [
          {
            text: "基本的な対応、対策",
            subPoints: [],
          },
          {
            text: "小中学校休校等の対応",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "首長懇談会や安全対策懇談会等の経過と市長の基本的な考え方",
            subPoints: [],
          },
        ],
      },
      {
        title: "コミュニティ政策について",
        points: [
          {
            text: "コミュニティ（日立モデル）の現状認識と新たな協働システムの構築",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援について",
        points: [
          {
            text: "重要課題（医療体制整備、身近な遊び場確保、経済的負担軽減）への対応",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市公営企業の経営について",
        points: [
          {
            text: "上下水道事業の評価と課題及び経営展望",
            subPoints: [],
          },
        ],
      },
      {
        title: "救急救命について",
        points: [
          {
            text: "日立市における救急救命の現状と課題及び今後の方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=238",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1438",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003813.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/813/20200306_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-1",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 1,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "いきいき茨城ゆめ国体２０１９について",
      "台風・大雨等への対応について",
      "減災への取組及び災害時の迅速・効率的対応について",
      "市職員及び教職員の労働環境について",
      "学校教育現場の状況について",
    ],
    outline: [
      {
        title: "いきいき茨城ゆめ国体２０１９について",
        points: [
          {
            text: "いきいき茨城ゆめ国体２０１９がもたらした効果と今後の活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "台風・大雨等への対応について",
        points: [
          {
            text: "市内被害状況から考える今後の対策について",
            subPoints: [],
          },
          {
            text: "避難所開設により認識された課題と今後の対応について",
            subPoints: [],
          },
          {
            text: "臨時休校としたことについての課題と今後の対応について",
            subPoints: [],
          },
          {
            text: "他の自治体の被害状況やその後の支障事案等から考えるべき日立市の今後の対策・対応について",
            subPoints: [],
          },
        ],
      },
      {
        title: "減災への取組及び災害時の迅速・効率的対応について",
        points: [
          {
            text: "土砂災害危険区域における被害防止への取組について",
            subPoints: [],
          },
          {
            text: "避難路ともなる道路整備及び事故・災害時支障を来さない道路の整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市職員及び教職員の労働環境について",
        points: [
          {
            text: "長期病休者及び年度途中退職者の現状と対応及び労働環境改善への取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場の状況について",
        points: [
          {
            text: "不登校児童・生徒の原因詳細把握と登校へ向けた取組及び再発防止への取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=221",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-2",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 2,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市民の暮らしを守る施策について",
      "高齢者が安心して暮らせる施策について",
      "東海第二発電所の再稼働問題について",
    ],
    outline: [
      {
        title: "市民の暮らしを守る施策について",
        points: [
          {
            text: "子どもの医療費無料化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者が安心して暮らせる施策について",
        points: [
          {
            text: "介護保険料の負担軽減について",
            subPoints: [],
          },
          {
            text: "特別養護老人ホームについて",
            subPoints: [],
          },
          {
            text: "高齢者の生活支援について",
            subPoints: [],
          },
          {
            text: "医療と介護の連携について",
            subPoints: [],
          },
          {
            text: "認知症対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の再稼働問題について",
        points: [
          {
            text: "広域避難訓練について",
            subPoints: [],
          },
          {
            text: "東海第二発電所の再稼働問題について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=222",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-3",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 3,
    memberName: "藤森 結花",
    familyName: "藤森",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ＳＤＧｓ（持続可能な開発目標）について",
      "ライフデザインについて",
      "イベント等への市の関わり方について",
    ],
    outline: [
      {
        title: "ＳＤＧｓ（持続可能な開発目標）について",
        points: [
          {
            text: "施策への反映について",
            subPoints: [],
          },
          {
            text: "実施指針に基づく具体的な動きについて",
            subPoints: [],
          },
          {
            text: "統合的向上の実現について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ライフデザインについて",
        points: [
          {
            text: "少子化対策の現状と課題について",
            subPoints: [],
          },
          {
            text: "未来を拓く人づくりに向けた取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "イベント等への市の関わり方について",
        points: [
          {
            text: "市が公費を投入している現状について",
            subPoints: [],
          },
          {
            text: "公費を投入する目的と求める効果について",
            subPoints: [],
          },
          {
            text: "今後の関わり方について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=223",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-4",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 4,
    memberName: "白石 敦",
    familyName: "白石",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "財政政策について",
      "スポーツによる賑わい創出について",
      "マイナンバーカードの活用について",
    ],
    outline: [
      {
        title: "財政政策について",
        points: [
          {
            text: "令和元年度予算の執行状況について",
            subPoints: [],
          },
          {
            text: "令和２年度予算編成の特徴について",
            subPoints: [],
          },
          {
            text: "今後の財政運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "スポーツによる賑わい創出について",
        points: [
          {
            text: "スポーツツーリズムの推進について",
            subPoints: [],
          },
          {
            text: "スポーツ施設の充実について",
            subPoints: [
              "中里スポーツ広場の人工芝生化について",
              "市民運動公園陸上競技場の人工芝生化について",
              "スポーツ広場への救護室整備について",
            ],
          },
        ],
      },
      {
        title: "マイナンバーカードの活用について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=224",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-5",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 5,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "台風などの自然災害の被害と対策について",
      "市独自の奨学金制度の実績と今後について",
      "日立市における公務員の働き方について",
    ],
    outline: [
      {
        title: "台風などの自然災害の被害と対策について",
        points: [
          {
            text: "ハザードマップと被害箇所の関係について",
            subPoints: [],
          },
          {
            text: "避難行動と避難所における課題について",
            subPoints: [],
          },
          {
            text: "大甕駅浸水被害の原因と対策について",
            subPoints: [],
          },
          {
            text: "久慈川の洪水対策の現状と対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市独自の奨学金制度の実績と今後について",
        points: [
          {
            text: "奨学生の人数と実績について",
            subPoints: [],
          },
          {
            text: "補助対象者の人数について",
            subPoints: [],
          },
          {
            text: "日立市奨学金制度の今後の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市における公務員の働き方について",
        points: [
          {
            text: "市職員の現状について",
            subPoints: [],
          },
          {
            text: "市職員の労働時間について",
            subPoints: [],
          },
          {
            text: "市職員の再任用制度について",
            subPoints: [],
          },
          {
            text: "採用の課題や目標について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=225",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-6",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 6,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市人口ビジョン改訂と未来への備え",
      "ひたちＢＲＴとＭａａＳ（マース）",
    ],
    outline: null,
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=226",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-7",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-09",
    dayIndex: 1,
    order: 7,
    memberName: "堀江 紀和",
    familyName: "堀江",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "市内の道路交差点改良について",
      "高齢運転者の交通事故防止対策について",
      "防災・減災に向けた取組について",
    ],
    outline: [
      {
        title: "市内の道路交差点改良について",
        points: [],
      },
      {
        title: "高齢運転者の交通事故防止対策について",
        points: [
          {
            text: "ブレーキとアクセルの踏み間違い防止装置の機能体験について",
            subPoints: [],
          },
          {
            text: "ブレーキとアクセルの踏み間違い防止装置の設置費用補助について",
            subPoints: [],
          },
          {
            text: "高齢者の運転免許自主返納について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防災・減災に向けた取組について",
        points: [
          {
            text: "ひたちナビによる情報提供システムの構築と有効活用について",
            subPoints: [],
          },
          {
            text: "災害時のペット避難について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=227",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1425",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-8",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 8,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害時の取組について",
      "安心安全な学校生活を送るための環境づくりについて",
    ],
    outline: [
      {
        title: "災害時の取組について",
        points: [
          {
            text: "災害時の避難所について",
            subPoints: [
              "避難所となる体育館等のトイレについて",
              "避難所でのペット対応について",
              "避難所内での感染症対策について",
            ],
          },
        ],
      },
      {
        title: "安心安全な学校生活を送るための環境づくりについて",
        points: [
          {
            text: "子供たちの体調管理のための取組について",
            subPoints: [
              "普通教室のエアコン使用による暖房について",
              "暑い時期の水筒への水の補給について",
            ],
          },
          {
            text: "緊急時の各家庭への連絡方法について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=228",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-9",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 9,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立地区産業支援センターの現状と期待される役割について",
      "市北部の土地利用の転換について",
      "日立市における児童・生徒のむし歯予防の推進のため学校でのフッ化物洗口の集団的実施を推奨することについて",
    ],
    outline: [
      {
        title: "日立地区産業支援センターの現状と期待される役割について",
        points: [
          {
            text: "日立地区産業支援センターの現状と今後の取組について",
            subPoints: [],
          },
          {
            text: "外国語への対応について",
            subPoints: [],
          },
          {
            text: "コーディネーター制度の見直しについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "市北部の土地利用の転換について",
        points: [
          {
            text: "市北部の土地利用の方向性について",
            subPoints: [],
          },
          {
            text: "新たな土地利用の可能性について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "日立市における児童・生徒のむし歯予防の推進のため学校でのフッ化物洗口の集団的実施を推奨することについて",
        points: [
          {
            text: "有用性に対する本市の見解について",
            subPoints: [],
          },
          {
            text: "実施に向けた現状と課題について",
            subPoints: [],
          },
          {
            text: "今後の展望について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=229",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-10",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 10,
    memberName: "杉本 和子",
    familyName: "杉本",
    faction: null,
    isRepresentative: false,
    format: "一括質問",
    items: [
      "「日立市・十王町新市建設計画」について",
      "十王町高原地区における林地開発を伴う太陽光発電事業について",
    ],
    outline: [
      {
        title: "「日立市・十王町新市建設計画」について",
        points: [
          {
            text: "新市建設計画の進捗状況について",
            subPoints: [],
          },
          {
            text: "旧十王町地域における事業の進捗状況について",
            subPoints: [],
          },
        ],
      },
      {
        title: "十王町高原地区における林地開発を伴う太陽光発電事業について",
        points: [
          {
            text: "災害防止のための市及び事業者の対応について",
            subPoints: [],
          },
          {
            text: "林地開発完了後の維持管理体制について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=230",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-11",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 11,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "台風１５号、１９号、低気圧による大雨を検証し防災先進都市を目指して",
      "中心市街地の活性化について",
      "市民の声より",
    ],
    outline: [
      {
        title:
          "台風１５号、１９号、低気圧による大雨を検証し防災先進都市を目指して",
        points: [
          {
            text: "９月から１０月に上陸した台風等の概要と被害状況、市の対応について",
            subPoints: [],
          },
          {
            text: "市の支援活動や今後の市民への備えについて",
            subPoints: [],
          },
          {
            text: "各ハザードマップで示された被害状況について",
            subPoints: [],
          },
          {
            text: "里川の氾濫を踏まえた中里小中学校の新校舎建設位置の見直しについて",
            subPoints: [],
          },
          {
            text: "地区防災計画の策定について",
            subPoints: [],
          },
          {
            text: "ケーブルテレビを活用した防災情報配信の高度化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "中心市街地の活性化について",
        points: [
          {
            text: "商店会の活性化について",
            subPoints: [],
          },
          {
            text: "あんず並木通りの無電柱化について",
            subPoints: [],
          },
          {
            text: "宮田川の自然環境の保護及び活用策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の声より",
        points: [
          {
            text: "高齢者への補聴器購入助成制度の創設",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=231",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-12",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 12,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "子どもたちを受動喫煙から守るための取組について",
      "日立市十王総合健康福祉センターについて",
    ],
    outline: [
      {
        title: "子どもたちを受動喫煙から守るための取組について",
        points: [
          {
            text: "建設を進めている市営滑川団地の敷地内禁煙と禁煙室の設置について",
            subPoints: [],
          },
          {
            text: "子育て世代への禁煙外来治療費の助成について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市十王総合健康福祉センターについて",
        points: [
          {
            text: "多目的ホール（Ｊホール）の今後の活用策について",
            subPoints: [
              "多目的ホール（Ｊホール）の利用状況について",
              "シニア世代の集いの場としての活用について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=232",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-4-teirei-13",
    sessionKey: "hitachi-r1-4-teirei",
    sessionName: "令和元年第4回定例会",
    questionDate: "2019-12-10",
    dayIndex: 2,
    order: 13,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "災害への対応について",
      "東海第二原発の再稼働問題について",
      "教育行政の課題について",
    ],
    outline: [
      {
        title: "災害への対応について",
        points: [
          {
            text: "自助、共助、公助力の向上策（備蓄、各種訓練、停電・断水対策等）",
            subPoints: [],
          },
          {
            text: "災害時の住民避難（勧告・指示の広報、行動マニュアル、避難所開設、誘導・搬送）",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発の再稼働問題について",
        points: [
          {
            text: "原子力災害避難訓練の検証から広域避難等の課題",
            subPoints: [],
          },
          {
            text: "広域第２避難先（福島県以外）との調整状況",
            subPoints: [],
          },
          {
            text: "市民の意向調査（住民投票やアンケート等）の実施",
            subPoints: [],
          },
        ],
      },
      {
        title: "教育行政の課題について",
        points: [
          {
            text: "学校統廃合（適正化）（検討内容、作業スケジュール）",
            subPoints: [],
          },
          {
            text: "特別支援学校の方向性（県への移管、校舎の建て替えなど）",
            subPoints: [],
          },
          {
            text: "学校教育現場の諸環境（子どもたちを取り巻く環境、教職員の働く環境）",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=233",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1427",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20191203_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-1",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 1,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "就労と子育てを両立できる環境整備について",
      "学校給食費の公会計について",
      "市民相談の中から",
    ],
    outline: [
      {
        title: "就労と子育てを両立できる環境整備について",
        points: [
          {
            text: "病児保育の拡充について",
            subPoints: [
              "医療機関併設型病児保育施設について",
              "病後児保育から病児保育への拡充について",
            ],
          },
          {
            text: "保育士の就労環境アップについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校給食費の公会計について",
        points: [
          {
            text: "学校給食費未納金の徴収について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民相談の中から",
        points: [
          {
            text: "だれでもトイレのサイン表示について",
            subPoints: [],
          },
          {
            text: "猫の不適切飼育によるトラブルについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=211",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-2",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 2,
    memberName: "照山 晃央",
    familyName: "照山",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "常陸多賀駅周辺地区整備事業について",
      "山側道路について",
      "キッチンカーを活用したにぎわい創出の取組について",
    ],
    outline: [
      {
        title: "常陸多賀駅周辺地区整備事業について",
        points: [
          {
            text: "街づくりの方針について",
            subPoints: [],
          },
          {
            text: "土地利用の方向性について",
            subPoints: [],
          },
        ],
      },
      {
        title: "山側道路について",
        points: [
          {
            text: "緊急避難道路の観点から、スマートＩＣ設置について",
            subPoints: [],
          },
          {
            text: "（仮称）真弓トンネル整備事業について",
            subPoints: [],
          },
          {
            text: "多様なニーズに対応する沿道活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "キッチンカーを活用したにぎわい創出の取組について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=212",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-3",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 3,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["災害に強いまちづくりの推進について", "日立アルプスについて"],
    outline: [
      {
        title: "災害に強いまちづくりの推進について",
        points: [
          {
            text: "地域防災体制について",
            subPoints: ["ハザードマップについて", "要支援者の避難について"],
          },
          {
            text: "住民への広報手段について",
            subPoints: [],
          },
          {
            text: "減災対策について",
            subPoints: [
              "崩壊危険のある塀・崖・擁壁などの対策と支援について",
              "大量危険物施設について",
              "北海道全域停電のような災害について",
            ],
          },
          {
            text: "被災者支援について",
            subPoints: [
              "避難所でのТＫＢ（トイレ・キッチン・ベッド）の整備と温かい食事の提供について",
              "被災者の生活再建支援について",
            ],
          },
        ],
      },
      {
        title: "日立アルプスについて",
        points: [
          {
            text: "観光拠点としての魅力づくりについて",
            subPoints: [
              "風神山から海が見渡せる景観について",
              "登山道の安心、安全、利便性向上のための整備について",
              "観光拠点としてのＰＲと市内観光・飲食スポットの案内について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=213",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-4",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 4,
    memberName: "豊田 茂",
    familyName: "豊田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["中里地区の活性化について", "市民の健康づくりについて"],
    outline: [
      {
        title: "中里地区の活性化について",
        points: [
          {
            text: "地域活性化の支援について",
            subPoints: [],
          },
          {
            text: "空き家の活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民の健康づくりについて",
        points: [
          {
            text: "健康増進を図るための環境整備について",
            subPoints: [],
          },
          {
            text: "トレーニングルームの整備について",
            subPoints: [],
          },
          {
            text: "健康な方への優遇措置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=214",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-5",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 5,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者の外出支援策について",
      "小中学校のプールについて",
      "中所沢川尻線供用開始までの期間の市道５３２号線の安全対策について",
      "児童養護への市民理解と行政支援について",
    ],
    outline: [
      {
        title: "高齢者の外出支援策について",
        points: [
          {
            text: "高齢者外出のための新たな取組について",
            subPoints: [
              "タクシーを活用した取組について",
              "新たな買い物支援事業について",
            ],
          },
          {
            text: "高齢者の集いの場である日立市老人福祉センターの更なる活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小中学校のプールについて",
        points: [
          {
            text: "学校プールの現状と今後のプール整備について",
            subPoints: [],
          },
          {
            text: "プール授業指導者の民間活用について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "中所沢川尻線供用開始までの期間の市道５３２号線の安全対策について",
        points: [
          {
            text: "折笠スポーツ広場利用者等の安全確保のための市道５３２号線の道路整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "児童養護への市民理解と行政支援について",
        points: [
          {
            text: "養育家庭（里親）の現状について",
            subPoints: [],
          },
          {
            text: "自立援助ホームについて",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=215",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-6",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-10",
    dayIndex: 1,
    order: 6,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: ["民生委員児童委員の活動と負担軽減", "ＩＴ企業の集積と振興"],
    outline: [
      {
        title: "民生委員児童委員の活動と負担軽減",
        points: [
          {
            text: "民生委員の活動の現状",
            subPoints: [],
          },
          {
            text: "民生委員の負担軽減",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＩＴ企業の集積と振興",
        points: [
          {
            text: "大みか町のＩＴ企業の現状と課題",
            subPoints: [],
          },
          {
            text: "今後のＩＴ企業の振興策",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=216",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1412",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-7",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-11",
    dayIndex: 2,
    order: 7,
    memberName: "助川 悟",
    familyName: "助川",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ひたちに住みたいと思える海エリアの魅力向上について",
      "災害時の迅速な対応について",
    ],
    outline: [
      {
        title: "ひたちに住みたいと思える海エリアの魅力向上について",
        points: [
          {
            text: "複合レジャー施設整備について",
            subPoints: [
              "伊師浜海岸周辺への複合レジャー施設の整備について",
              "道の駅日立おさかなセンター周辺の再整備について",
            ],
          },
          {
            text: "にぎわい創出と魅力向上について",
            subPoints: [
              "住んでみたくなる海岸線の雰囲気づくりについて",
              "浜の宮ロードパークの活用について",
            ],
          },
        ],
      },
      {
        title: "災害時の迅速な対応について",
        points: [
          {
            text: "避難行動要支援者の支援方策の充実について",
            subPoints: [
              "統一名簿の作成について",
              "避難支援マップの策定について",
            ],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=217",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1414",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-8",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-11",
    dayIndex: 2,
    order: 8,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "防災について",
      "財政について",
      "常陸多賀駅周辺整備について",
      "学校の統廃合（適正化）について",
      "教職員の働き方改革について",
      "子どもたちの夏休み事業について",
    ],
    outline: [
      {
        title: "防災について",
        points: [
          {
            text: "防災における自助、共助、公助の役割と実践体制",
            subPoints: [],
          },
          {
            text: "自然災害や原子力災害に対する防災訓練の現状と課題及びその対策",
            subPoints: [],
          },
          {
            text: "避難所設営・運営における官民の役割や実地訓練及び備蓄等の実態と問題点",
            subPoints: [],
          },
        ],
      },
      {
        title: "財政について",
        points: [
          {
            text: "次年度の予算編成方針と収入見通し",
            subPoints: [],
          },
          {
            text: "予算編成への職員総参加と市民参画及び情報公開",
            subPoints: [],
          },
        ],
      },
      {
        title: "常陸多賀駅周辺整備について",
        points: [
          {
            text: "整備計画のコンセプト及び想定するエリアと事業など",
            subPoints: [],
          },
          {
            text: "想定する財政フレームと財源構造や官民における投資イメージなど",
            subPoints: [],
          },
          {
            text: "策定作業と事業実施のスケジュール及び駅舎・自由通路事業の前倒しなど",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校の統廃合（適正化）について",
        points: [
          {
            text: "今までの経過及び現時点における教育長の基本的な考え方",
            subPoints: [],
          },
          {
            text: "今後の進め方とスケジュールなど",
            subPoints: [],
          },
        ],
      },
      {
        title: "教職員の働き方改革について",
        points: [
          {
            text: "新たな勤務管理導入後の勤務実態と課題及び対策",
            subPoints: [],
          },
          {
            text: "学校現場における職員体制整備拡充の考え方",
            subPoints: [],
          },
        ],
      },
      {
        title: "子どもたちの夏休み事業について",
        points: [
          {
            text: "小学校のプール開放及びラジオ体操の実態と拡充策",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=218",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1414",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-9",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-11",
    dayIndex: 2,
    order: 9,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "災害に対する備えについて",
      "子育て支援について",
      "日立市大みかけやき荘について",
    ],
    outline: [
      {
        title: "災害に対する備えについて",
        points: [
          {
            text: "マイ・タイムラインについて",
            subPoints: [
              "小中学校でのマイ・タイムライン作成について",
              "市民へのマイ・タイムラインの普及について",
            ],
          },
          {
            text: "避難所への液体ミルクの備蓄について",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援について",
        points: [
          {
            text: "所得基準額を超えるひとり親への支援について",
            subPoints: [],
          },
          {
            text: "駅前こどもステーションを活用した待機児童の解消について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市大みかけやき荘について",
        points: [
          {
            text: "日立市大みかけやき荘の現状について",
            subPoints: [],
          },
          {
            text: "日立市大みかけやき荘の今後の方向性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=219",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1414",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-3-teirei-10",
    sessionKey: "hitachi-r1-3-teirei",
    sessionName: "令和元年第3回定例会",
    questionDate: "2019-09-11",
    dayIndex: 2,
    order: 10,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市における介護現場の働き方について",
      "安心して保育ができる子育て環境について",
      "東海第二原発の再稼働問題について",
    ],
    outline: [
      {
        title: "日立市における介護現場の働き方について",
        points: [
          {
            text: "介護労働の現場の実態について",
            subPoints: [],
          },
          {
            text: "離職率と主な離職の原因について",
            subPoints: [],
          },
          {
            text: "介護労働者の処遇改善の方策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "安心して保育ができる子育て環境について",
        points: [
          {
            text: "保育士の処遇改善について",
            subPoints: [],
          },
          {
            text: "認可外保育施設について",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発の再稼働問題について",
        points: [
          {
            text: "日立市原子力安全対策懇談会について",
            subPoints: [],
          },
          {
            text: "東海第二原発の近況について",
            subPoints: [],
          },
          {
            text: "日立市広域避難計画について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=220",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1414",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190903_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-1",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 1,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "障がい者支援について",
      "災害時対応の新たな取組について",
      "太陽光発電施設について",
      "十王パノラマ公園について",
      "行政の窓口対策について",
    ],
    outline: [
      {
        title: "障がい者支援について",
        points: [
          {
            text: "最重度の障がい者のための福祉サービスについて",
            subPoints: [
              "市内の重度訪問介護サービスの現状について",
              "重度障がい者等包括支援事業所の設置について",
            ],
          },
          {
            text: "非常勤職員・臨時職員としての障がい者採用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "災害時対応の新たな取組について",
        points: [
          {
            text: "市内小中学校での緊急リアルタイムの配信について",
            subPoints: [],
          },
          {
            text: "災害対応型紙カップ式自動販売機の設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "太陽光発電施設について",
        points: [
          {
            text: "市内の太陽光発電施設設置の現状について",
            subPoints: [],
          },
          {
            text: "太陽光発電施設廃止後の太陽光パネルの処分について",
            subPoints: [],
          },
        ],
      },
      {
        title: "十王パノラマ公園について",
        points: [
          {
            text: "遊具「リスの目木道」について",
            subPoints: [],
          },
          {
            text: "ＵＦＯ型展望台のライトアップについて",
            subPoints: [],
          },
          {
            text: "公園内でのテント設置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "行政の窓口対策について",
        points: [
          {
            text: "窓口対応職員の危機管理対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=201",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-2",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 2,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "国民健康保険事業について",
      "水道事業の新聞報道から",
      "東海第二発電所の再稼働問題について",
    ],
    outline: [
      {
        title: "国民健康保険事業について",
        points: [
          {
            text: "県内で一番高いと言われている保険料について",
            subPoints: [],
          },
          {
            text: "被保険者の所得状況について",
            subPoints: [],
          },
          {
            text: "保険料の引下げについて",
            subPoints: [],
          },
          {
            text: "子どもの均等割の軽減について",
            subPoints: [],
          },
        ],
      },
      {
        title: "水道事業の新聞報道から",
        points: [
          {
            text: "水道料金の見直しについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二発電所の再稼働問題について",
        points: [
          {
            text: "日立市広域避難計画について",
            subPoints: ["「広域避難計画策定に伴う市民アンケート」について"],
          },
          {
            text: "再稼働を認めないことについて",
            subPoints: ["「日立市原子力安全対策懇談会」について"],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=202",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-3",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 3,
    memberName: "千葉 達夫",
    familyName: "千葉",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "生活道路の整備について",
      "部活動の指導について",
      "市内に事業所がある大企業の雇用について",
    ],
    outline: [
      {
        title: "生活道路の整備について",
        points: [
          {
            text: "道路整備が遅れている経緯",
            subPoints: [],
          },
          {
            text: "市内における道路整備が遅れている路線数",
            subPoints: [],
          },
          {
            text: "今後の道路整備の方針",
            subPoints: [],
          },
        ],
      },
      {
        title: "部活動の指導について",
        points: [
          {
            text: "高萩市立中学校の自死の問題を受けての県や市の対応",
            subPoints: [],
          },
          {
            text: "生徒や教員、指導者の現状",
            subPoints: [],
          },
          {
            text: "教職員の勤務の実態",
            subPoints: [],
          },
        ],
      },
      {
        title: "市内に事業所がある大企業の雇用について",
        points: [
          {
            text: "日立市の事業者数の減少と人口減少との関連",
            subPoints: [],
          },
          {
            text: "大企業の社会的責任について",
            subPoints: [],
          },
          {
            text: "大企業で働く外国人労働者・技能実習生の実態",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=203",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-4",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 4,
    memberName: "瀬谷 幸伸",
    familyName: "瀬谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "土砂災害防止法における詳細事項とその影響について",
      "日立市上下水道事業経営戦略の実行について",
      "かみね公園活性化について",
    ],
    outline: [
      {
        title: "土砂災害防止法における詳細事項とその影響について",
        points: [
          {
            text: "土砂災害警戒区域指定における堂平団地の個別見解の必要性について",
            subPoints: [],
          },
          {
            text: "土砂災害特別警戒区域、土砂災害警戒区域指定箇所における固定資産税について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市上下水道事業経営戦略の実行について",
        points: [
          {
            text: "水道事業における収支の試算について",
            subPoints: [],
          },
          {
            text: "設備更新のための「資産維持費」について",
            subPoints: [],
          },
          {
            text: "料金改定までに必要な措置について",
            subPoints: [],
          },
        ],
      },
      {
        title: "かみね公園活性化について",
        points: [
          {
            text: "かみね公園活性化基本構想について、これまでの経緯と基本的な考え方について",
            subPoints: [],
          },
          {
            text: "かみね公園活性化とパンダ誘致との関連性について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=204",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-5",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 5,
    memberName: "篠田 砂江子",
    familyName: "篠田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "奥日立きららの里の魅力アップについて",
      "ひたちＢＲＴ開通後の課題について",
      "小中学校のエアコンの設置について",
    ],
    outline: [
      {
        title: "奥日立きららの里の魅力アップについて",
        points: [
          {
            text: "奥日立きららの里の利用状況について",
            subPoints: [],
          },
          {
            text: "アトラクションの充実について",
            subPoints: [],
          },
          {
            text: "多世代に喜ばれる施設づくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "ひたちＢＲＴ開通後の課題について",
        points: [
          {
            text: "路線バスの本数減について",
            subPoints: [],
          },
          {
            text: "乗り継ぎ運賃について",
            subPoints: [],
          },
        ],
      },
      {
        title: "小中学校のエアコンの設置について",
        points: [
          {
            text: "普通教室への設置について",
            subPoints: [],
          },
          {
            text: "特別教室への設置について",
            subPoints: [],
          },
          {
            text: "体育館への設置について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=205",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-6",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 6,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日立市広域避難計画のアンケートと策定予定",
      "不登校生の現状と不登校傾向（グレーゾーン）の支援",
    ],
    outline: [
      {
        title: "日立市広域避難計画のアンケートと策定予定",
        points: [
          {
            text: "市民アンケートの結果",
            subPoints: [
              "全市の避難行動予定調査",
              "南部１０町の要支援者実態調査",
            ],
          },
          {
            text: "日立市広域避難計画の完成予定",
            subPoints: [],
          },
        ],
      },
      {
        title: "不登校生の現状と不登校傾向（グレーゾーン）の支援",
        points: [
          {
            text: "不登校児童・生徒の現状",
            subPoints: [],
          },
          {
            text: "適応指導教室「ちゃれんじくらぶ」の取組",
            subPoints: [],
          },
          {
            text: "不登校傾向（グレーゾーン）の支援",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=206",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-7",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-18",
    dayIndex: 1,
    order: 7,
    memberName: "粕谷 圭",
    familyName: "粕谷",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者の外出機会の創出について",
      "防犯・交通安全対策について",
      "ペットと楽しめる環境の整備について",
    ],
    outline: [
      {
        title: "高齢者の外出機会の創出について",
        points: [
          {
            text: "地域での居場所について",
            subPoints: [],
          },
          {
            text: "居場所でのサービスと運営について",
            subPoints: [],
          },
        ],
      },
      {
        title: "防犯・交通安全対策について",
        points: [
          {
            text: "防犯対策のための照明灯・カメラの整備について",
            subPoints: [
              "照明灯の整備について",
              "お知らせ情報アプリについて",
              "防犯カメラの整備について",
            ],
          },
          {
            text: "交通安全対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ペットと楽しめる環境の整備について",
        points: [
          {
            text: "既存ドッグランや周辺施設の整備について",
            subPoints: [],
          },
          {
            text: "旧滑川処理場跡地の活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=207",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1399",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-8",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-19",
    dayIndex: 2,
    order: 8,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "人口減への対応について",
      "児童・生徒の負担軽減及び良好な環境への取組について",
      "子育て支援への取組について",
    ],
    outline: [
      {
        title: "人口減への対応について",
        points: [
          {
            text: "転入出者の転入出状況の分析と転入出理由の解析から見えてくる事実について",
            subPoints: [],
          },
          {
            text: "事実に基づく今後の展開について",
            subPoints: [],
          },
        ],
      },
      {
        title: "児童・生徒の負担軽減及び良好な環境への取組について",
        points: [
          {
            text: "体育館等の暑さ対策について",
            subPoints: [],
          },
          {
            text: "小中学生が登下校する際の荷物の重さについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援への取組について",
        points: [
          {
            text: "児童クラブが抱える課題と課題解決への取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=208",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1401",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-9",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-19",
    dayIndex: 2,
    order: 9,
    memberName: "三代 勝也",
    familyName: "三代",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "行政系施設の現状と今後について",
      "日立市の自転車の活用について",
      "道の駅日立おさかなセンターについて",
    ],
    outline: [
      {
        title: "行政系施設の現状と今後について",
        points: [
          {
            text: "支所の現状について",
            subPoints: [],
          },
          {
            text: "南部支所多目的室の今後について",
            subPoints: [],
          },
        ],
      },
      {
        title: "日立市の自転車の活用について",
        points: [
          {
            text: "自転車利用環境整備の現状と今後の方向性について",
            subPoints: [],
          },
          {
            text: "自転車を活用した観光について",
            subPoints: [],
          },
        ],
      },
      {
        title: "道の駅日立おさかなセンターについて",
        points: [
          {
            text: "道の駅日立おさかなセンターの現状について",
            subPoints: [],
          },
          {
            text: "集客アップのための施策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=209",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1401",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-10",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-19",
    dayIndex: 2,
    order: 10,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "子どもたちの安全対策について",
      "高齢者の重大事故対策について",
      "東海第二原発再稼働問題について",
      "子育て支援について",
    ],
    outline: [
      {
        title: "子どもたちの安全対策について",
        points: [
          {
            text: "通学路等の危険箇所点検の現状と改善実態と課題",
            subPoints: [],
          },
          {
            text: "幼・保、小中学校における学校事故等の現状と課題",
            subPoints: [],
          },
          {
            text: "危険箇所や事故、事件に対する総合的な安全対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者の重大事故対策について",
        points: [
          {
            text: "市内における高齢者の事故の実態等",
            subPoints: [],
          },
          {
            text: "高齢者運転免許返納の現状と課題",
            subPoints: [],
          },
          {
            text: "重大事故防止対策（認知症等への対応も含めて）",
            subPoints: [],
          },
          {
            text: "公共交通利活用など移動手段・外出支援等の拡充策",
            subPoints: [],
          },
        ],
      },
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "原子力安全対策懇談会",
            subPoints: [],
          },
          {
            text: "再稼働問題の抱える課題認識と対応スケジュール",
            subPoints: [],
          },
          {
            text: "住民投票の実施",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援について",
        points: [
          {
            text: "保育園の入園状況と待機等の実態と対策",
            subPoints: [],
          },
          {
            text: "児童クラブの入会状況と待機の実態、運営の課題等",
            subPoints: [],
          },
          {
            text: "より切れ目のない子育て支援への方策",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=210",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1401",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190611_0001.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-daihyo-1",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-17",
    dayIndex: null,
    order: 1,
    memberName: "蛭田 三雄",
    familyName: "蛭田",
    faction: "日立市政クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "次期総合戦略の策定について",
      "新たな賑わいづくりの取組について",
      "茨城港日立港区周辺に産業の集積を図ることについて",
      "まちの将来発展を支える「都市力の向上」について",
      "地域周産期母子医療センターの展望について",
      "人生１００年時代を見据えた「超高齢社会への対応」について",
      "児童虐待の対応について",
    ],
    outline: [
      {
        title: "次期総合戦略の策定について",
        points: [],
      },
      {
        title: "新たな賑わいづくりの取組について",
        points: [
          {
            text: "ジャイアントパンダの誘致について",
            subPoints: [],
          },
          {
            text: "まちの歴史を象徴する「さくら」について",
            subPoints: [],
          },
        ],
      },
      {
        title: "茨城港日立港区周辺に産業の集積を図ることについて",
        points: [],
      },
      {
        title: "まちの将来発展を支える「都市力の向上」について",
        points: [
          {
            text: "幹線道路の整備促進について",
            subPoints: [],
          },
          {
            text: "ひたちＢＲＴを基軸としたまちづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域周産期母子医療センターの展望について",
        points: [],
      },
      {
        title: "人生１００年時代を見据えた「超高齢社会への対応」について",
        points: [
          {
            text: "２０２５年問題を見据えた体制づくりについて",
            subPoints: [],
          },
          {
            text: "健康寿命の延伸について",
            subPoints: [],
          },
        ],
      },
      {
        title: "児童虐待の対応について",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=197",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1397",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190614_0002.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-daihyo-2",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-17",
    dayIndex: null,
    order: 2,
    memberName: "吉田 修一",
    familyName: "吉田",
    faction: "民主クラブ",
    isRepresentative: true,
    format: null,
    items: [
      "市長所信表明について",
      "財政政策について",
      "官民連携によるまちづくりについて",
      "市民協働のまちづくりについて",
    ],
    outline: [
      {
        title: "市長所信表明について",
        points: [
          {
            text: "市長が描くまちづくりの実現のために",
            subPoints: [],
          },
          {
            text: "産業振興について",
            subPoints: [],
          },
          {
            text: "教育施策について",
            subPoints: [],
          },
          {
            text: "持続可能なまちづくりについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "財政政策について",
        points: [
          {
            text: "地方債の活用について",
            subPoints: [],
          },
          {
            text: "市税の減収対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "官民連携によるまちづくりについて",
        points: [
          {
            text: "中心市街地再開発の促進について",
            subPoints: [],
          },
          {
            text: "山側住宅団地再生モデル事業について",
            subPoints: [],
          },
        ],
      },
      {
        title: "市民協働のまちづくりについて",
        points: [
          {
            text: "まちづくり講座について",
            subPoints: [],
          },
          {
            text: "「きれいなまち　ひたち」を目指して",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=198",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1397",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190614_0002.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-daihyo-3",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-17",
    dayIndex: null,
    order: 3,
    memberName: "舘野 清道",
    familyName: "舘野",
    faction: "公明党",
    isRepresentative: true,
    format: null,
    items: [
      "所信表明について",
      "ひたちらしさを活かしたまちづくり",
      "映画「ある町の高い煙突」で日立市の魅力を全国に発信",
      "希望ある「幸齢社会」の実現",
      "産業振興による雇用の場の確保について",
      "都市力の向上について",
      "東日本大震災から８年が経過して",
    ],
    outline: [
      {
        title: "所信表明について",
        points: [
          {
            text: "若い世代の転出抑制や定住促進策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ひたちらしさを活かしたまちづくり",
        points: [
          {
            text: "地域共創をどのように進めていくのか",
            subPoints: [],
          },
          {
            text: "「関係人口」の拡大による、第２期日立市まち・ひと・しごと創生総合戦略の策定について",
            subPoints: [],
          },
        ],
      },
      {
        title: "映画「ある町の高い煙突」で日立市の魅力を全国に発信",
        points: [],
      },
      {
        title: "希望ある「幸齢社会」の実現",
        points: [
          {
            text: "認知症対策について",
            subPoints: [],
          },
          {
            text: "介護サービスの充実について",
            subPoints: [],
          },
          {
            text: "がんや生活習慣病への対策について",
            subPoints: [],
          },
          {
            text: "高齢ドライバーの事故対策や免許返納後の支援策について",
            subPoints: [],
          },
          {
            text: "高齢者が移動しやすい公共交通の整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "産業振興による雇用の場の確保について",
        points: [],
      },
      {
        title: "都市力の向上について",
        points: [],
      },
      {
        title: "東日本大震災から８年が経過して",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=199",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1397",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190614_0002.pdf",
  },
  {
    id: "hitachi-r1-2-teirei-daihyo-4",
    sessionKey: "hitachi-r1-2-teirei",
    sessionName: "令和元年第2回定例会",
    questionDate: "2019-06-17",
    dayIndex: null,
    order: 4,
    memberName: "永山 堯康",
    familyName: "永山",
    faction: "ひたち未来",
    isRepresentative: true,
    format: null,
    items: [
      "小川春樹市長の新たな４年間に向けた決意について",
      "今後の教育行政について",
      "水道事業の安定的経営の継続について",
      "企業誘致の課題と今後の展開について",
      "産業としての「観光」について",
      "高齢者ひきこもり対策について",
      "地域周産期母子医療センター再開のメドについて",
    ],
    outline: [
      {
        title: "小川春樹市長の新たな４年間に向けた決意について",
        points: [],
      },
      {
        title: "今後の教育行政について",
        points: [
          {
            text: "質の高い教育環境をどのように保っていくのか",
            subPoints: [],
          },
          {
            text: "いじめ防止、児童虐待防止対策について",
            subPoints: [],
          },
        ],
      },
      {
        title: "水道事業の安定的経営の継続について",
        points: [],
      },
      {
        title: "企業誘致の課題と今後の展開について",
        points: [],
      },
      {
        title: "産業としての「観光」について",
        points: [
          {
            text: "フィルムコミッションについて",
            subPoints: [],
          },
          {
            text: "海水浴場のにぎわい創出について",
            subPoints: [],
          },
          {
            text: "一次産業を意識的に活用することについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "高齢者ひきこもり対策について",
        points: [],
      },
      {
        title: "地域周産期母子医療センター再開のメドについて",
        points: [],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=200",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1397",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190614_0002.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-1",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 1,
    memberName: "今野 幸樹",
    familyName: "今野",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "高齢者のおでかけ支援・健康づくり・交流促進への取組について",
      "医師・看護師確保に向けた取組について",
      "地域担当職員制度の導入について",
      "学校教育現場の状況について",
      "市民のため未来のために働く職員の採用及び活躍できる環境づくりについて",
    ],
    outline: [
      {
        title: "高齢者のおでかけ支援・健康づくり・交流促進への取組について",
        points: [
          {
            text: "高齢者おでかけのきっかけづくり、健康づくり、交流支援への取組としてのボウリングの活用について",
            subPoints: [],
          },
        ],
      },
      {
        title: "医師・看護師確保に向けた取組について",
        points: [
          {
            text: "日立医療圏における医師・看護師不足の現状と医療従事者確保に向けた取組について",
            subPoints: [],
          },
          {
            text: "将来、市内医療機関で働く、医師・看護師確保を考慮した児童・生徒への意識付け・きっかけづくりの取組について",
            subPoints: [],
          },
        ],
      },
      {
        title: "地域担当職員制度の導入について",
        points: [
          {
            text: "地域の実情・課題・問題を把握しより良い環境を創るための地域（小学校学区単位）を担当する職員制度導入について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校教育現場の状況について",
        points: [
          {
            text: "子どもたち・保護者を取り巻く環境について",
            subPoints: [],
          },
          {
            text: "問題ある言動が見られる教職員への対応について",
            subPoints: [],
          },
        ],
      },
      {
        title:
          "市民のため未来のために働く職員の採用及び活躍できる環境づくりについて",
        points: [
          {
            text: "受験資格・試験方法等について",
            subPoints: [],
          },
          {
            text: "適材適所への職員配置について",
            subPoints: [],
          },
          {
            text: "パワハラ等の把握と撲滅への取組について",
            subPoints: [],
          },
          {
            text: "職員が抱える様々な問題・ストレス等への対応について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=187",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-2",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 2,
    memberName: "下山田 幹子",
    familyName: "下山田",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "児童クラブの充実に向けた取組について",
      "自転車通学の安全確保について",
      "空き家の適正管理について",
    ],
    outline: [
      {
        title: "児童クラブの充実に向けた取組について",
        points: [
          {
            text: "児童クラブ室の拡充について",
            subPoints: [],
          },
          {
            text: "クラブ室へのパソコンの配備について",
            subPoints: [],
          },
          {
            text: "放課後児童支援員の時給について",
            subPoints: [],
          },
        ],
      },
      {
        title: "自転車通学の安全確保について",
        points: [
          {
            text: "自転車通学の現状と対策について",
            subPoints: [],
          },
          {
            text: "自転車保険の加入について",
            subPoints: [],
          },
          {
            text: "女子中学生の制服選択制について",
            subPoints: [],
          },
        ],
      },
      {
        title: "空き家の適正管理について",
        points: [
          {
            text: "空き家予防のための取組について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=188",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-3",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 3,
    memberName: "伊藤 智毅",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "東海第二原発再稼働問題について",
      "子育て支援策の拡充について",
      "虐待の対応について",
      "中小企業の周辺環境について",
    ],
    outline: [
      {
        title: "東海第二原発再稼働問題について",
        points: [
          {
            text: "日本原電の再稼働の方針表明に対する市長の見解",
            subPoints: [],
          },
          {
            text: "東海第二原発再稼働の安全性",
            subPoints: [],
          },
          {
            text: "有識者会議等の設置時期、構成、権限、公開性",
            subPoints: [],
          },
          {
            text: "再稼働に対する市民の意向調査（住民投票等）",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援策の拡充について",
        points: [
          {
            text: "医療環境（産科、ＮＩＣＵ等）整備の現状と課題",
            subPoints: [],
          },
          {
            text: "子育て世代の経済的負担軽減の現状と課題",
            subPoints: [],
          },
          {
            text: "公園や広場の空白地域への対応",
            subPoints: [],
          },
          {
            text: "保育園入園状況とその課題や対策",
            subPoints: [],
          },
          {
            text: "子育て支援関連予算の現状と中長期的な方向性",
            subPoints: [],
          },
        ],
      },
      {
        title: "虐待の対応について",
        points: [
          {
            text: "日立市内の現状と課題",
            subPoints: [],
          },
          {
            text: "児童相談所や学校、教育委員会、警察等関係機関との連携の現状と課題や対策",
            subPoints: [],
          },
        ],
      },
      {
        title: "中小企業の周辺環境について",
        points: [
          {
            text: "市内の中小企業の現状と課題（雇用、制度融資等）",
            subPoints: [],
          },
          {
            text: "中小企業振興政策の新たな方向性",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=189",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-4",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 4,
    memberName: "薄井 五月",
    familyName: "薄井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "ひきこもり（８０５０問題）の支援について",
      "フードバンク「きずなＢＯＸ」について",
      "便利で賑わいのある多賀のまちづくりについて",
      "ごみの減量について",
    ],
    outline: [
      {
        title: "ひきこもり（８０５０問題）の支援について",
        points: [
          {
            text: "ひきこもり（８０５０問題）の支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "フードバンク「きずなＢＯＸ」について",
        points: [
          {
            text: "フードバンク「きずなＢＯＸ」について",
            subPoints: [],
          },
        ],
      },
      {
        title: "便利で賑わいのある多賀のまちづくりについて",
        points: [
          {
            text: "日立市多賀市民プラザの駐車場について",
            subPoints: [],
          },
          {
            text: "若者が集まる商店街の整備について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ごみの減量について",
        points: [
          {
            text: "プラスチックごみの発生抑制について",
            subPoints: [],
          },
          {
            text: "剪定枝木の利活用について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=190",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-5",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 5,
    memberName: "小林 真美子",
    familyName: "小林",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "児童虐待防止の取組について",
      "学校給食について",
      "ＩＣＴを活用した教育について",
      "原子力災害対策について",
    ],
    outline: [
      {
        title: "児童虐待防止の取組について",
        points: [
          {
            text: "ＤＶについて",
            subPoints: [],
          },
          {
            text: "家庭内での体罰について",
            subPoints: [],
          },
          {
            text: "児童虐待の予防と家庭への支援について",
            subPoints: [],
          },
        ],
      },
      {
        title: "学校給食について",
        points: [
          {
            text: "学校給食費の保護者への負担について",
            subPoints: [],
          },
          {
            text: "滞納者への対応について",
            subPoints: [],
          },
          {
            text: "学校給食の無償化について",
            subPoints: [],
          },
        ],
      },
      {
        title: "ＩＣＴを活用した教育について",
        points: [
          {
            text: "タブレット端末について",
            subPoints: [],
          },
          {
            text: "情報セキュリティについて",
            subPoints: [],
          },
          {
            text: "児童・生徒の健康面への影響について",
            subPoints: [],
          },
        ],
      },
      {
        title: "原子力災害対策について",
        points: [
          {
            text: "安定ヨウ素剤について",
            subPoints: [],
          },
          {
            text: "放射線防護施設について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=191",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-6",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-11",
    dayIndex: 1,
    order: 6,
    memberName: "大曽根 勝正",
    familyName: "大曽根",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "日本原電の東海第二原発再稼働表明について",
      "自衛隊への自衛官適齢者名簿提出について",
      "安心して市営住宅に住み続けられることについて",
      "津波・高潮対策について",
    ],
    outline: [
      {
        title: "日本原電の東海第二原発再稼働表明について",
        points: [],
      },
      {
        title: "自衛隊への自衛官適齢者名簿提出について",
        points: [],
      },
      {
        title: "安心して市営住宅に住み続けられることについて",
        points: [
          {
            text: "保証人の義務付け削除について",
            subPoints: [],
          },
          {
            text: "「家賃の減免と民生部局との十分な連携の追記」について",
            subPoints: [],
          },
          {
            text: "修繕費用の負担区分と入居者の費用負担について",
            subPoints: [],
          },
          {
            text: "用途廃止に伴う住み替えについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "津波・高潮対策について",
        points: [
          {
            text: "瀬上川水門の整備について",
            subPoints: [],
          },
          {
            text: "避難を軸とした総合的な対策について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=192",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1384",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-7",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-12",
    dayIndex: 2,
    order: 7,
    memberName: "石井 仁志",
    familyName: "石井",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "コミュニティ活動の有償ボランティア",
      "原発延長再稼働への日立市の賛否と広域避難計画",
    ],
    outline: [
      {
        title: "コミュニティ活動の有償ボランティア",
        points: [
          {
            text: "町内会の現状",
            subPoints: [],
          },
          {
            text: "市報配布と防犯灯電気料金負担",
            subPoints: [],
          },
          {
            text: "コミュニティ活動の有償化",
            subPoints: [],
          },
        ],
      },
      {
        title: "原発延長再稼働への日立市の賛否と広域避難計画",
        points: [
          {
            text: "広域避難計画の市民アンケート",
            subPoints: [],
          },
          {
            text: "広域避難計画策定の状況",
            subPoints: [],
          },
          {
            text: "広域避難計画策定と日立市の再稼働賛否",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=193",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1386",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-8",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-12",
    dayIndex: 2,
    order: 8,
    memberName: "伊藤 健也",
    familyName: "伊藤",
    faction: null,
    isRepresentative: false,
    format: "分割質問",
    items: [
      "茨城国体を迎えるに当たって",
      "日立市シティプロモーション戦略「そこ吹く風、ひたち風。」について",
    ],
    outline: [
      {
        title: "茨城国体を迎えるに当たって",
        points: [
          {
            text: "準備状況について",
            subPoints: [
              "会場の準備状況について",
              "受入態勢の現状について",
              "渋滞対策について",
              "応援機会の創出について",
              "物品の販売について",
            ],
          },
        ],
      },
      {
        title:
          "日立市シティプロモーション戦略「そこ吹く風、ひたち風。」について",
        points: [
          {
            text: "「うち吹く風」シビックプライドの醸成について",
            subPoints: ["若者世代の郷土愛について", "市民の協力について"],
          },
          {
            text: "「そと吹く風」認知度・イメージの向上について",
            subPoints: ["情報発信について", "イメージの向上について"],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=194",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1386",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
  {
    id: "hitachi-h31-1-teirei-9",
    sessionKey: "hitachi-h31-1-teirei",
    sessionName: "平成31年第1回定例会",
    questionDate: "2019-03-12",
    dayIndex: 2,
    order: 9,
    memberName: "添田 絹代",
    familyName: "添田",
    faction: null,
    isRepresentative: false,
    format: "一問一答",
    items: [
      "高齢者に優しい日立市の取組について",
      "子育て支援策について",
      "本市の歴史ある施設の現状と今後の活用について",
    ],
    outline: [
      {
        title: "高齢者に優しい日立市の取組について",
        points: [
          {
            text: "日立市地域包括支援センターについて",
            subPoints: [
              "地域包括支援センターの認知度について",
              "職員の質の確保と相談体制の充実について",
            ],
          },
          {
            text: "高齢者専用レジ「ゆとりレーン」について",
            subPoints: [],
          },
        ],
      },
      {
        title: "子育て支援策について",
        points: [
          {
            text: "妊産婦特化の福祉避難所設置に向けた取組の進捗状況について",
            subPoints: [],
          },
          {
            text: "公立幼稚園の通園カバンについて",
            subPoints: [],
          },
        ],
      },
      {
        title: "本市の歴史ある施設の現状と今後の活用について",
        points: [
          {
            text: "小平記念館について",
            subPoints: [],
          },
        ],
      },
    ],
    videoUrl:
      "https://hitachi-city.stream.jfit.co.jp/?tpl=play_vod&inquiry_id=195",
    minutesUrl:
      "https://www.city.hitachi.ibaraki.dbsr.jp/index.php/9295162?Template=doc-all-frame&VoiceType=all&DocumentID=1386",
    sourceUrl:
      "https://www.city.hitachi.lg.jp/gikai/kaigi_annai/1003797/1020956/1003818.html",
    pdfUrl:
      "https://www.city.hitachi.lg.jp/_res/projects/default_project/_page_/001/003/818/20190305_0001.pdf",
  },
];

/** 平成26年第1回定例会からの全部（新しい会期が先） */
export const HITACHI_GENERAL_QUESTIONS: readonly GeneralQuestionRecord[] = [
  ...FROM_H31,
  ...HITACHI_GENERAL_QUESTIONS_H26_H30,
];
