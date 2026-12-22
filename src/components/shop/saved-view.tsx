"use client";

import { AnimatePresence, motion } from "motion/react";
import { ButtonLink } from "@/components/button";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/catalog";
import { useSaved } from "@/store/saved";

export function SavedView() {
  const saved = getProducts(useSaved((state) => state.slugs));

  return (
    <div className="gutter pt-8 pb-24 lg:pt-14">
      <h1 className="cut text-[clamp(3rem,10vw,9.5rem)] leading-[0.85]">Saved</h1>
      {saved.length === 0 ? (
        <div className="mt-10 max-w-md space-y-6">
          <p className="text-lg">Nothing saved yet. Tap the heart on a product and it stays here, on this device.</p>
          <ButtonLink href="/new/">See what’s new</ButtonLink>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {saved.map((product) => (
              <motion.li
                key={product.slug}
                layout="position"
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.76, 0, 0.18, 1] }}
              >
                <ProductCard
                  product={product}
                  sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
                  heading="h2"
                  morph
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
