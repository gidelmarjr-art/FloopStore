"use client";

import { useRef } from "react";
import { products } from "@/data/products";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { ProductCard } from "@/features/shop/ProductCard";

const LIMIT = 1000;
const list = products.filter((product) => product.price <= LIMIT);

/** Trilho com os modelos mais em conta. */
export function UnderThousand() {
  const rail = useRef<HTMLUListElement>(null);
  const move = (side: number) =>
    rail.current!.scrollBy({
      left: side * rail.current!.clientWidth * 0.8,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });

  return (
    <section className="pb-20 lg:pb-32">
      <div className="reveal flex items-end justify-between gap-4 px-5 lg:px-8">
        <h2 className="text-4xl leading-none font-extrabold tracking-tight lg:text-7xl">Até R$ 1.000</h2>
        <div className="-mr-3 hidden sm:flex">
          <button
            type="button"
            className="press arrow size-14 text-3xl"
            aria-label="Anteriores"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="press arrow size-14 text-3xl"
            aria-label="Próximos"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>
      <ul
        ref={rail}
        tabIndex={0}
        aria-label="Tênis até mil reais"
        className="rail mt-8 scroll-px-5 gap-3 px-5 lg:mt-12 lg:scroll-px-8 lg:gap-5 lg:px-8"
      >
        {list.map((product) => (
          <li key={product.id} className="w-[68vw] sm:w-[40vw] lg:w-[29vw]">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
