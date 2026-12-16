import { describe, expect, it } from "vitest";
import { buildImageSummaries, checkPerson, type DayoriQaPerson } from "./build-question-dayori-images";

const person = (over: Partial<DayoriQaPerson> = {}): DayoriQaPerson => ({
  recordId: "hitachi-h26-1-teirei-1",
  name: "髙安博明",
  page: 6,
  entries: [
    { kind: "問", speaker: "議員", text: "伺う。" },
    { kind: "答", speaker: "市長", text: "考える。" },
  ],
  ...over,
});

describe("画像から写した議会だよりの問と答", () => {
  it("問から始まり答がある人だけ通す", () => {
    expect(checkPerson(person())).toEqual([]);
    expect(checkPerson(person({ entries: [{ kind: "答", speaker: "市長", text: "考える。" }] }))).toContain(
      "問から始まっていない"
    );
    expect(checkPerson(person({ entries: [{ kind: "問", speaker: "議員", text: "" }, { kind: "問", speaker: "議員", text: "a" }] }))).toEqual(
      expect.arrayContaining(["答が無い", "空の文・印がある"])
    );
  });

  it("記録の id で要約にし、号のページを付ける。記録に無い id・重なりは問題にする", () => {
    const urls = new Map([[187, "https://example.jp/187"]]);
    const ok = buildImageSummaries([{ issue: 187, sessionSlug: "hitachi-h26-1-teirei", people: [person()] }], new Set(["hitachi-h26-1-teirei-1"]), urls);
    expect(ok.problems).toEqual([]);
    expect(ok.summaries["hitachi-h26-1-teirei-1"]).toMatchObject({ issue: 187, page: 6, url: "https://example.jp/187" });

    const bad = buildImageSummaries(
      [{ issue: 187, sessionSlug: "x", people: [person(), person({ recordId: "nai" })] }],
      new Set(["hitachi-h26-1-teirei-1"]),
      urls
    );
    expect(bad.problems).toEqual([expect.stringMatching(/一般質問の記録にありません/)]);
    const dup = buildImageSummaries([{ issue: 187, sessionSlug: "x", people: [person(), person()] }], new Set(["hitachi-h26-1-teirei-1"]), urls);
    expect(dup.problems).toEqual([expect.stringMatching(/2回出てきます/)]);
  });
});
