import {
  AFFILIATION_LABEL,
  MEMBER_PROFILES,
} from "../../shared/data/member-profiles";
import {
  groupMembersByFaction,
  NO_FACTION_LABEL,
} from "../../shared/utils/group-members";
import { MemberCard } from "./member-card";
import { MemberListShell } from "./member-list-shell";

/**
 * 会派ごとの議員一覧
 *
 * 名簿の会派の欄ごとにまとめる（日立市は「所属会派」の欄。3人未満の「無会派（グループ名）」は1つずつ別にまとめる）
 */
export function MemberByFactionPage() {
  const groups = groupMembersByFaction(MEMBER_PROFILES);
  const named = groups.filter((group) => group.label !== NO_FACTION_LABEL);
  // 名簿で「無会派（グループ名）」と書かれた議員は会派の数に入れない（日立市議会は3人未満を無会派とする）
  const isUnaffiliated = (label: string) => label.startsWith("無会派");
  const factions = named.filter((group) => !isUnaffiliated(group.label));
  const unaffiliatedCount = named
    .filter((group) => isUnaffiliated(group.label))
    .reduce((sum, group) => sum + group.members.length, 0);

  return (
    <MemberListShell
      view="faction"
      title={`${AFFILIATION_LABEL}ごとの議員`}
      lead={`公式名簿の「${AFFILIATION_LABEL}」の欄ごとにまとめ、人数の多い順に並べています。`}
    >
      <div className="mb-8 rounded-md bg-white px-4 py-3">
        <p className="text-xs text-mirai-text-muted">会派</p>
        <p className="text-lg font-bold text-mirai-text">
          {factions.length}つ
          {unaffiliatedCount > 0 && (
            <span className="ml-2 text-sm font-medium text-mirai-text-muted">
              ほかに無会派{unaffiliatedCount}人
            </span>
          )}
        </p>
        <p className="mt-0.5 text-xs leading-[1.7] text-mirai-text-secondary">
          {named.map((group, index) => (
            // 名前と人数の途中で改行しないよう、1つずつまとめる（改行は区切りの後だけ）
            <span key={group.label} className="inline-block">
              {group.label}
              {group.members.length}人{index < named.length - 1 && "、"}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <section key={group.label} className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-mirai-text">
              {group.label}
              <span className="ml-2 text-sm font-medium text-mirai-text-muted">
                {group.members.length}人
              </span>
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.members.map(({ key, profile }) => (
                <MemberCard key={key} memberKey={key} profile={profile} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </MemberListShell>
  );
}
