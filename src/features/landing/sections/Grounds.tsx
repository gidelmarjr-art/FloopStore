"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { products } from "@/data/products";

/** Cada uso do catálogo ganha o nome do chão em que se pisa. */
const ALL = [
  { category: "Lifestyle", name: "Rua", text: "Clássicos para todo dia, do camuflado à estampa animal." },
  { category: "Basquete", name: "Quadra", text: "Cano alto, colarinho acolchoado e cadarço rosa." },
  { category: "Skate", name: "Pista", text: "Cano baixo e sola feita para firmar o pé na prancha." },
  { category: "Corrida", name: "Asfalto", text: "Malha, cadarço leve e sola cheia de recortes." },
  { category: "Trilha", name: "Terra", text: "Garras vermelhas em toda a sola, até a ponta." },
];
const grounds = ALL.filter(({ category }) => products.some((product) => product.category === category));

/** Lugar de cada tênis no palco, em % do tamanho dele, conforme quantos dividem o espaço. */
const PLACES: Record<number, { x: number; y: number; scale: number }[]> = {
  1: [{ x: 0, y: 0, scale: 1.25 }],
  2: [
    { x: -22, y: -34, scale: 0.9 },
    { x: 22, y: 34, scale: 0.9 },
  ],
  3: [
    { x: -32, y: -44, scale: 0.72 },
    { x: 30, y: 0, scale: 0.72 },
    { x: -32, y: 44, scale: 0.72 },
  ],
  4: [
    { x: -36, y: -38, scale: 0.68 },
    { x: 36, y: -28, scale: 0.68 },
    { x: -36, y: 28, scale: 0.68 },
    { x: 36, y: 38, scale: 0.68 },
  ],
};

/** Escolher o chão traz para o palco os tênis daquele uso; os outros saem pelos lados. */
export function Grounds() {
  const [current, setCurrent] = useState(grounds[0]);
  const chosen = products.filter((product) => product.category === current.category).slice(0, 4);

  return (
    <section
      className="panel ground grid min-h-svh items-center gap-y-4 overflow-hidden px-5 py-12 lg:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8"
      style={{ "--ground": chosen[0].ground } as CSSProperties}
    >
      <div className="relative z-10">
        <fieldset>
          <legend className="mb-5 text-2xl font-bold lg:mb-8 lg:text-3xl">
            <h2>Escolha pelo chão</h2>
          </legend>
          {grounds.map((ground) => (
            <label key={ground.category} className="place block w-fit">
              <input
                type="radio"
                name="ground"
                className="sr-only"
                checked={ground === current}
                onChange={() => setCurrent(ground)}
              />
              {ground.name}
            </label>
          ))}
        </fieldset>
        <div aria-live="polite" className="mt-6 max-w-sm lg:mt-8">
          <p className="min-h-14 text-lg">{current.text}</p>
          <Link
            href={`/loja?categoria=${encodeURIComponent(current.category)}`}
            className="press bg-ink rounded-full mt-4 inline-grid min-h-14 place-items-center px-6 text-lg font-bold text-white"
          >
            {chosen.length === 1 ? "Ver o tênis" : "Ver os tênis"} de {current.name.toLowerCase()}
          </Link>
        </div>
      </div>

      <div aria-hidden className="relative h-[42svh] lg:h-[80svh]">
        {products.map((product, i) => {
          const slot = chosen.indexOf(product);
          const side = i % 2 ? 1 : -1;
          const place = PLACES[chosen.length][slot];
          return (
            <Image
              key={product.id}
              src={product.image}
              alt=""
              width={640}
              height={480}
              sizes="(min-width: 64rem) 50vw, 80vw"
              className="stepper absolute inset-0 m-auto h-auto w-[min(80vw,56svh)] lg:w-[min(46vw,84svh)]"
              data-in={slot >= 0}
              style={{
                transform: place
                  ? `translate(${place.x}%, ${place.y}%) scale(${place.scale})`
                  : `translate(${side * 60}%, 6%) rotate(${side * 14}deg) scale(0.8)`,
                transitionDelay: slot >= 0 ? `${80 + slot * 50}ms` : "0ms",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
