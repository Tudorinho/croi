import type { Metadata } from "next";
import Link from "next/link";
import { Rail } from "@/components/home/rail";
import { Page } from "@/components/page";
import { ProductCard } from "@/components/product-card";
import { ProductView } from "@/components/product/product-view";
import { products } from "@/data/products";
import { getCollection, getProduct, getProducts, relatedProducts } from "@/lib/catalog";
import { shotSrc } from "@/lib/photos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug)!;
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [{ url: `${shotSrc(product.shots[0], "1200:630")}&w=1200&fm=jpg&q=80`, width: 1200, height: 630 }],
    },
  };
}

const CARD_SIZES = "(min-width: 64rem) 24vw, (min-width: 40rem) 38vw, 68vw";

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug)!;
  const collection = getCollection(product.department === "accessories" ? "shoes-and-bags" : product.department)!;
  const pairs = getProducts(product.pairs);
  const related = relatedProducts(product, product.pairs, 6);

  return (
    <Page>
      <nav aria-label="Breadcrumb" className="gutter py-4">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link href={`/${collection.slug}/`} className="underline underline-offset-4">
              {collection.title}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/${collection.slug}/?category=${encodeURIComponent(product.category)}`}
              className="underline underline-offset-4"
            >
              {product.category}
            </Link>
          </li>
        </ol>
      </nav>
      <ProductView key={product.slug} product={product} />
      <Rail title="Wear it with">
        {pairs.map((pair) => (
          <li key={pair.slug}>
            <ProductCard product={pair} sizes={CARD_SIZES} morph />
          </li>
        ))}
      </Rail>
      <Rail title="More like this" href={`/${collection.slug}/`} linkLabel="See all">
        {related.map((other) => (
          <li key={other.slug}>
            <ProductCard product={other} sizes={CARD_SIZES} morph />
          </li>
        ))}
      </Rail>
    </Page>
  );
}
