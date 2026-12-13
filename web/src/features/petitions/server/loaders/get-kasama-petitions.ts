import { getBillsLite } from "@/features/bills/server/loaders/get-bills";
import type { BillWithContentLite } from "@/features/bills/shared/types";
import { COMMITTEE_REFERRALS } from "@/features/committees/shared/data/kasama-committee-referrals";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import {
  buildCommitteesByBillId,
  groupPetitionsByTerm,
  type PetitionTermGroup,
} from "../../shared/utils/kasama-petitions";

/**
 * 請願・陳情の一覧（/petitions）のデータ。公開済みの議案（キャッシュ済み）から
 * 請願・陳情の本体を拾い、任期・会期ごとに分け、付託先の委員会を添える
 */
export async function getKasamaPetitionTermGroups(): Promise<
  PetitionTermGroup<BillWithContentLite>[]
> {
  const [bills, sessions] = await Promise.all([
    getBillsLite(),
    getAllDietSessions(),
  ]);
  return groupPetitionsByTerm(
    bills,
    sessions,
    buildCommitteesByBillId(COMMITTEE_REFERRALS)
  );
}
