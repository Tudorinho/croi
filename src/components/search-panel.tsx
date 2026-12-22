"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/photo";
import { Sheet } from "@/components/sheet";
import { getProducts, searchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";
import { useUi } from "@/store/ui";

const suggestions = ["Leather", "Hoodie", "Wool coat", "Suit", "Sneaker", "Denim"];
const popular = getProducts(["homecoming-varsity", "rust-boxy-sweater", "glacier-puffer", "night-shift-blazer"]);
const LIMIT = 8;

export function SearchPanel() {
  const { panel, close } = useUi();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const isOpen = panel === "search";
  const term = useDeferredValue(query.trim());
  const results = searchProducts(term);
  const shown = term ? results.slice(0, LIMIT) : popular;

  useEffect(() => {
    if (isOpen) input.current?.select();
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onClose={close} title="Search" side="top">
      <div className="gutter min-h-[60dvh] flex-1 overflow-y-auto pb-10">
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search products"
          placeholder="What are you looking for?"
          autoComplete="off"
          enterKeyHint="search"
          className="cut w-full border-b-2 border-oxblood bg-transparent pb-3 text-[clamp(1.6rem,5vw,3.75rem)] outline-none placeholder:text-oxblood/35 [&::-webkit-search-cancel-button]:hidden"
        />
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Suggestions">
          {suggestions.map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => setQuery(suggestion)}
                className="h-10 rounded-full bg-white px-4 font-medium transition-colors hover:bg-chalk"
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>

        <p role="status" className="mt-8 font-semibold">
          {!term
            ? "Popular now"
            : results.length === 0
              ? `Nothing matches “${term}”. Try a colour, a material or a type of clothing.`
              : `${results.length} ${results.length === 1 ? "product" : "products"}`}
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((product) => (
              <motion.li
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/product/${product.slug}/`} onClick={close} className="group/result block">
                  <div className="relative aspect-3/4 overflow-hidden">
                    <Photo
                      shot={product.shots[0]}
                      ratio="3:4"
                      sizes="(min-width: 64rem) 12vw, (min-width: 40rem) 25vw, 50vw"
                      alt=""
                      className="transition-transform duration-700 ease-settle group-hover/result:scale-105"
                    />
                  </div>
                  <p className="mt-2 leading-snug font-semibold">{product.name}</p>
                  <p className="tabular-nums">{formatPrice(product.price)}</p>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </Sheet>
  );
}
