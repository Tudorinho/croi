"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/button";
import { ProductCard } from "@/components/product-card";
import { FilterPanel } from "@/components/shop/filter-panel";
import { products } from "@/data/products";
import {
  applyFilters,
  countFilters,
  filtersToQuery,
  getCollection,
  getFilterOptions,
  parseFilters,
  toggleFilter,
  type Filters,
} from "@/lib/catalog";

/**
 * The address bar is the source of truth, but it reaches React a moment late.
 * The local copy makes a tapped filter respond at once.
 */
export function FilteredCollection({ slug }: { slug: string }) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const [seen, setSeen] = useState(query);
  const [current, setCurrent] = useState(query);
  if (query !== seen) {
    setSeen(query);
    setCurrent(query);
  }

  const update = (filters: Filters) => {
    const next = filtersToQuery(filters);
    setCurrent(next.slice(1));
    window.history.replaceState(null, "", `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${pathname}${next}`);
  };

  return <CollectionView slug={slug} filters={parseFilters(new URLSearchParams(current))} onChange={update} />;
}

type CollectionViewProps = { slug: string; filters: Filters; onChange?: (filters: Filters) => void };

export function CollectionView({ slug, filters, onChange: update = () => {} }: CollectionViewProps) {
  const [isFiltering, setIsFiltering] = useState(false);
  const [isLarge, setIsLarge] = useState(false);

  const collection = getCollection(slug)!;
  const items = products.filter(collection.includes);
  const options = getFilterOptions(items);
  const shown = applyFilters(items, filters);
  const active = countFilters(filters);

  const clear = () => update({ ...parseFilters(new URLSearchParams()), sort: filters.sort });

  return (
    <div className="gutter pt-8 pb-24 lg:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h1 className="cut text-[clamp(3rem,10vw,9.5rem)] leading-[0.85]">{collection.title}</h1>
        <p className="max-w-sm text-lg text-balance lg:pb-2">{collection.intro}</p>
      </div>

      <div role="group" aria-label="Category" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1">
        {options.category.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filters.category.includes(category)}
            onClick={() => update(toggleFilter(filters, "category", category))}
            className="h-11 shrink-0 rounded-full bg-white px-5 font-medium transition-colors duration-300 not-aria-pressed:hover:bg-chalk aria-pressed:bg-oxblood aria-pressed:text-white"
          >
            {category}
          </button>
        ))}
      </div>

      <p role="status" className="mt-6 mb-4 font-semibold">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>

      {shown.length === 0 ? (
        <div className="grid min-h-[50svh] content-center gap-6">
          <p className="cut cut-slim text-[clamp(2.5rem,7vw,6rem)]">Nothing in that cut</p>
          <p className="text-lg">No product matches all of these filters. Remove one, or start over.</p>
          <Button onClick={clear} className="w-fit">
            Clear filters
          </Button>
        </div>
      ) : (
        <ul
          className={`grid gap-x-2 gap-y-10 ${
            isLarge
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((product, index) => (
              <motion.li
                key={product.slug}
                layout="position"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.18, 1] }}
              >
                <ProductCard
                  product={product}
                  sizes={
                    isLarge
                      ? "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
                      : "(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
                  }
                  priority={index < 4}
                  heading="h2"
                  morph
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <div className="pointer-events-none sticky bottom-5 z-30 mt-10 flex justify-center">
        <div className="pointer-events-auto flex rounded-full bg-oxblood p-1 font-semibold text-white">
          <button
            type="button"
            onClick={() => setIsFiltering(true)}
            className="h-11 rounded-full px-5 transition-colors hover:bg-chalk hover:text-oxblood"
          >
            Filter and sort{active > 0 && ` (${active})`}
          </button>
          <button
            type="button"
            onClick={() => setIsLarge(!isLarge)}
            className="h-11 rounded-full px-5 transition-colors hover:bg-chalk hover:text-oxblood"
          >
            {isLarge ? "Smaller photos" : "Larger photos"}
          </button>
        </div>
      </div>

      <FilterPanel
        open={isFiltering}
        onClose={() => setIsFiltering(false)}
        options={options}
        filters={filters}
        onChange={update}
        onClear={clear}
        total={shown.length}
      />
    </div>
  );
}
