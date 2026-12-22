import { create } from "zustand";
import type { BagLine } from "@/store/bag";

export type Panel = "bag" | "search" | "menu";
export type Order = { number: string; firstName: string; lines: BagLine[]; total: number; delivery: string };

type UiState = {
  panel: Panel | null;
  open: (panel: Panel) => void;
  close: () => void;
  /** Read out by screen readers through one live region. */
  message: string;
  announce: (message: string) => void;
  /** Lives in memory only: details typed at checkout are never stored. */
  order: Order | null;
  placeOrder: (order: Order) => void;
};

export const useUi = create<UiState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  message: "",
  announce: (message) => set({ message }),
  order: null,
  placeOrder: (order) => set({ order }),
}));
