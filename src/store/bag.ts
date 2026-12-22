import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/lib/catalog";

export type BagLine = { slug: string; size: string; quantity: number };

export const MAX_QUANTITY = 10;

type BagState = {
  lines: BagLine[];
  add: (slug: string, size: string) => void;
  setQuantity: (slug: string, size: string, quantity: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
};

const isSame = (line: BagLine, slug: string, size: string) => line.slug === slug && line.size === size;

export const useBag = create<BagState>()(
  persist(
    (set) => ({
      lines: [],
      add: (slug, size) =>
        set(({ lines }) => {
          if (!lines.some((line) => isSame(line, slug, size))) {
            return { lines: [{ slug, size, quantity: 1 }, ...lines] };
          }
          return {
            lines: lines.map((line) =>
              isSame(line, slug, size) ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line,
            ),
          };
        }),
      setQuantity: (slug, size, quantity) =>
        set(({ lines }) => ({
          lines:
            quantity < 1
              ? lines.filter((line) => !isSame(line, slug, size))
              : lines.map((line) =>
                  isSame(line, slug, size) ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
                ),
        })),
      remove: (slug, size) => set(({ lines }) => ({ lines: lines.filter((line) => !isSame(line, slug, size)) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "croi-bag",
      version: 1,
      // The pages are static HTML, so saved state is loaded after hydration (see Providers).
      skipHydration: true,
      partialize: ({ lines }) => ({ lines }),
      // A returning visitor may still have a product that has since left the catalogue.
      merge: (saved, current) => ({
        ...current,
        lines: ((saved as Partial<BagState> | undefined)?.lines ?? []).filter((line) =>
          getProduct(line.slug)?.sizes.includes(line.size),
        ),
      }),
    },
  ),
);

export const countItems = (lines: BagLine[]) => lines.reduce((total, line) => total + line.quantity, 0);
