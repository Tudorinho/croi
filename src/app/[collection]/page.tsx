import type { Metadata } from "next";
import { Suspense } from "react";
import { Page } from "@/components/page";
import { CollectionView, FilteredCollection } from "@/components/shop/collection-view";
import { collections, getCollection, parseFilters } from "@/lib/catalog";

type Props = { params: Promise<{ collection: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ collection: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, intro } = getCollection((await params).collection)!;
  return { title, description: intro };
}

export default async function CollectionPage({ params }: Props) {
  const { collection: slug } = await params;

  return (
    <Page>
      {/* The query string is only known in the browser; until then the full collection is shown. */}
      <Suspense fallback={<CollectionView slug={slug} filters={parseFilters(new URLSearchParams())} />}>
        <FilteredCollection slug={slug} />
      </Suspense>
    </Page>
  );
}
