import { Doors } from "@/components/home/doors";
import { FitHero } from "@/components/home/fit-hero";
import { Looks } from "@/components/home/looks";
import { Rail } from "@/components/home/rail";
import { SplitBomber } from "@/components/home/split-bomber";
import { StyleIndex } from "@/components/home/style-index";
import { Page } from "@/components/page";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function HomePage() {
  // The bomber has a section of its own further down. The rest alternates between departments.
  const latest = products.filter(({ isNew, slug }) => isNew && slug !== "hangar-leather-bomber");
  const queues = (["men", "women", "accessories"] as const).map((name) =>
    latest.filter(({ department }) => department === name),
  );
  const mixed = latest.flatMap((_, index) => queues.flatMap((queue) => queue[index] ?? []));

  return (
    <Page>
      <FitHero />
      <Doors />
      <Rail title="New in" href="/new/" linkLabel="See all">
        {mixed.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 38vw, 68vw" morph />
          </li>
        ))}
      </Rail>
      <SplitBomber />
      <StyleIndex />
      <Looks />
    </Page>
  );
}
