import type {
  GeneralQuestionRecord,
  QuestionOutlineItem,
} from "@mirai-gikai/shared/council/types";
import { compactMemberName, matchKeyOfMemberName } from "./group-questions";

/** 議員ページへリンクしてよいか判定するための情報 */
export interface MemberLinkContext {
  /** 議員ページがある議員のキー（空白なしのフルネーム） */
  memberNames: ReadonlySet<string>;
}

/**
 * 記録の氏名が指す議員のページがあれば、そのキー（空白なしのフルネーム）を返す。
 * 名字だけでは同じ名字の別人（田村幸子・田村泰之）を見分けられないため、フルネームで照合する
 */
export function resolveMemberPageKey(
  person: { name: string },
  context: MemberLinkContext
): string | null {
  const key = compactMemberName(person.name);
  if (context.memberNames.has(key)) return key;
  // 資料による字体の違い（髙安／高安など）は同じ人とみなし、議員ページのキーを返す
  const matchKey = matchKeyOfMemberName(person.name);
  for (const name of context.memberNames) {
    if (matchKeyOfMemberName(name) === matchKey) return name;
  }
  return null;
}

/**
 * 公式ページの質問事項と項目数が一致する要旨だけを返す。
 * 一致しない要旨（PDFの区切りが違う）は項目に紐付けず、別枠で出す
 */
export function alignOutlineWithItems(
  record: Pick<GeneralQuestionRecord, "items" | "outline">
): QuestionOutlineItem[] | null {
  return record.outline && record.outline.length === record.items.length
    ? record.outline
    : null;
}
