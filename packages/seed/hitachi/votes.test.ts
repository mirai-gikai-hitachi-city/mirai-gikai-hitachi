import { describe, expect, it } from "vitest";
import type { HitachiSession } from "./types";
import {
  applyNewsletterVotes,
  notesForRow,
  notYetNote,
  parseBillNumbers,
  parseMarks,
  stripNoteMark,
  VOTES_NOT_YET_NOTE,
  type VotesData,
  type VotesIssue,
} from "./votes";

describe("parseBillNumbers", () => {
  it("号ごとの番号欄の書き方を読む", () => {
    expect(parseBillNumbers("1", "議案")).toEqual([1]);
    expect(parseBillNumbers("議案82", "議案等")).toEqual([82]);
    expect(parseBillNumbers("議案第3号", "議案等")).toEqual([3]);
    expect(parseBillNumbers("第64号", "議案")).toEqual([64]);
    expect(parseBillNumbers("議案 ２", "議案")).toEqual([2]);
  });

  it("まとめた行（103〜128（※2））は番号を全部返す", () => {
    const numbers = parseBillNumbers("103〜128（※2）", "議案");
    expect(numbers).toHaveLength(26);
    expect(numbers?.[0]).toBe(103);
    expect(numbers?.[25]).toBe(128);
  });

  it("請願・陳情の行は null", () => {
    expect(parseBillNumbers("請願8", "議案等")).toBeNull();
    expect(parseBillNumbers("陳情第2号", "議案等")).toBeNull();
    expect(parseBillNumbers("令和2年6", "請願・陳情")).toBeNull();
    expect(parseBillNumbers("第2号", "請願・陳情")).toBeNull();
  });

  it("読めない番号欄はエラー", () => {
    expect(() => parseBillNumbers("報告第1号", "議案")).toThrow();
  });
});

describe("parseMarks", () => {
  it("1人1文字にする", () => {
    expect(parseMarks("○●－除欠", 5, "x")).toEqual(["○", "●", "－", "除", "欠"]);
  });
  it("数が違う・知らない記号はエラー", () => {
    expect(() => parseMarks("○○", 3, "x")).toThrow(/数/);
    expect(() => parseMarks("○×", 2, "x")).toThrow(/知らない記号/);
  });
});

const issue = (overrides: Partial<VotesIssue> = {}): VotesIssue => ({
  issue: 999,
  pageUrl: "https://example.jp/page.html",
  pdfUrl: "https://example.jp/999.pdf",
  page: 3,
  format: "split",
  legend: "賛成：○　反対：●",
  notes: [
    "記載のない議案等については、全員が賛成となりました。",
    "※1 議長は採決には加わりません。",
    "※2 市内各施設の指定管理者の指定についての議案（2件）",
    "※　山田太郎議員（無会派）は、欠席でした。",
    "※「除斥」とは、議題となった案件と利害関係がある議員を退席させることです。",
    "※　議員氏名は、会派ごとに議席番号順で掲載しています。",
  ],
  unanimous: { note: "記載のない議案等については、全員が賛成となりました。", sessions: ["hitachi-r9-1-teirei"] },
  tables: [],
  ...overrides,
});

describe("notesForRow", () => {
  it("議長・欠席の注記を選び、除斥や※2は関係する行だけに付ける", () => {
    expect(notesForRow(issue(), "5", ["○", "－"])).toEqual([
      "議長は採決には加わりません。",
      "山田太郎議員（無会派）は、欠席でした。",
    ]);
    expect(notesForRow(issue(), "103〜104（※2）", ["除", "－"])).toEqual([
      "議長は採決には加わりません。",
      "市内各施設の指定管理者の指定についての議案（2件）",
      "山田太郎議員（無会派）は、欠席でした。",
      "「除斥」とは、議題となった案件と利害関係がある議員を退席させることです。",
    ]);
  });

  it("stripNoteMark は頭の※と番号を外す", () => {
    expect(stripNoteMark("※1　議長は採決には加わりません。")).toBe("議長は採決には加わりません。");
    expect(stripNoteMark("議長は採決に加わりません")).toBe("議長は採決に加わりません");
  });
});

function session(slug: `hitachi-${string}`, numbers: number[]): HitachiSession {
  return {
    slug,
    name: slug,
    startDate: "2027-03-01",
    endDate: "2027-03-20",
    sourceUrl: "https://example.jp/result.html",
    sourceTitle: "",
    attachments: [],
    votesTranscribed: false,
    bills: numbers.map((n) => ({
      billNumberLabel: `議案第${n}号`,
      title: `議案${n}`,
      resultLabel: "原案可決",
      decidedOn: "2027-03-20",
      source: null,
      summary: "",
      body: "",
    })),
  };
}

const members = [
  { name: "山田花子", faction: "A会" },
  { name: "鈴木一郎", faction: "無会派" },
];

describe("applyNewsletterVotes", () => {
  it("賛否の分かれた議案だけの号: 表の議案に賛否を付け、全員賛成の文がかかる会期は転記済み", () => {
    const data: VotesData = {
      issues: [
        issue({
          tables: [
            {
              session: "hitachi-r9-1-teirei",
              heading: null,
              kind: "議案等",
              members,
              rows: [
                { label: "議案第2号", marks: "－●" },
                { label: "請願第1号", marks: "－○" },
              ],
            },
          ],
        }),
      ],
    };
    const { sessions } = applyNewsletterVotes([session("hitachi-r9-1-teirei", [1, 2])], data);
    expect(sessions[0].votesTranscribed).toBe(true);
    expect(sessions[0].voteSourceUrl).toBe("https://example.jp/999.pdf");
    expect(sessions[0].bills[0].vote).toBeUndefined();
    expect(sessions[0].bills[1].vote?.marks).toEqual(["－", "●"]);
    expect(sessions[0].bills[1].vote?.sourceLabel).toBe("日立市議会だより第999集 3面「議員の賛否」");
  });

  it("全議案を載せた号: 行が無い議案があれば、その会期は転記済みにしない", () => {
    const data: VotesData = {
      issues: [
        issue({
          format: "all",
          unanimous: null,
          tables: [
            {
              session: "hitachi-r9-1-teirei",
              heading: null,
              kind: "議案",
              members,
              rows: [{ label: "1", marks: "－○" }],
            },
          ],
        }),
      ],
    };
    const result = applyNewsletterVotes([session("hitachi-r9-1-teirei", [1, 2])], data);
    expect(result.sessions[0].votesTranscribed).toBe(false);
    expect(result.missingInFullTables).toEqual(["hitachi-r9-1-teirei 議案第2号"]);
    expect(result.sessions[0].votesNote).toBe(VOTES_NOT_YET_NOTE);
  });

  it("「全員が賛成」の文がかからない会期は、理由を注記にする", () => {
    const data: VotesData = {
      issues: [issue({ notCovered: [{ session: "hitachi-r9-1-rinji", reason: "表は定例会だけが対象" }] })],
    };
    const result = applyNewsletterVotes([session("hitachi-r9-1-rinji", [1])], data);
    expect(result.sessions[0].votesTranscribed).toBe(false);
    expect(result.sessions[0].votesNote).toBe("議員ごとの賛否は、まだ載せていません（表は定例会だけが対象）");
    expect(notYetNote(session("hitachi-r9-2-rinji", [1]), data)).toBe(VOTES_NOT_YET_NOTE);
  });

  it("会議録で全員賛成を確かめた会期は転記済みにし、出典を会議録にする", () => {
    const data: VotesData = {
      issues: [
        issue({
          unanimousByMinutes: [
            { session: "hitachi-r9-1-rinji", minutesUrl: "https://example.jp/minutes", quote: "賛成全員であります。" },
          ],
        }),
      ],
    };
    const result = applyNewsletterVotes([session("hitachi-r9-1-rinji", [1])], data);
    expect(result.sessions[0].votesTranscribed).toBe(true);
    expect(result.sessions[0].voteSourceUrl).toBe("https://example.jp/minutes");
    expect(result.sessions[0].votesNote).toBeUndefined();
  });

  it("会期に無い番号・2回出てくる番号はエラー", () => {
    const table = (rows: { label: string; marks: string }[]) => ({
      issues: [
        issue({
          tables: [{ session: "hitachi-r9-1-teirei", heading: null, kind: "議案" as const, members, rows }],
        }),
      ],
    });
    expect(() =>
      applyNewsletterVotes([session("hitachi-r9-1-teirei", [1])], table([{ label: "5", marks: "－●" }]))
    ).toThrow(/議案第5号がありません/);
    expect(() =>
      applyNewsletterVotes(
        [session("hitachi-r9-1-teirei", [1])],
        table([
          { label: "1", marks: "－●" },
          { label: "議案第1号", marks: "－●" },
        ])
      )
    ).toThrow(/2回/);
  });
});
