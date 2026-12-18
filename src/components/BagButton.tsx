"use client";

import { useBag } from "@/store/bag";

export function BagButton() {
  const { items, setOpen } = useBag();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      data-bag-button
      type="button"
      className="press pointer-events-auto flex min-h-11 items-center gap-2 rounded-full px-3 font-bold"
      onClick={() => setOpen(true)}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        className="size-6"
      >
        <path d="M5 8h14l1 12H4L5 8ZM8.5 8V7a3.5 3.5 0 0 1 7 0v1" strokeLinejoin="round" />
      </svg>
      <span className="sr-only sm:not-sr-only">Sacola</span>
      <span className="bg-ink grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-sm text-white tabular-nums">
        {count}
      </span>
    </button>
  );
}
