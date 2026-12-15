import { describe, expect, it } from "vitest";
// 画面が使う PAST_TERMS は日立市の前の3つの任期（hitachi-member-terms.ts）。下の「PAST_TERMS（日立市）」で確かめる。
// 形と関数は市に依らないので、笠間市のデータ（KASAMA_PAST_TERMS）でも確かめ続ける
import { HITACHI_MEMBER_PROFILES } from "./hitachi-member-profiles";
import {
  type CouncilTerm,
  committeesOf,
  findTermMember,
  KASAMA_PAST_TERMS as PAST_TERMS,
  PAST_TERMS as SHOWN_PAST_TERMS,
  seatOn,
} from "./member-terms";

const getPastTerm = (id: string) => PAST_TERMS.find((t) => t.id === id) ?? null;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** 期の途中の議席の変更で、その日にいる議員の議席が重ならないか */
function seatClashes(term: CouncilTerm): string[] {
  const clashes: string[] = [];
  const dates = new Set(
    term.members.flatMap((m) => m.seatChanges.map((c) => c.date))
  );
  for (const date of dates) {
    const present = term.members.filter((m) => {
      if (m.joined && date < m.joined.seatAssignedOn) return false;
      if (m.left?.date && m.left.date < date) return false;
      if (m.left && !m.left.date) return false;
      return true;
    });
    const seats = present
      .map((m) => seatOn(m, date))
      .filter((s): s is number => s !== null);
    if (new Set(seats).size !== seats.length) clashes.push(date);
  }
  return clashes;
}

describe("PAST_TERMS（日立市）", () => {
  const byId = (id: string) => {
    const term = SHOWN_PAST_TERMS.find((t) => t.id === id);
    if (!term) throw new Error(`${id} が無い`);
    return term;
  };

  it("平成23年5月からの3つの任期が古い順に並び、どれも定数28で28人から始まる", () => {
    expect(SHOWN_PAST_TERMS.map((t) => t.id)).toEqual([
      "2011-05",
      "2015-05",
      "2019-05",
    ]);
    for (let i = 1; i < SHOWN_PAST_TERMS.length; i++) {
      expect(
        SHOWN_PAST_TERMS[i].startsOn > SHOWN_PAST_TERMS[i - 1].endsOn
      ).toBe(true);
    }
    for (const term of SHOWN_PAST_TERMS) {
      expect(term.seats).toBe(28);
      expect(term.members.filter((m) => m.initialSeat !== null)).toHaveLength(
        28
      );
      // 補欠選挙の記録は無い
      expect(term.members.filter((m) => m.joined)).toEqual([]);
    }
  });

  it("日付は ISO 形式で任期の中。議席の変更は議長の選挙の日（本議席の指定の日）以降", () => {
    for (const term of SHOWN_PAST_TERMS) {
      for (const d of [term.startsOn, term.endsOn, term.firstSittingOn]) {
        expect(d).toMatch(ISO_DATE);
      }
      expect(term.electionOn).toMatch(ISO_DATE);
      for (const m of term.members) {
        for (const c of m.seatChanges) {
          expect(c.date >= term.firstSittingOn).toBe(true);
          expect(c.date <= term.endsOn).toBe(true);
        }
        if (m.left?.date) expect(m.left.date <= term.endsOn).toBe(true);
      }
    }
  });

  it("議席は1〜28で重ならず、議席の変更の後も重ならない", () => {
    for (const term of SHOWN_PAST_TERMS) {
      const seats = term.members.map((m) => m.initialSeat);
      expect(new Set(seats).size).toBe(seats.length);
      for (const m of term.members) {
        for (const s of [m.initialSeat, ...m.seatChanges.map((c) => c.seat)]) {
          expect(s).toBeGreaterThanOrEqual(1);
          expect(s).toBeLessThanOrEqual(28);
        }
      }
      expect(seatClashes(term), term.id).toEqual([]);
    }
  });

  it("key は空白なしのフルネーム。ふりがなは公式資料に無いのですべて null", () => {
    for (const term of SHOWN_PAST_TERMS) {
      for (const m of term.members) {
        expect(m.key).toBe(m.fullName.replace(/\s+/g, ""));
        expect(m.fullName).toMatch(/^\S+ \S+$/);
        expect(m.reading).toBeNull();
      }
    }
  });

  it("今の議員と同じ人は、今の名簿と同じ字体の key でつながる", () => {
    const pastKeys = new Set(
      SHOWN_PAST_TERMS.flatMap((t) => t.members.map((m) => m.key))
    );
    const continuing = Object.keys(HITACHI_MEMBER_PROFILES).filter((key) =>
      pastKeys.has(key)
    );
    expect(continuing.sort()).toEqual(
      [
        "下山田幹子",
        "三代勝也",
        "今野幸樹",
        "伊藤智毅",
        "佐藤三夫",
        "助川悟",
        "吉田修一",
        "堀江紀和",
        "小林真美子",
        "永山堯康",
        "添田絹代",
        "白石敦",
        "粕谷圭",
        "篠田砂江子",
        "蛭田三雄",
        "藤森結花",
        "豊田茂",
        "飛田謙一",
      ].sort()
    );
  });

  it("議会だよりの賛否の表と同じ字体（髙安博明）", () => {
    const keys = new Set(
      SHOWN_PAST_TERMS.flatMap((t) => t.members.map((m) => m.key))
    );
    expect(keys.has("髙安博明")).toBe(true);
    expect(keys.has("高安博明")).toBe(false);
  });

  it("委員会の名簿は、その期の議員だけで、1人が常任委員会に2つ入っていない", () => {
    const standing = /^(総務産業|教育福祉|環境建設)委員会$/;
    for (const term of SHOWN_PAST_TERMS) {
      const keys = new Set(term.members.map((m) => m.key));
      expect(term.committeeSelections).toHaveLength(2);
      for (const sel of term.committeeSelections) {
        const standingNames: string[] = [];
        for (const c of sel.committees) {
          const names = [c.chair, c.viceChair, ...c.members].filter(
            (n): n is string => n !== null
          );
          for (const n of names)
            expect(keys.has(n), `${term.id} ${n}`).toBe(true);
          expect(new Set(names).size).toBe(names.length);
          if (standing.test(c.name)) standingNames.push(...names);
        }
        expect(new Set(standingNames).size, sel.label).toBe(
          standingNames.length
        );
      }
    }
  });

  it("任期の途中の退任は4人（逝去2人・辞職2人）で、出典がある", () => {
    const left = SHOWN_PAST_TERMS.flatMap((t) =>
      t.members
        .filter((m) => m.left)
        .map((m) => [t.id, m.key, m.left?.date] as const)
    );
    expect(left).toEqual([
      ["2015-05", "髙安博明", "2018-10-31"],
      ["2015-05", "内山英信", "2017-11-05"],
      ["2019-05", "瀬谷幸伸", "2022-10-11"],
      ["2019-05", "茅根茂彦", "2021-05-06"],
    ]);
    for (const term of SHOWN_PAST_TERMS) {
      expect(term.sources.length).toBeGreaterThan(0);
      for (const m of term.members) {
        if (m.left) expect(m.left.sources.length).toBeGreaterThan(0);
        for (const r of m.roles) expect(r.sources.length).toBeGreaterThan(0);
        for (const a of m.affiliations)
          expect(a.source.length).toBeGreaterThan(0);
      }
    }
  });

  it("議席の変更を日付で当てる（平成29年6月22日の変更）", () => {
    const okabe = findTermMember(byId("2015-05"), "岡部光雄");
    if (!okabe) throw new Error("岡部光雄が無い");
    expect(seatOn(okabe, "2015-05-14")).toBe(16);
    expect(seatOn(okabe, "2015-05-18")).toBe(6);
    expect(seatOn(okabe, "2017-06-22")).toBe(14);
  });

  it("委員会の所属（令和3年5月18日の選任）", () => {
    expect(
      committeesOf(byId("2019-05"), "三代勝也").map((a) => [
        a.asOf,
        a.committee,
        a.position,
      ])
    ).toEqual([
      ["令和元年5月17日の選任", "環境建設委員会", "委員長"],
      ["令和3年5月18日の選任", "議会運営委員会", "副委員長"],
      ["令和3年5月18日の選任", "環境建設委員会", "委員長"],
    ]);
  });
});

describe("PAST_TERMS（笠間市のデータで形と関数を確かめる）", () => {
  it("5つの期が古い順に並び、任期が重ならない", () => {
    expect(PAST_TERMS.map((t) => t.id)).toEqual([
      "2006-03",
      "2006-12",
      "2010-12",
      "2014-12",
      "2018-12",
    ]);
    for (let i = 1; i < PAST_TERMS.length; i++) {
      expect(PAST_TERMS[i].startsOn > PAST_TERMS[i - 1].endsOn).toBe(true);
    }
  });

  it("日付はすべて ISO 形式で、任期の中に収まる", () => {
    for (const term of PAST_TERMS) {
      for (const d of [term.startsOn, term.endsOn, term.firstSittingOn]) {
        expect(d).toMatch(ISO_DATE);
      }
      expect(term.firstSittingOn >= term.startsOn).toBe(true);
      expect(term.firstSittingOn <= term.endsOn).toBe(true);
      for (const m of term.members) {
        for (const c of m.seatChanges) {
          expect(c.date).toMatch(ISO_DATE);
          expect(c.date > term.firstSittingOn).toBe(true);
          expect(c.date <= term.endsOn).toBe(true);
        }
        if (m.left?.date) {
          expect(m.left.date).toMatch(ISO_DATE);
          expect(m.left.date <= term.endsOn).toBe(true);
        }
      }
    }
  });

  it("定数が無い期・選挙が無い期は、その理由を書いている", () => {
    for (const term of PAST_TERMS) {
      expect(term.seatsNote.length).toBeGreaterThan(0);
      expect(term.electionNote.length).toBeGreaterThan(0);
      if (term.electionOn) expect(term.electionOn).toMatch(ISO_DATE);
    }
    expect(getPastTerm("2006-03")?.seats).toBeNull();
    expect(getPastTerm("2006-03")?.electionOn).toBeNull();
  });

  it.each(
    PAST_TERMS.map((t) => [t.id, t] as const)
  )("%s: 期の初めの議席に重複が無い", (_id, term) => {
    const seats = term.members
      .map((m) => m.initialSeat)
      .filter((s): s is number => s !== null);
    expect(new Set(seats).size).toBe(seats.length);
  });

  it.each(
    PAST_TERMS.filter((t) => t.seats !== null).map((t) => [t.id, t] as const)
  )("%s: 期の初めの人数が定数以下、議席は定数の範囲", (_id, term) => {
    const initial = term.members.filter((m) => m.initialSeat !== null);
    expect(initial.length).toBeLessThanOrEqual(term.seats as number);
    for (const m of term.members) {
      const seats = [
        m.initialSeat,
        m.joined?.seat ?? null,
        ...m.seatChanges.map((c) => c.seat),
      ].filter((s): s is number => s !== null);
      for (const s of seats) {
        expect(s).toBeGreaterThanOrEqual(1);
        expect(s).toBeLessThanOrEqual(term.seats as number);
      }
    }
  });

  it("期の途中で就任した人は期の初めの議席が null で、就任時の議席を持つ", () => {
    for (const term of PAST_TERMS) {
      for (const m of term.members) {
        if (m.initialSeat === null) {
          expect(m.joined).not.toBeNull();
          expect(m.joined?.seatAssignedOn).toMatch(ISO_DATE);
        } else {
          expect(m.joined).toBeNull();
        }
      }
    }
  });

  it("同じ期に同じ key の議員は1人だけ", () => {
    for (const term of PAST_TERMS) {
      const keys = term.members.map((m) => m.key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("key に空白が無く、fullName から空白を除いたものと一致する", () => {
    for (const term of PAST_TERMS) {
      for (const m of term.members) {
        expect(m.key).not.toMatch(/\s/);
        expect(m.key).toBe(m.fullName.replace(/\s+/g, ""));
        // 姓と名の間に半角空白がちょうど1つ
        expect(m.fullName).toMatch(/^\S+ \S+$/);
        if (m.reading !== null) {
          expect(m.reading).toMatch(/^\S+ \S+$/);
          expect(m.readingSource).not.toBeNull();
        }
      }
    }
  });

  it("賛否データと同じ字体にそろえている（石﨑勝三・髙野聖也）", () => {
    const keys = new Set(
      PAST_TERMS.flatMap((t) => t.members.map((m) => m.key))
    );
    expect(keys.has("石﨑勝三")).toBe(true);
    expect(keys.has("石崎勝三")).toBe(false);
    expect(keys.has("髙野聖也")).toBe(true);
    expect(keys.has("高野聖也")).toBe(false);
  });

  it("委員会の名簿に載っている名前は、すべてその期の議員", () => {
    for (const term of PAST_TERMS) {
      const keys = new Set(term.members.map((m) => m.key));
      for (const sel of term.committeeSelections) {
        expect(sel.date).toMatch(ISO_DATE);
        expect(sel.sources.length).toBeGreaterThan(0);
        for (const c of sel.committees) {
          const names = [c.chair, c.viceChair, ...c.members].filter(
            (n): n is string => n !== null
          );
          for (const n of names)
            expect(keys.has(n), `${term.id} ${n}`).toBe(true);
          // 同じ委員会に同じ人が2回出てこない
          expect(new Set(names).size).toBe(names.length);
        }
      }
    }
  });

  it("選任・改選では、1人が常任委員会に2つ以上入っていない", () => {
    const standing =
      /^(総務|文教厚生|産業経済|土木建設|総務産業|教育福祉|建設土木)委員会$/;
    for (const term of PAST_TERMS) {
      for (const sel of term.committeeSelections) {
        if (sel.kind === "補充") continue;
        const names = sel.committees
          .filter((c) => standing.test(c.name))
          .flatMap((c) =>
            [c.chair, c.viceChair, ...c.members].filter(
              (n): n is string => n !== null
            )
          );
        expect(new Set(names).size, `${term.id} ${sel.label}`).toBe(
          names.length
        );
      }
    }
  });

  it("出入りと役職には出典がある", () => {
    for (const term of PAST_TERMS) {
      expect(term.sources.length).toBeGreaterThan(0);
      for (const m of term.members) {
        if (m.joined) expect(m.joined.sources.length).toBeGreaterThan(0);
        if (m.left) expect(m.left.sources.length).toBeGreaterThan(0);
        for (const r of m.roles) expect(r.sources.length).toBeGreaterThan(0);
        for (const a of m.affiliations)
          expect(a.source.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("committeesOf", () => {
  it("選任・改選ごとの所属と委員長・副委員長を返す", () => {
    const term = getPastTerm("2014-12");
    if (!term) throw new Error("2014-12 が無い");
    expect(
      committeesOf(term, "飯田正憲").map((a) => [
        a.asOf,
        a.committee,
        a.position,
      ])
    ).toEqual([
      ["平成26年12月25日の選任", "総務産業委員会", "委員長"],
      ["平成28年12月15日の改選", "建設土木委員会", "委員"],
      ["平成28年12月15日の改選", "議会運営委員会", "委員長"],
    ]);
  });

  it("名簿に無い人は空", () => {
    const term = getPastTerm("2018-12");
    if (!term) throw new Error("2018-12 が無い");
    expect(committeesOf(term, "存在しない議員")).toEqual([]);
  });
});

describe("seatOn", () => {
  it("議席の変更を日付で当てる", () => {
    const term = getPastTerm("2018-12");
    const ishimatsu = term && findTermMember(term, "石松俊雄");
    if (!ishimatsu) throw new Error("石松俊雄が無い");
    expect(seatOn(ishimatsu, "2020-12-15")).toBe(16);
    expect(seatOn(ishimatsu, "2020-12-16")).toBe(22);
  });

  it("期の途中で就任した人は指定された議席から始まる", () => {
    const term = getPastTerm("2018-12");
    const takano = term && findTermMember(term, "髙野聖也");
    if (!takano) throw new Error("髙野聖也が無い");
    expect(seatOn(takano, "2022-06-02")).toBe(1);
  });
});

describe("期の途中の議席の変更で、同じ日に同じ議席の人が2人いない", () => {
  it.each(PAST_TERMS.map((t) => [t.id, t] as const))("%s", (_id, term) => {
    const dates = new Set(
      term.members.flatMap((m) => m.seatChanges.map((c) => c.date))
    );
    for (const date of dates) {
      const present = term.members.filter((m) => {
        if (m.joined && date < m.joined.seatAssignedOn) return false;
        if (m.left?.date && m.left.date < date) return false;
        if (m.left && !m.left.date) {
          // 退任の日が不明な人は、退任を報告した会議より後の変更では数えない
          return false;
        }
        return true;
      });
      const seats = present
        .map((m) => seatOn(m, date))
        .filter((s): s is number => s !== null);
      expect(new Set(seats).size, `${term.id} ${date}`).toBe(seats.length);
    }
  });
});
