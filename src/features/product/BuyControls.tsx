"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { pairsLeft } from "@/data/inventory";
import { formatPrice, sizes, type Product } from "@/data/products";
import { installment, pixPrice, terms } from "@/data/terms";
import { flyToBag } from "@/features/bag/flyToBag";
import { useBag } from "@/features/bag/store";

/** `children` entra entre o preço e os tamanhos. */
export function BuyControls({ product, children }: { product: Product; children?: ReactNode }) {
  const id = useId();
  const add = useBag((state) => state.add);
  const [picked, setPicked] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [status, setStatus] = useState("");

  const left = (value: number) => pairsLeft(product.id, value);
  // O número escolhido continua valendo ao trocar de cor, se a nova tiver esse número.
  const size = picked !== null && left(picked) ? picked : null;

  const addToBag = () => {
    if (size === null) {
      setError(true);
      return;
    }
    add(product.id, size);
    setStatus(`${product.name}, tamanho ${size}, adicionado à sacola.`);
    flyToBag(product.image);
  };

  return (
    <div>
      <p className="mb-3 -mt-4 text-sm tabular-nums lg:mb-4 lg:-mt-3 lg:text-base">
        {terms.installments}x de {formatPrice(installment(product.price))} sem juros, ou{" "}
        <strong>{formatPrice(pixPrice(product.price))} no Pix</strong>
      </p>
      {children && <div className="mb-1 lg:mb-3">{children}</div>}
      <fieldset aria-describedby={error ? `${id}-error` : undefined}>
        <legend className="mb-2 flex w-full items-center justify-between font-semibold">
          Tamanho
          <Link href="/#medidas" className="press flex min-h-11 items-center underline underline-offset-4">
            Guia de medidas
          </Link>
        </legend>
        <div className="grid grid-cols-7 gap-1.5">
          {sizes.map((value) => (
            <label key={value} className="size press" title={left(value) ? undefined : "Esgotado"}>
              <input
                type="radio"
                name={`${id}-size`}
                className="sr-only"
                disabled={!left(value)}
                aria-label={left(value) ? String(value) : `${value}, esgotado`}
                checked={size === value}
                onChange={() => {
                  setPicked(value);
                  setError(false);
                }}
              />
              {value}
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="button"
        className="press bg-ink rounded-full mt-3 min-h-14 w-full px-6 text-lg font-bold text-white"
        onClick={addToBag}
      >
        Adicionar à sacola
      </button>
      <p id={`${id}-error`} role="alert" className="mt-2 min-h-6 font-semibold">
        {error && "Escolha um tamanho primeiro."}
        {size !== null &&
          left(size) <= 2 &&
          (left(size) === 1 ? "Último par neste número." : "Últimos 2 pares neste número.")}
      </p>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}
