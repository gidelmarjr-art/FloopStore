"use client";

import { useBag } from "@/store/bag";

export function BagButton() {
  const { items, setOpen } = useBag();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      data-bag-button
      type="button"
      className="press pointer-events-auto -mr-3 min-h-11 px-3 font-semibold"
      onClick={() => setOpen(true)}
    >
      Sacola <span className="tabular-nums">({count})</span>
    </button>
  );
}
