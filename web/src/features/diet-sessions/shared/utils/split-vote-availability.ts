import { SPLIT_VOTE_RECORDS_FROM } from "@/features/council-terms/shared/utils/term-overview";

/**
 * 平成29年までの会期の「賛否が分かれた案件」に添える断り書き。
 * この時期は議会だよりに「議員の賛否」の表が無く（第204集・平成30年第1回定例会の分から）、
 * 本会議の採決も起立で、会議録には「起立全員」「起立多数」とだけ記されている
 * （平成26〜29年の最終日の会議録で確かめた、2026-12-16）
 */
export const SPLIT_VOTES_UNAVAILABLE_NOTE =
  "この時期は議員ごとの賛否が公表されていないため、賛否が分かれたかどうかは数えていません。議会だよりの「議員の賛否」は第204集（平成30年第1回定例会の分）からです。それより前の本会議の採決は起立によるもので、会議録にも「起立多数」などとだけ記されています。";

/** 議員ごとの賛否の記録が始まる前（平成29年まで）の会期か。start_date は "2017-12-05" の形 */
export function isBeforeSplitVoteRecords(startDate: string): boolean {
  return startDate < SPLIT_VOTE_RECORDS_FROM;
}
