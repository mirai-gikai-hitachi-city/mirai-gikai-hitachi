import { COUNCIL_TERMS } from "@/features/general-questions/shared/utils/council-terms";
import {
  CURRENT_TERM_ID,
  listMemberTerms,
  listPastMembersByLastJoined,
  TERM_ROSTERS,
} from "./term-rosters";

/** 過去に在籍した議員の1人分（一覧に出す形） */
export interface PastMemberView {
  key: string;
  fullName: string;
  /** 在籍した任期の名前（新しい順） */
  termLabels: string[];
  /** 最後の任期の途中で就任・退任したときの添え書き。無ければ null */
  note: string | null;
}

/** 最後に在籍した任期ごとのまとまり */
export interface PastMemberGroup {
  termId: string;
  heading: string;
  members: PastMemberView[];
}

/** 任期の名前（「令和元〜5年」のような短い名前。無ければ名簿の名前から「の任期」を外したもの） */
function termName(id: string, label: string): string {
  return (
    COUNCIL_TERMS.find((term) => term.id === id)?.shortLabel ??
    label.replace(/の任期$/, "")
  );
}

/**
 * 今は議員でない人を、最後に在籍した任期ごとに（新しい任期から）まとめる。
 * 任期の中の並びは listPastMembersByLastJoined のまま（着任の新しい順・議席の順）
 */
export function listPastMemberGroups(): PastMemberGroup[] {
  const groups = new Map<string, PastMemberGroup>();
  for (const roster of TERM_ROSTERS) {
    groups.set(roster.id, {
      termId: roster.id,
      heading:
        roster.id === CURRENT_TERM_ID
          ? `今の任期（${roster.label.replace(/の任期$/, "")}）の途中で退任した人`
          : `${roster.label.replace(/の任期$/, "")}の任期まで在籍した人`,
      members: [],
    });
  }
  for (const entry of listPastMembersByLastJoined()) {
    const terms = listMemberTerms(entry.key);
    const last = terms[0];
    if (!last) continue;
    const notes = [
      last.member.joinedOn && `補欠選挙で就任：${last.member.joinedOn}`,
      last.member.leftOn && `任期の途中で退任：${last.member.leftOn}`,
    ].filter(Boolean);
    groups.get(last.roster.id)?.members.push({
      key: entry.key,
      fullName: entry.fullName,
      termLabels: terms.map((t) => termName(t.roster.id, t.roster.label)),
      note: notes.length > 0 ? notes.join("／") : null,
    });
  }
  return [...groups.values()].filter((g) => g.members.length > 0);
}
