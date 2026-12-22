import { create } from "zustand";
import { persist } from "zustand/middleware";

type SavedState = { slugs: string[]; toggle: (slug: string) => void };

export const useSaved = create<SavedState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) =>
        set(({ slugs }) => ({
          slugs: slugs.includes(slug) ? slugs.filter((entry) => entry !== slug) : [slug, ...slugs],
        })),
    }),
    { name: "croi-saved", version: 1, skipHydration: true, partialize: ({ slugs }) => ({ slugs }) },
  ),
);
