/**
 * 現職議員の名簿の形と、画面が使う名簿（いまは日立市議会）
 *
 * データは市ごとのファイルに分けている:
 * - hitachi-member-profiles.ts … 日立市議会（画面が使う。出典・注意はこのファイルの冒頭）
 * - kasama-member-profiles.ts … 笠間市議会（かさま議会ノートから引き継いだもの。画面では使わない）
 *
 * キーは賛否データ（bills.member_votes）の氏名と同じ、空白なしのフルネーム。
 * 名字だけだと同じ名字の議員を見分けられないため、フルネームで持つ。
 * MEMBER_PROFILES に載せるのは現職だけ。今期の途中の出入りは MID_TERM_JOINS / DEPARTED_MEMBERS に持つ。
 */

import {
  HITACHI_AFFILIATION_LABEL,
  HITACHI_AFFILIATION_NOTE,
  HITACHI_COMMITTEE_ORDER,
  HITACHI_COUNCIL_SEATS,
  HITACHI_CURRENT_TERM_PRESIDING_OFFICERS,
  HITACHI_DEPARTED_MEMBERS,
  HITACHI_MEMBER_PROFILES,
  HITACHI_MID_TERM_JOINS,
  HITACHI_ROSTER_AS_OF,
  HITACHI_ROSTER_LATER_UPDATES,
  HITACHI_ROSTER_SOURCES,
  HITACHI_VACANT_SEATS,
} from "./hitachi-member-profiles";

export interface MemberProfile {
  /** 議席番号 */
  seat: number;
  /** フルネーム（姓 名、半角スペース区切り） */
  fullName: string;
  /** ふりがな（姓 名、半角スペース区切り） */
  reading: string;
  /** 所属会派（まとめ方に使う名前）。書かれていなければ null */
  faction: string | null;
  /** 党派（名簿の同じ欄に書かれた政党名）。書かれていなければ null */
  party: string | null;
  /**
   * 名簿の会派の欄の書き方そのまま（例: 「無会派（日本共産党）」）。
   * あれば affiliationOf はこれを返す。無ければ party と faction から組み立てる（笠間市の名簿の書き方）
   */
  affiliationAsWritten?: string;
  /** いまの議長・副議長（名簿の表示用）。期間と出典は CURRENT_TERM_PRESIDING_OFFICERS */
  role: string | null;
  /** 名簿の「期別」（当選回数。例: 「3期」）。名簿に無ければ書かない */
  termCount?: string;
  /** 所属委員会（委員長・副委員長はかっこ書き）。名簿の並び順 */
  committees: readonly string[];
  /** 補足（出典で確認できる事実のみ） */
  note?: string;
}

/** 出入りの経緯の出典 */
export interface ChangeSource {
  label: string;
  url?: string;
}

/** 今期の議長・副議長の期間（会議録で確かめたもの） */
export interface PresidingOfficerTerm {
  /** 議員ページのキー（空白なしのフルネーム） */
  memberKey: string;
  role: "議長" | "副議長";
  /** 当選した日（表示用） */
  from: string;
  /** 辞職が許可された日（表示用）。今も務めていれば null */
  to: string | null;
  sources: readonly ChangeSource[];
}

/**
 * 今期の途中で就任した議員（補欠選挙など）。名簿の情報は MEMBER_PROFILES にあり、ここには経緯だけを持つ。
 * 会議録・本人の発信・選挙の結果で確かめた事実だけを書く
 */
export interface MidTermJoin {
  /** MEMBER_PROFILES のキー */
  memberKey: string;
  /** 補欠選挙の投票日（表示用）。就任の日は出典でそろわないため、追える投票日で統一する */
  byElectionDay: string;
  /** 就任の経緯 */
  how: string;
  sources: readonly ChangeSource[];
}

/**
 * 今期の途中で退任した議員。現職ではないので MEMBER_PROFILES には載せない。
 * 議席・会派・役職は在任中の会議録と議会だよりで確かめたもの
 */
export interface DepartedMember {
  fullName: string;
  reading: string;
  /** 退任したときの議席 */
  seat: number;
  faction: string | null;
  party: string | null;
  /** 名簿の会派の欄の書き方そのまま（MemberProfile と同じ） */
  affiliationAsWritten?: string;
  /** 在任中の主な役職 */
  roles: readonly string[];
  /** 退任した日（表示用）。日付がわからなければその旨を書く */
  leftOn: string;
  /** 退任の経緯（出典の言葉どおり） */
  how: string;
  /** その後（公表資料で確かめられること） */
  afterward?: string;
  sources: readonly ChangeSource[];
}

// ---------------------------------------------------------------------------
// 画面が使う名簿（日立市議会）
// ---------------------------------------------------------------------------

/** 公式名簿の時点 */
export const ROSTER_AS_OF = HITACHI_ROSTER_AS_OF;

/** ROSTER_AS_OF の名簿のほかに使った資料（表示の断り書き用） */
export const ROSTER_LATER_UPDATES = HITACHI_ROSTER_LATER_UPDATES;

/** 名簿の時点で欠員の議席（議席番号が分かっているものだけ） */
export const VACANT_SEATS: readonly number[] = HITACHI_VACANT_SEATS;

/** 議員定数 */
export const COUNCIL_SEATS = HITACHI_COUNCIL_SEATS;

/** 公式名簿のページ */
export const ROSTER_SOURCES: readonly { label: string; url: string }[] =
  HITACHI_ROSTER_SOURCES;

/** 会派の欄の呼び方（画面の見出しに使う。例: 「所属会派」） */
export const AFFILIATION_LABEL = HITACHI_AFFILIATION_LABEL;

/** 会派の欄についての断り書き */
export const AFFILIATION_NOTE = HITACHI_AFFILIATION_NOTE;

/** 所属委員会ごとの一覧で委員会を並べる順。無い委員会は末尾に名前順 */
export const COMMITTEE_ORDER: readonly string[] = HITACHI_COMMITTEE_ORDER;

/** 空白なしのフルネーム → 名簿の情報。議席番号の順 */
export const MEMBER_PROFILES: Readonly<Record<string, MemberProfile>> =
  HITACHI_MEMBER_PROFILES;

/** 今期の議長・副議長。就任の順 */
export const CURRENT_TERM_PRESIDING_OFFICERS: readonly PresidingOfficerTerm[] =
  HITACHI_CURRENT_TERM_PRESIDING_OFFICERS;

/** 今期の途中で就任した議員 */
export const MID_TERM_JOINS: readonly MidTermJoin[] = HITACHI_MID_TERM_JOINS;

/** 今期の途中で退任した議員。退任した順 */
export const DEPARTED_MEMBERS: readonly DepartedMember[] =
  HITACHI_DEPARTED_MEMBERS;

// ---------------------------------------------------------------------------
// 名簿を引く関数
// ---------------------------------------------------------------------------

/** 「議長（令和4年12月27日〜令和6年12月13日）」「議長（令和6年12月13日〜）」の形 */
export function formatPresidingOfficerTerm(term: PresidingOfficerTerm): string {
  return `${term.role}（${term.from}〜${term.to ?? ""}）`;
}

/** ある議員の、今期の議長・副議長の期間（無ければ空） */
export function presidingOfficerTermsOf(
  memberKey: string
): PresidingOfficerTerm[] {
  return CURRENT_TERM_PRESIDING_OFFICERS.filter(
    (term) => term.memberKey === memberKey
  );
}

/** 空白を除いた氏名（議員ページのキー） */
export function toMemberKey(name: string): string {
  return name.replace(/\s+/g, "");
}

/** 議員ページのキー（空白なしのフルネーム）から名簿の情報を引く。現職でなければ null */
export function getMemberProfile(key: string): MemberProfile | null {
  return Object.hasOwn(MEMBER_PROFILES, key) ? MEMBER_PROFILES[key] : null;
}

/** 名字（フルネームの空白の前） */
export function familyNameOf(profile: MemberProfile): string {
  return profile.fullName.split(" ")[0];
}

/**
 * 名簿の会派の欄を名簿のとおりの書き方で返す。空なら null。
 * affiliationAsWritten があればそれ（日立市: 「日立市政クラブ」「無会派（日本共産党）」）。
 * 無ければ笠間市の名簿の「党派「所属会派」」の書き方（例: 「自由民主党 会派「自民クラブ」」「公明党」「会派「政研会」」）
 */
export function affiliationOf(
  profile: Pick<MemberProfile, "party" | "faction" | "affiliationAsWritten">
): string | null {
  if (profile.affiliationAsWritten) return profile.affiliationAsWritten;
  const parts = [
    profile.party,
    profile.faction && `会派「${profile.faction}」`,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : null;
}
