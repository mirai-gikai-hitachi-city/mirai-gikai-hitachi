import "server-only";

import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { cache } from "react";
import { getCommitteeMeetingListItems } from "@/features/committees/server/loaders/get-committee-meeting-list-items";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import { getMemberNameSet } from "@/features/members/server/loaders/get-member-vote-data";
import { HITACHI_GENERAL_QUESTIONS } from "../../shared/data/hitachi-general-questions";
import { HITACHI_DAYORI_QUESTION_SUMMARIES } from "../../shared/data/hitachi-general-questions-dayori";
import { HITACHI_DAYORI_IMAGE_QUESTION_SUMMARIES } from "../../shared/data/hitachi-general-questions-dayori-images";
import {
  groupQuestionsBySession,
  type QuestionSessionGroup,
  selectQuestionsForSession,
} from "../../shared/utils/group-questions";
import type { MemberLinkContext } from "../../shared/utils/question-links";
import {
  buildQuestionSearchItems,
  type QuestionSearchItem,
} from "../../shared/utils/question-search";

/** 本会議の一般質問を日ごとに1件で記録している委員会記録の委員会名 */
export const QUESTION_DAY_RECORD_NAME = "本会議（一般質問）";

/**
 * 質問カードから他ページへリンクするための解決表。
 * 静的データ（会期キー・姓・質問日）を、DBのID（会期まとめ・議員ページ・
 * 本会議の記録）に結び付ける
 */
export interface QuestionLinkContext extends MemberLinkContext {
  /** 会期キー（slug） → 会期まとめページのID */
  sessionIdByKey: ReadonlyMap<string, string>;
  /** 質問日 → その日の本会議（一般質問）の記録ID */
  answerRecordIdByDate: ReadonlyMap<string, string>;
}

/**
 * 一般質問・会派代表質問の全記録（日立市。平成26年第1回定例会〜）。
 * 市の公式サイトの表と発言通告一覧、本会議の録画のサイト、会議録から自動生成した記録
 * （packages/seed/hitachi/scrape-questions.ts）に、議会だよりの「問」「答」を写したものがあれば id で合わせる。
 *
 * 笠間市のデータ（general-questions-data.ts など）は消さずに残しているが、日立市版では読み込まない。
 * 笠間市にしかない仕組み（通告の公開が無い時期を会議録・議会だよりで補ったもの、AI による要約、
 * 議会だよりの問と答の題への振り分け）は、日立市では材料が無いので使わない
 */
const ALL_GENERAL_QUESTIONS: readonly GeneralQuestionRecord[] =
  HITACHI_GENERAL_QUESTIONS.map((record) => {
    // 文字のある号（第217集から）は PDF の文字から、画像だけの号（第187〜216集・第220集）は紙面を目で読んで写したもの
    const dayoriSummary =
      HITACHI_DAYORI_QUESTION_SUMMARIES[record.id] ??
      HITACHI_DAYORI_IMAGE_QUESTION_SUMMARIES[record.id];
    return dayoriSummary ? { ...record, dayoriSummary } : record;
  });

/**
 * 一般質問と会派代表質問の全記録（公式サイトから作った静的データ）。
 * 議員ページ・任期のまとめのように、議員ごとに両方を数えたり並べたりするところで使う
 */
export function getAllGeneralQuestions(): readonly GeneralQuestionRecord[] {
  return ALL_GENERAL_QUESTIONS;
}

/**
 * 一般質問だけ（会派代表質問を除く）。
 * 会派代表質問は会派を代表して3月の施政方針に対して行うもので、議員が個人で通告する一般質問とは
 * 性質が違うため、一覧・検索・会期ページは別にしている（/representative-questions）
 */
const ONLY_GENERAL_QUESTIONS: readonly GeneralQuestionRecord[] =
  ALL_GENERAL_QUESTIONS.filter((record) => !record.isRepresentative);

/** 会派代表質問だけ */
const ONLY_REPRESENTATIVE_QUESTIONS: readonly GeneralQuestionRecord[] =
  ALL_GENERAL_QUESTIONS.filter((record) => record.isRepresentative);

/** 静的データは変わらないので、会期ごとのまとまりはモジュール読み込み時に一度だけ作る */
const QUESTION_SESSION_GROUPS: readonly QuestionSessionGroup[] =
  groupQuestionsBySession(ONLY_GENERAL_QUESTIONS);

const REPRESENTATIVE_SESSION_GROUPS: readonly QuestionSessionGroup[] =
  groupQuestionsBySession(ONLY_REPRESENTATIVE_QUESTIONS);

/** 一般質問の検索用データ（静的データなので一度だけ作る。新しい順） */
const QUESTION_SEARCH_ITEMS: readonly QuestionSearchItem[] =
  buildQuestionSearchItems(ONLY_GENERAL_QUESTIONS);

/** 会期ごとの会派代表質問（新しい会期が先頭） */
export function getRepresentativeSessionGroups(): readonly QuestionSessionGroup[] {
  return REPRESENTATIVE_SESSION_GROUPS;
}

/** 特定の会期（slug）の会派代表質問（順番順）。無ければ空配列 */
export function selectRepresentativeQuestionsForSession(
  sessionKey: string | null
): GeneralQuestionRecord[] {
  return selectQuestionsForSession(ONLY_REPRESENTATIVE_QUESTIONS, sessionKey);
}

/** 特定の会期（slug）の一般質問（会派代表質問を除く、順番順）。無ければ空配列 */
export function selectGeneralQuestionsForSession(
  sessionKey: string | null
): GeneralQuestionRecord[] {
  return selectQuestionsForSession(ONLY_GENERAL_QUESTIONS, sessionKey);
}

export function getQuestionSearchItems(): readonly QuestionSearchItem[] {
  return QUESTION_SEARCH_ITEMS;
}

/** 会期ごとの一般質問（会派代表質問を除く。新しい会期が先頭） */
export function getQuestionSessionGroups(): readonly QuestionSessionGroup[] {
  return QUESTION_SESSION_GROUPS;
}

/** 特定の会期（slug）の一般質問の人数（会派代表質問を除く）。会期が無ければ0 */
export function countQuestionsForSession(sessionKey: string | null): number {
  return selectGeneralQuestionsForSession(sessionKey).length;
}

/**
 * リンク解決表を作る。元データはどれもキャッシュ済みだが、1ページ内で
 * 複数のセクションが呼ぶため React cache() でリクエスト内の重複を省く
 */
export const getQuestionLinkContext = cache(
  async (): Promise<QuestionLinkContext> => {
    const [sessions, memberNames, meetings] = await Promise.all([
      getAllDietSessions(),
      getMemberNameSet(),
      getCommitteeMeetingListItems(),
    ]);
    return {
      sessionIdByKey: new Map(
        sessions.flatMap((session) =>
          session.slug ? [[session.slug, session.id] as const] : []
        )
      ),
      memberNames,
      answerRecordIdByDate: new Map(
        meetings
          .filter(
            (meeting) => meeting.committee_name === QUESTION_DAY_RECORD_NAME
          )
          .map((meeting) => [meeting.meeting_date, meeting.id])
      ),
    };
  }
);
