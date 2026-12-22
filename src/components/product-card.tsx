"use client";

import Link from "next/link";
import { useRef, useState, ViewTransition } from "react";
import { CloseIcon, PlusIcon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Price } from "@/components/price";
import { SaveButton } from "@/components/save-button";
import { useAddToBag } from "@/components/use-add-to-bag";
import type { Product } from "@/data/products";
import { rememberPhoto } from "@/lib/photo-handoff";

type ProductCardProps = {
  product: Product;
  sizes: string;
  /** Lets the photo grow into the product page. Only one card per page may use a given product's name. */
  morph?: boolean;
  priority?: boolean;
  /** Heading level: right under the page title, or inside a titled section. */
  heading?: "h2" | "h3";
};

export function ProductCard({
  product,
  sizes,
  morph = false,
  priority = false,
  heading: Heading = "h3",
}: ProductCardProps) {
  const frame = useRef<HTMLDivElement>(null);
  const [isPicking, setIsPicking] = useState(false);
  const addToBag = useAddToBag();
  const href = `/product/${product.slug}/`;
  const hasOneSize = product.sizes.length === 1;

  const photo = (
    <div ref={frame} className="absolute inset-0">
      <Photo
        shot={product.shots[0]}
        ratio="3:4"
        sizes={sizes}
        alt={`${product.name} in ${product.colour.name.toLowerCase()}`}
        priority={priority}
      />
    </div>
  );

  const pick = (size: string) => {
    addToBag(product, size, frame.current);
    setIsPicking(false);
  };

  return (
    <article
      className="group/card relative"
      onClickCapture={() => rememberPhoto(product.slug, frame.current?.querySelector("img"))}
    >
      <div className="relative aspect-3/4 overflow-hidden">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          {morph ? (
            <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
              {photo}
            </ViewTransition>
          ) : (
            photo
          )}
          <div className="absolute inset-0 hidden transition-[clip-path] duration-700 ease-cut [clip-path:inset(100%_0_0_0)] group-hover/card:[clip-path:inset(0)] [@media(hover:hover)]:block">
            <Photo shot={product.shots[1]} ratio="3:4" sizes={sizes} alt="" />
          </div>
        </Link>

        <SaveButton product={product} className="absolute top-1 right-1" />

        <button
          type="button"
          aria-expanded={hasOneSize ? undefined : isPicking}
          aria-label={
            isPicking ? "Close sizes" : hasOneSize ? `Add ${product.name} to bag` : `Choose a size for ${product.name}`
          }
          onClick={() => (hasOneSize ? pick(product.sizes[0]) : setIsPicking(!isPicking))}
          className="absolute right-3 bottom-3 z-10 grid size-11 place-items-center rounded-full bg-white transition duration-300 hover:bg-chalk focus-visible:opacity-100 [@media(hover:hover)]:not-group-hover/card:not-aria-expanded:opacity-0"
        >
          {isPicking ? <CloseIcon /> : <PlusIcon />}
        </button>

        <div
          inert={!isPicking}
          onKeyDown={(event) => event.key === "Escape" && setIsPicking(false)}
          className={`absolute inset-x-0 bottom-0 bg-white p-4 pr-16 transition-[clip-path] duration-500 ease-cut ${
            isPicking ? "[clip-path:inset(0)]" : "[clip-path:inset(100%_0_0_0)]"
          }`}
        >
          <ul className="flex flex-wrap gap-1" aria-label="Sizes">
            {product.sizes.map((size) => (
              <li key={size}>
                <button
                  type="button"
                  disabled={product.soldOut?.includes(size)}
                  onClick={() => pick(size)}
                  aria-label={`Add size ${size}`}
                  className="h-9 min-w-9 rounded-full px-2 text-sm font-semibold hover:bg-oxblood hover:text-white disabled:pointer-events-none disabled:text-oxblood/40 disabled:line-through"
                >
                  {size}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link href={href} className="mt-3 block">
        <Heading className={`cut cut-label cut-${product.fit ?? "regular"}`}>{product.name}</Heading>
        <Price product={product} className="mt-1.5" />
      </Link>
    </article>
  );
}
