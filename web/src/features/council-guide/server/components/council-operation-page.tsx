import type { Route } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { isVisibleHref } from "@/config/site-sections";
import { routes } from "@/lib/routes";
import {
  SPECIAL_COMMITTEES,
  STANDING_COMMITTEES,
  STEERING_COMMITTEE,
} from "../../shared/data/council-guide";
import {
  CouncilGuideLayout,
  GUIDE_TEXT,
  SUB_TEXT,
} from "./council-guide-layout";

const REGULAR_SESSION_MONTHS = ["3月", "6月", "9月", "12月"] as const;

/**
 * 会期の中の議事の順（日立市の「市議会の運営」の「会期と議事」の順と説明のまま）。
 * 会派代表質問は、原則として3月の定例会で、市長の施政方針を受けて行う
 */
const SESSION_STEPS = [
  {
    name: "会派代表質問",
    body: "会派を代表して行う質問です。原則として、当初予算を審議する3月の定例会で、市長の施政方針を受けて行います。",
  },
  {
    name: "一般質問",
    body: "議案に関係なく、市政全般について、市長など執行機関の考えや方針を問いただします。",
  },
  {
    name: "議案質疑",
    body: "議案について、はっきりしない点や詳しく知りたい点を、市長などに問いただします。",
  },
  {
    name: "委員会付託",
    body: "議案などを、より慎重に、専門的・能率的に審査するため、担当の常任委員会・特別委員会に任せます。",
  },
  {
    name: "委員会審査",
    body: "担当の議員（委員）が細かく審議し、委員会としての賛否を決めます。",
  },
  {
    name: "委員長報告",
    body: "委員会での採決の結果や、意見・要望をまとめて、本会議で報告します。",
  },
  {
    name: "討論",
    body: "議案などについて、賛成・反対の意見を述べ、賛同を求めます。",
  },
  {
    name: "表決",
    body: "議員が賛否を明らかにします。この結果を「議決」といい、議会の意思決定になります。",
  },
] as const;

/** 図の中の下向きの矢印（箱と箱のあいだ） */
function FlowArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 20"
      className="mx-auto my-1 h-4 w-4 text-primary-accent"
    >
      <path d="M8 0v12" stroke="currentColor" strokeWidth="3" />
      <path d="M2 10l6 9 6-9z" fill="currentColor" />
    </svg>
  );
}

/** 会期の中の議事の順の図（本会議と委員会で色を分ける） */
function SessionStepsDiagram() {
  const inCommittee = new Set<string>(["委員会審査"]);
  return (
    <figure className="mx-auto flex w-full max-w-md flex-col rounded-xl bg-mirai-surface-key px-3 py-4">
      <figcaption className="pb-3 text-center text-sm font-bold text-mirai-text-secondary">
        会期の中の流れ（おおよその順）
      </figcaption>
      {SESSION_STEPS.map((step, index) => (
        <div key={step.name} className="flex flex-col">
          {index > 0 && <FlowArrow />}
          <div
            className={`flex flex-col gap-0.5 rounded-lg border-2 bg-white px-3 py-2 ${inCommittee.has(step.name) ? "border-dashed border-primary-accent" : "border-mirai-border"}`}
          >
            <span className="text-sm font-bold text-mirai-text">
              {step.name}
              <span className="ml-2 text-[11px] font-normal text-mirai-text-secondary">
                {inCommittee.has(step.name) ? "委員会" : "本会議"}
              </span>
            </span>
            <span className="text-xs leading-snug text-mirai-text-secondary">
              {step.body}
            </span>
          </div>
        </div>
      ))}
    </figure>
  );
}

/** 委員会の表（名前・定数・所管） */
function CommitteeTable({
  rows,
}: {
  rows: readonly {
    name: string;
    seats: number;
    scope: string | readonly string[];
  }[];
}) {
  return (
    <ul className="flex flex-col divide-y divide-mirai-border-muted border-y border-mirai-border-muted">
      {rows.map((row) => (
        <li key={row.name} className="flex flex-col gap-1 py-3">
          <span className="text-sm font-bold text-mirai-text">
            {row.name}
            <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
              定数{row.seats}人
            </span>
          </span>
          {typeof row.scope === "string" ? (
            <span className={SUB_TEXT}>{row.scope}</span>
          ) : (
            <ul className={`list-disc pl-5 ${SUB_TEXT}`}>
              {row.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * 「市議会の運営」ページ（/council/operation）。日立市の「市議会の運営」の順
 * （議会（定例会と臨時会）→ 会期と議事 → 会議（本会議・委員会））
 */
export function CouncilOperationPage() {
  const committeesHref = routes.committees();
  return (
    <CouncilGuideLayout
      pageKey="operation"
      lead="市議会はいつ開かれ、会期の中で何が行われるのか。定例会と臨時会、会期の流れ、本会議と委員会についてまとめました。"
    >
      <section className="flex flex-col gap-4">
        <SectionHeading>定例会と臨時会</SectionHeading>
        <p className={GUIDE_TEXT}>
          議会はいつも開かれているのではなく、決まった期間だけ開かれます。
          定期的に開く会議を<strong>定例会</strong>、必要に応じて開く会議を
          <strong>臨時会</strong>といいます。
        </p>
        <div className="grid grid-cols-4 gap-2 text-center">
          {REGULAR_SESSION_MONTHS.map((month) => (
            <div
              key={month}
              className="rounded-lg bg-mirai-surface-key px-2 py-3"
            >
              <span className="block text-lg font-bold text-mirai-text">
                {month}
              </span>
              <span className="text-xs text-mirai-text-secondary">定例会</span>
            </div>
          ))}
          <div className="col-span-4 rounded-lg bg-mirai-surface px-2 py-3">
            <span className="block text-lg font-bold text-mirai-text">
              必要なとき
            </span>
            <span className="text-xs text-mirai-text-secondary">臨時会</span>
          </div>
        </div>
        <p className={SUB_TEXT}>
          日立市の定例会は年4回で、3月・6月・9月・12月に開かれます。
          開会から閉会までの期間を「会期」といいます。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>会期の中の流れ</SectionHeading>
        <p className={GUIDE_TEXT}>
          会期の中の議事は、おおよそ次の順で進みます。
        </p>
        <SessionStepsDiagram />
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <TextLink href={routes.questions() as Route} className="text-sm">
            一般質問を見る
          </TextLink>
          <TextLink
            href={routes.representativeQuestions() as Route}
            className="text-sm"
          >
            会派代表質問を見る
          </TextLink>
          <TextLink href={routes.search() as Route} className="text-sm">
            議案を検索する
          </TextLink>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>本会議</SectionHeading>
        <p className={GUIDE_TEXT}>
          議会は議決機関なので、活動の中心は会議です。なかでも大事なのが本会議と委員会です。
        </p>
        <p className={GUIDE_TEXT}>
          <strong>本会議</strong>
          は、議案などを審議し、議会としての最終的な意思を決める会議です。
          市長などが議案を説明し、議員が質疑や意見を述べたあと、賛成か反対かの表決をします。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeading>委員会</SectionHeading>
        <p className={GUIDE_TEXT}>
          市政は広い範囲にわたるため、あらかじめいくつかの委員会を設け、議案などを専門的に審査します。
          最終的に可否を決めるのは本会議です。委員会には、常任委員会・議会運営委員会・特別委員会があります。
        </p>
        <h3 className="text-base font-bold text-mirai-text">常任委員会</h3>
        <CommitteeTable rows={STANDING_COMMITTEES} />
        <p className={SUB_TEXT}>議長は、先例により常任委員を辞退しています。</p>
        <h3 className="text-base font-bold text-mirai-text">議会運営委員会</h3>
        <CommitteeTable rows={[STEERING_COMMITTEE]} />
        <h3 className="text-base font-bold text-mirai-text">特別委員会</h3>
        <p className={GUIDE_TEXT}>
          特定の事柄を審査・調査するために設ける委員会です。いまは次の5つがあります。
        </p>
        <CommitteeTable rows={SPECIAL_COMMITTEES} />
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {isVisibleHref(committeesHref) && (
            <TextLink href={committeesHref as Route} className="text-sm">
              委員会一覧を見る
            </TextLink>
          )}
          <TextLink
            href={routes.memberByCommittee() as Route}
            className="text-sm"
          >
            委員会ごとの議員を見る
          </TextLink>
        </div>
      </section>
    </CouncilGuideLayout>
  );
}
