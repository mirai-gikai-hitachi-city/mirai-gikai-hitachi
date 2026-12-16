import { describe, expect, it } from "vitest";
import { termForSessionKey } from "../utils/council-terms";
import {
  groupQuestionsBySession,
  questionAnchorId,
} from "../utils/group-questions";
import { HITACHI_GENERAL_QUESTIONS } from "./hitachi-general-questions";
import { HITACHI_DAYORI_QUESTION_SUMMARIES } from "./hitachi-general-questions-dayori";
import { HITACHI_DAYORI_IMAGE_QUESTION_SUMMARIES } from "./hitachi-general-questions-dayori-images";
import { HITACHI_GENERAL_QUESTIONS_H26_H30 } from "./hitachi-general-questions-h26-h30";

const general = HITACHI_GENERAL_QUESTIONS.filter((r) => !r.isRepresentative);
const representative = HITACHI_GENERAL_QUESTIONS.filter(
  (r) => r.isRepresentative
);

describe("日立市の一般質問・会派代表質問のデータ", () => {
  it("平成26年第1回定例会から令和8年第4回定例会までの51会期", () => {
    const sessions = groupQuestionsBySession(HITACHI_GENERAL_QUESTIONS);
    expect(sessions).toHaveLength(51);
    expect(sessions[0].sessionKey).toBe("hitachi-r8-4-teirei");
    expect(sessions[sessions.length - 1].sessionKey).toBe(
      "hitachi-h26-1-teirei"
    );
  });

  it("一般質問501件・会派代表質問48件（うち平成26〜30年は173件・20件）", () => {
    expect(general).toHaveLength(501);
    expect(representative).toHaveLength(48);
    expect(
      HITACHI_GENERAL_QUESTIONS_H26_H30.filter((r) => !r.isRepresentative)
    ).toHaveLength(173);
    expect(
      HITACHI_GENERAL_QUESTIONS_H26_H30.filter((r) => r.isRepresentative)
    ).toHaveLength(20);
  });

  it("会派代表質問は、毎年3月の定例会（改選の年は6月の定例会）にある", () => {
    const sessionKeys = [
      ...new Set(representative.map((r) => r.sessionKey)),
    ].sort();
    expect(sessionKeys).toEqual(
      [
        "hitachi-h26-1-teirei",
        "hitachi-h27-2-teirei",
        "hitachi-h28-1-teirei",
        "hitachi-h29-1-teirei",
        "hitachi-h30-1-teirei",
        "hitachi-r1-2-teirei",
        "hitachi-r2-1-teirei",
        "hitachi-r3-1-teirei",
        "hitachi-r4-1-teirei",
        "hitachi-r5-2-teirei",
        "hitachi-r6-1-teirei",
        "hitachi-r7-1-teirei",
        "hitachi-r8-1-teirei",
      ].sort()
    );
  });

  it("平成26年第1回定例会（録画が無い）は会議録へのリンクがあり、質問事項の出どころが分かる", () => {
    const h26 = HITACHI_GENERAL_QUESTIONS.filter(
      (r) => r.sessionKey === "hitachi-h26-1-teirei"
    );
    expect(h26).toHaveLength(11);
    for (const r of h26) {
      expect(r.videoUrl, r.id).toBeNull();
      expect(r.minutesUrl, r.id).toMatch(
        /^https:\/\/www\.city\.hitachi\.ibaraki\.dbsr\.jp\/index\.php\/\d+\?Template=doc-all-frame&VoiceType=all&DocumentID=\d+$/
      );
      expect(r.itemsSource, r.id).toBe(
        r.isRepresentative ? "dayoriList" : "minutes"
      );
    }
  });

  it("id と、会期ページのアンカーは重ならない", () => {
    const ids = HITACHI_GENERAL_QUESTIONS.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const group of groupQuestionsBySession(HITACHI_GENERAL_QUESTIONS)) {
      const anchors = group.records.map(questionAnchorId);
      expect(new Set(anchors).size, group.sessionKey).toBe(anchors.length);
    }
  });

  it("どの記録も、会期キー・任期・質問日・議員名・質問事項がある", () => {
    for (const r of HITACHI_GENERAL_QUESTIONS) {
      expect(r.sessionKey, r.id).toMatch(
        /^hitachi-(h2[6-9]|h3[01]|r\d+)-\d-teirei$/
      );
      expect(termForSessionKey(r.sessionKey), r.id).not.toBeNull();
      expect(r.questionDate, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.memberName, r.id).toMatch(/^\S+ \S+$/);
      expect(r.memberName.startsWith(r.familyName), r.id).toBe(true);
      expect(r.items.length, r.id).toBeGreaterThan(0);
      // 平成26年第1回定例会だけは録画が無い
      if (r.sessionKey !== "hitachi-h26-1-teirei") {
        expect(r.videoUrl, r.id).toMatch(
          /^https:\/\/hitachi-city\.stream\.jfit\.co\.jp\/\?tpl=play_vod&inquiry_id=\d+$/
        );
      }
    }
  });

  it("一般質問は質問方式と何日目かがあり、会派代表質問は会派名がある", () => {
    for (const r of general) {
      expect(["一問一答", "分割質問", "一括質問"], r.id).toContain(r.format);
      expect(r.dayIndex, r.id).toBeGreaterThan(0);
      expect(r.faction, r.id).toBeNull();
    }
    for (const r of representative) {
      expect(r.faction, r.id).toBeTruthy();
      expect(r.format, r.id).toBeNull();
      expect(r.id, r.id).toContain("-daihyo-");
    }
  });

  it("会派代表質問は、同じ会期の一般質問より前の日", () => {
    for (const r of representative) {
      const sameSession = general.filter((g) => g.sessionKey === r.sessionKey);
      for (const g of sameSession) {
        expect(
          String(r.questionDate) < String(g.questionDate),
          `${r.id} ${g.id}`
        ).toBe(true);
      }
    }
  });

  it("会議録へのリンクは、会議録がまだ公開されていない令和8年第4回定例会を除いて全員にある", () => {
    for (const r of HITACHI_GENERAL_QUESTIONS) {
      if (r.sessionKey === "hitachi-r8-4-teirei") {
        expect(r.minutesUrl, r.id).toBeUndefined();
        continue;
      }
      expect(r.minutesUrl, r.id).toMatch(
        /^https:\/\/www\.city\.hitachi\.ibaraki\.dbsr\.jp\/index\.php\/\d+\?Template=doc-all-frame&VoiceType=all&DocumentID=\d+$/
      );
    }
  });

  it("議会だよりの要約は、ある記録の id に付いている", () => {
    const ids = new Set(HITACHI_GENERAL_QUESTIONS.map((r) => r.id));
    for (const id of Object.keys(HITACHI_DAYORI_QUESTION_SUMMARIES)) {
      expect(ids.has(id), id).toBe(true);
    }
  });

  it("画像から写した議会だよりの問と答は、ある記録に付き、文字から写した分と重ならない", () => {
    const ids = new Set(HITACHI_GENERAL_QUESTIONS.map((r) => r.id));
    const summaries = Object.entries(HITACHI_DAYORI_IMAGE_QUESTION_SUMMARIES);
    // 2026-12-16 時点で304人分（会派代表質問を含む）。第187〜216集・第220集の全員（文字の無い PDF）と、
    // 第217集から後で PDF の文字の並びが崩れて読めなかった14人
    expect(summaries.length).toBe(304);
    const fromTextIssues = summaries.filter(
      ([, s]) => s.issue >= 217 && s.issue !== 220
    );
    expect(fromTextIssues.length).toBe(14);
    for (const [id, summary] of summaries) {
      expect(ids.has(id), id).toBe(true);
      expect(HITACHI_DAYORI_QUESTION_SUMMARIES[id], id).toBeUndefined();
      expect(summary.issue >= 187 && summary.issue <= 240, id).toBe(true);
      expect(summary.url, id).toMatch(
        /^https:\/\/www\.city\.hitachi\.lg\.jp\//
      );
      expect(summary.entries[0]?.kind, id).toBe("問");
      expect(
        summary.entries.some((e) => e.kind === "答"),
        id
      ).toBe(true);
      for (const entry of summary.entries)
        expect(entry.text.trim(), id).not.toBe("");
    }
  });

  it("議会だよりの問と答は、問から始まり、空の文が無い。会派代表質問の分は紙面の頭の説明を持つ", () => {
    const representativeIds = new Set(representative.map((r) => r.id));
    const summaries = Object.entries(HITACHI_DAYORI_QUESTION_SUMMARIES);
    // 第217集〜第240集のうち、PDF から文字を写せた分（2026-12-16 時点で一般質問212人分・会派代表質問20会派分）
    expect(summaries.filter(([id]) => !representativeIds.has(id)).length).toBe(
      212
    );
    expect(summaries.filter(([id]) => representativeIds.has(id)).length).toBe(
      20
    );
    for (const [id, summary] of summaries) {
      if (representativeIds.has(id)) {
        expect(summary.representativeLead, id).toMatch(
          /^各会派[３3]項目(まで)?を選定し、質問と答弁を要約して掲載しています。$/
        );
      } else {
        expect(summary.representativeLead, id).toBeUndefined();
      }
      expect(summary.issue).toBeGreaterThanOrEqual(217);
      expect(summary.issue).toBeLessThanOrEqual(240);
      expect(summary.entries[0]?.kind, id).toBe("問");
      expect(
        summary.entries.some((e) => e.kind === "答"),
        id
      ).toBe(true);
      for (const entry of summary.entries) {
        expect(entry.text, id).toMatch(/[。」）]$/);
      }
    }
  });
});
