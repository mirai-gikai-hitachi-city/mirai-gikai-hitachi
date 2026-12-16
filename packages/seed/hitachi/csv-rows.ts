/**
 * 日立市議会の議案データを、seed:csv が読む CSV の行へ変換する（純粋関数）。
 * 実際の書き出しは build-csv.ts が行う。
 * 議案の振り分け（タグ）は笠間市版と同じ決まりを使う（kasama/csv-rows.ts）
 */
import { buildBillSourceSection } from "@mirai-gikai/shared/council/bill-source-section";
import { categorizeBill, type KasamaCategory, type KasamaTag, tagsOfBill } from "../kasama/csv-rows";
import { uuidv5 } from "../tagawa/uuidv5";
import {
  type HitachiBill,
  type HitachiSession,
  PENDING_RESULT_LABELS,
  REJECTED_RESULT_LABELS,
  type VoteMark,
} from "./types";
import { VOTES_NOT_YET_NOTE } from "./votes";

/** 日立市版のシードID専用の名前空間。変えると /bills/{id} の URL がすべて変わる */
const HITACHI_SEED_NAMESPACE = "3c9b6f2e-81d4-4e6a-b7f0-5a2d9e1c4b68";

export function seedId(name: string): string {
  return uuidv5(HITACHI_SEED_NAMESPACE, name);
}

const CATEGORY_THUMBNAIL: Record<KasamaCategory, string> = {
  予算: "/img/bill-thumbnails/budget.webp",
  決算: "/img/bill-thumbnails/settlement.webp",
  条例: "/img/bill-thumbnails/ordinance.webp",
  人事: "/img/bill-thumbnails/personnel.webp",
  指定管理者: "/img/bill-thumbnails/property.webp",
  "契約・工事": "/img/bill-thumbnails/contract.webp",
  "請願・陳情": "/img/bill-thumbnails/petition.webp",
  "意見書・決議": "/img/bill-thumbnails/opinion.webp",
  市道: "/img/bill-thumbnails/contract.webp",
  損害賠償: "/img/bill-thumbnails/other.webp",
  その他: "/img/bill-thumbnails/other.webp",
};

/** トップページのタグ別セクションに出すもの（小さいほど上） */
const FEATURED_TAGS: Partial<Record<KasamaTag, { priority: number; description: string }>> = {
  予算: { priority: 1, description: "市のお金の使いみちを決める予算案" },
  条例: { priority: 2, description: "市民生活に関わるルールを定める条例案" },
};

/** 議会だよりの記号 → member_votes の値（除斥と議長は「採決に加わらず」） */
const VOTE_VALUE: Record<VoteMark, "yes" | "no" | "absent" | "not_voting"> = {
  "○": "yes",
  "●": "no",
  欠: "absent",
  除: "not_voting",
  "－": "not_voting",
};

export { VOTES_NOT_YET_NOTE };

/** bills.member_votes の中身 */
export function buildMemberVotes(session: HitachiSession, bill: HitachiBill) {
  if (bill.vote) {
    const { vote } = bill;
    if (vote.marks.length !== vote.members.length) {
      throw new Error(`${session.slug} ${bill.billNumberLabel}: 賛否の数が議員数と違います`);
    }
    return {
      imageUrl: vote.sourceUrl,
      sourceUrl: vote.sourceUrl,
      notes: [`出典は${vote.sourceLabel}`, ...vote.notes],
      // 会派は表の見出しのとおり（無会派の議員は「無会派」）
      entries: vote.members.map((member, index) => ({
        name: member.name,
        faction: member.faction,
        vote: VOTE_VALUE[vote.marks[index]],
      })),
    };
  }
  if (!session.votesTranscribed) {
    // entries が空なので web は議員別の表を出さず、全会一致とも表示しない
    return {
      imageUrl: session.voteSourceUrl ?? session.sourceUrl,
      sourceUrl: session.voteSourceUrl ?? session.sourceUrl,
      notes: [session.votesNote ?? VOTES_NOT_YET_NOTE],
      entries: [],
    };
  }
  // 転記した会期で表に載っていない議案は、議会だよりで「全員が賛成」とされたもの（web は「異議なく議決」）
  return null;
}

/**
 * 平成26〜29年の議決結果に添える注意書き。この時期の議会だよりには議案ごとの結果が無く
 * （「いずれも原案のとおり認めました」とだけある）、本会議録の採決から読み取ったため
 */
export const RESULT_FROM_MINUTES_NOTE =
  "本会議の会議録の採決から読み取った結果です。この時期の議会だよりには議案ごとの結果が載っていません";

export function buildBillContent(session: HitachiSession, bill: HitachiBill): string {
  const pending = PENDING_RESULT_LABELS.has(bill.resultLabel);
  return [
    ...(bill.body ? ["## 解説", "", bill.body, ""] : []),
    "## 議案情報",
    "",
    `- **議案番号**: ${bill.billNumberLabel}`,
    `- **件名**: ${bill.title}`,
    `- **会期**: ${session.name}（${session.startDate}〜${session.endDate}）`,
    ...(bill.continuedFrom ? [`- **経過**: ${bill.continuedFrom}で継続審査となり、この会期で議決`] : []),
    `- **議決結果**: ${bill.resultLabel}${session.resultSource === "minutes" ? `（${RESULT_FROM_MINUTES_NOTE}）` : ""}`,
    `- **${pending ? "継続審査とした日" : "議決日"}**: ${bill.decidedOn}`,
    ...(bill.pdfUrl ? [`- **議案の本文**: [PDF](${bill.pdfUrl})（日立市公式ウェブサイト）`] : []),
    ...(bill.titleSource
      ? [`- **番号・件名の出典**: [${bill.titleSource.label}（PDF）](${bill.titleSource.url})（日立市公式ウェブサイト）`]
      : []),
    "",
    ...buildBillSourceSection({
      sessionName: session.name,
      sourceUrl: session.sourceUrl,
      officialPageTitle: session.sourceTitle,
      isOngoing: false,
      descriptionSource: bill.source,
      ...(session.resultSource ? { resultSource: session.resultSource } : {}),
    }),
  ].join("\n");
}

export function buildCsvRows(sessions: readonly HitachiSession[]) {
  const sessionRows: Record<string, unknown>[] = [];
  const billRows: Record<string, unknown>[] = [];
  const contentRows: Record<string, unknown>[] = [];
  const billTagRows: Record<string, unknown>[] = [];
  const tagRows = new Map<KasamaTag, Record<string, unknown>>();

  for (const session of sessions) {
    const sessionId = seedId(`session:${session.slug}`);
    const sessionAt = `${session.startDate}T00:00:00.000Z`;
    sessionRows.push({
      id: sessionId,
      name: session.name,
      start_date: session.startDate,
      end_date: session.endDate,
      created_at: sessionAt,
      updated_at: sessionAt,
      slug: session.slug,
      shugiin_url: session.sourceUrl,
      is_active: false,
    });

    // 議案の本文の PDF（分冊）。議案ごとの PDF がある会期はそちらを使う（jsonb の {label, url} の配列）
    const sessionPdfs = session.attachments
      .filter((a) => /分冊|議案/.test(a.label))
      .map((a) => ({ label: a.label, url: a.url }));

    for (const bill of session.bills) {
      const billId = seedId(`bill:${session.slug}:${bill.billNumberLabel}`);
      const decidedAt = `${bill.decidedOn}T00:00:00.000Z`;
      const category = categorizeBill(bill.title);
      const memberVotes = buildMemberVotes(session, bill);
      const pdfs = bill.pdfUrl ? [{ label: `${bill.billNumberLabel}（PDF）`, url: bill.pdfUrl }] : sessionPdfs;

      billRows.push({
        id: billId,
        name: `${bill.billNumberLabel}　${bill.title}`,
        originating_house: "HR",
        status: PENDING_RESULT_LABELS.has(bill.resultLabel)
          ? "introduced"
          : REJECTED_RESULT_LABELS.has(bill.resultLabel)
            ? "rejected"
            : "enacted",
        status_note: bill.resultLabel,
        submitted_date: bill.decidedOn,
        created_at: decidedAt,
        updated_at: decidedAt,
        thumbnail_url: CATEGORY_THUMBNAIL[category],
        publish_status: "published",
        is_featured: false,
        featured_priority: null,
        share_thumbnail_url: null,
        shugiin_url: session.sourceUrl,
        diet_session_id: sessionId,
        knowledge_source: null,
        use_knowledge_source_in_chat: false,
        explanation_material_urls: pdfs.length > 0 ? JSON.stringify(pdfs) : null,
        member_votes: memberVotes ? JSON.stringify(memberVotes) : null,
        sponsors: null,
      });

      contentRows.push({
        id: seedId(`bill_content:${billId}:normal`),
        bill_id: billId,
        difficulty_level: "normal",
        title: bill.title,
        summary: bill.summary,
        content: buildBillContent(session, bill),
        created_at: decidedAt,
        updated_at: decidedAt,
      });

      for (const tag of tagsOfBill(bill.title)) {
        const tagId = seedId(`tag:${tag}`);
        if (!tagRows.has(tag)) {
          const featured = FEATURED_TAGS[tag];
          tagRows.set(tag, {
            id: tagId,
            label: tag,
            created_at: sessionAt,
            updated_at: sessionAt,
            featured_priority: featured?.priority ?? null,
            description: featured?.description ?? null,
          });
        }
        billTagRows.push({ bill_id: billId, tag_id: tagId, created_at: decidedAt });
      }
    }
  }

  return { sessionRows, billRows, contentRows, billTagRows, tagRows: [...tagRows.values()] };
}
