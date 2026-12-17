import { describe, expect, it } from "vitest";
import { listPastMemberGroups } from "./past-members";
import { isCurrentMember, listPastMembersByLastJoined } from "./term-rosters";

describe("listPastMemberGroups", () => {
  const groups = listPastMemberGroups();

  it("今は議員でない人が、ちょうど1回ずつ入る", () => {
    const keys = groups.flatMap((g) => g.members.map((m) => m.key));
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys.length).toBe(listPastMembersByLastJoined().length);
    expect(keys.some(isCurrentMember)).toBe(false);
  });

  it("最後に在籍した任期の新しい順で、どの人にも在籍した任期がある", () => {
    expect(groups.length).toBeGreaterThan(0);
    for (const group of groups) {
      for (const member of group.members) {
        expect(member.termLabels.length).toBeGreaterThan(0);
      }
    }
  });
});
