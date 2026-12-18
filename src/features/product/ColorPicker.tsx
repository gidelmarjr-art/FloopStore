"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { Product } from "@/data/products";

type Props = { colors: Product[]; selected: Product; onSelect: (product: Product) => void };

/** Cores do mesmo modelo. No celular, quando não cabem todas, a fileira rola para o lado. */
export function ColorPicker({ colors, selected, onSelect }: Props) {
  const name = useId();
  const row = useRef<HTMLDivElement>(null);

  // Deixa a cor escolhida à vista, sem mexer na rolagem da página.
  useEffect(() => {
    const list = row.current!;
    const item = list.querySelector<HTMLElement>("label:has(:checked)");
    if (item) list.scrollLeft = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
  }, [selected]);

  return (
    <fieldset className="pointer-events-auto min-w-0">
      <legend className="mb-1 font-semibold">
        Cor: <span className="font-normal">{selected.color}</span>
      </legend>
      <div ref={row} className="swatch-row relative -mx-5 flex gap-1 px-5 lg:mx-0 lg:flex-wrap lg:px-0">
        {colors.map((item) => (
          <label
            key={item.id}
            className="swatch press relative grid h-11 w-14 lg:h-12 lg:w-13 shrink-0 place-items-center"
            title={item.color}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              aria-label={item.color}
              checked={item.id === selected.id}
              onChange={() => onSelect(item)}
            />
            <Image src={item.image} alt="" width={160} height={120} sizes="4rem" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
