"use client";

import { motion } from "motion/react";
import { HeartIcon } from "@/components/icons";
import type { Product } from "@/data/products";
import { useSaved } from "@/store/saved";
import { useUi } from "@/store/ui";

export function SaveButton({ product, className = "" }: { product: Product; className?: string }) {
  const isSaved = useSaved((state) => state.slugs.includes(product.slug));
  const toggle = useSaved((state) => state.toggle);
  const announce = useUi((state) => state.announce);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.75 }}
      aria-pressed={isSaved}
      aria-label={`Save ${product.name}`}
      onClick={() => {
        toggle(product.slug);
        announce(`${product.name} ${isSaved ? "removed from" : "added to"} saved`);
      }}
      className={`grid size-11 place-items-center ${className}`}
    >
      <motion.span
        key={String(isSaved)}
        initial={isSaved ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 14 }}
      >
        <HeartIcon filled={isSaved} />
      </motion.span>
    </motion.button>
  );
}
