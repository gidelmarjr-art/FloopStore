import { create } from "zustand";

export type BagItem = { productId: string; size: number; quantity: number };

type BagState = {
  items: BagItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (productId: string, size: number) => void;
  /** Soma delta à quantidade; ao chegar a zero, o item sai da sacola. */
  change: (productId: string, size: number, delta: number) => void;
};

const same = (item: BagItem, productId: string, size: number) =>
  item.productId === productId && item.size === size;

export const useBag = create<BagState>((set) => ({
  items: [],
  open: false,
  setOpen: (open) => set({ open }),
  add: (productId, size) =>
    set(({ items }) => ({
      items: items.some((i) => same(i, productId, size))
        ? items.map((i) => (same(i, productId, size) ? { ...i, quantity: i.quantity + 1 } : i))
        : [...items, { productId, size, quantity: 1 }],
    })),
  change: (productId, size, delta) =>
    set(({ items }) => ({
      items: items
        .map((i) => (same(i, productId, size) ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    })),
}));
