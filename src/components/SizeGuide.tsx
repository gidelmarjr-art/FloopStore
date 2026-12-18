"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { pairsLeft } from "@/data/inventory";
import { products } from "@/data/products";
import { footLengths } from "@/data/support";

const toNumber = (length: string) => Number(length.replace(",", "."));
const MIN = 23;
const MAX = toNumber(footLengths.at(-1)![1]);
const shoe = products.find(({ id }) => id === "dunkpreto")!;

/** Medida do pé vira número, com os modelos que têm esse número em estoque. */
export function SizeGuide() {
  const id = useId();
  const [length, setLength] = useState(26.5);
  // Entre dois números, vale o maior.
  const [size] = footLengths.find(([, item]) => toNumber(item) >= length) ?? footLengths.at(-1)!;
  const available = products.filter((product) => pairsLeft(product.id, size) > 0);

  return (
    <section
      id="medidas"
      className="panel grid items-center gap-x-12 gap-y-10 overflow-hidden bg-[#a9d8f7] px-5 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8 lg:py-24"
    >
      <div>
        <h2 className="reveal text-4xl leading-none font-extrabold tracking-tight lg:text-[min(5.2vw,5.5rem)]">
          Descubra <br />o seu número
        </h2>
        <ol className="mt-6 max-w-md list-decimal space-y-2 pl-5 text-lg lg:mt-8">
          <li>Encoste o calcanhar na parede, com o pé sobre uma folha.</li>
          <li>Marque a ponta do dedo maior e meça até a parede.</li>
          <li>Repita no outro pé e use a medida maior.</li>
        </ol>
      </div>

      <div>
        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0 flex-1" aria-hidden>
            <Image
              src={shoe.image}
              alt=""
              width={1280}
              height={960}
              sizes="(min-width: 64rem) 40vw, 60vw"
              className="guide-shoe -mb-[6%] w-full max-w-lg"
              style={{ transform: `scale(${(0.72 + ((length - MIN) / (MAX - MIN)) * 0.28).toFixed(3)})` }}
            />
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-xl font-bold">Seu número</span>
            <span className="block text-[32vw] leading-[0.82] font-extrabold tracking-[-0.06em] tabular-nums lg:text-[min(17vw,17rem)]">
              {size}
            </span>
          </p>
        </div>
        <label htmlFor={id} className="mt-8 flex justify-between text-xl font-bold">
          Comprimento do pé
          <output htmlFor={id} className="tabular-nums">
            {length.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} cm
          </output>
        </label>
        <input
          id={id}
          type="range"
          min={MIN}
          max={MAX}
          step={0.5}
          value={length}
          aria-valuetext={`${length.toLocaleString("pt-BR")} centímetros, número ${size}`}
          onChange={(event) => setLength(Number(event.target.value))}
          className="slider mt-2 w-full"
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xs">
            Medida aproximada: a forma muda de um modelo para outro. Entre dois números, fique com o maior.
          </p>
          <Link
            href={`/loja?numero=${size}`}
            className="press bg-ink rounded-full grid min-h-14 place-items-center px-6 text-lg font-bold text-white tabular-nums"
          >
            Ver {available.length} tênis no {size}
          </Link>
        </div>
      </div>
    </section>
  );
}
