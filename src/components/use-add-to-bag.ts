"use client";

import { useCallback } from "react";
import type { Product } from "@/data/products";
import { flyToBag } from "@/lib/fly-to-bag";
import { useBag } from "@/store/bag";
import { useUi } from "@/store/ui";

export function useAddToBag() {
  const add = useBag((state) => state.add);
  const announce = useUi((state) => state.announce);

  return useCallback(
    (product: Product, size: string, source?: Element | null) => {
      add(product.slug, size);
      flyToBag(source);
      announce(`${product.name}, size ${size}, added to bag`);
    },
    [add, announce],
  );
}
