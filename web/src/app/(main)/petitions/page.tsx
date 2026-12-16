import type { Metadata } from "next";
import { HitachiPetitionListPage } from "@/features/petitions/server/components/hitachi-petition-list-page";
import { routes } from "@/lib/routes";
import { PAGE_COPY } from "@/lib/seo/page-copy";
import { buildPageShareMetadata } from "@/lib/seo/share-metadata";

// 中身は静的なデータ（市の「請願等審議結果」を写したもの）だけなので、1日ごとに作り直す
export const revalidate = 86400;

export const metadata: Metadata = {
  title: PAGE_COPY.petitions.title,
  description: PAGE_COPY.petitions.description,
  alternates: {
    canonical: routes.petitions(),
  },
  ...buildPageShareMetadata({
    ...PAGE_COPY.petitions,
    path: routes.petitions(),
  }),
};

export default function PetitionsPage() {
  return <HitachiPetitionListPage />;
}
