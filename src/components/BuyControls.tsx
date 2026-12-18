"use client";

import { useId, useState } from "react";
import { sizes, type Product } from "@/data/products";
import { flyToBag } from "@/lib/flyToBag";
import { useBag } from "@/store/bag";

export function BuyControls({ product }: { product: Product }) {
  const id = useId();
  const add = useBag((state) => state.add);
  const [size, setSize] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [status, setStatus] = useState("");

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
      <fieldset aria-describedby={error ? `${id}-error` : undefined}>
        <legend className="mb-2 font-semibold">Tamanho</legend>
        <div className="grid grid-cols-7 gap-1.5">
          {sizes.map((value) => (
            <label key={value} className="size press">
              <input
                type="radio"
                name={`${id}-size`}
                className="sr-only"
                checked={size === value}
                onChange={() => {
                  setSize(value);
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
        className="press bg-ink mt-3 min-h-14 w-full px-6 text-lg font-bold text-white"
        onClick={addToBag}
      >
        Adicionar à sacola
      </button>
      <p id={`${id}-error`} role="alert" className="mt-2 min-h-6 font-semibold">
        {error && "Escolha um tamanho primeiro."}
      </p>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}
