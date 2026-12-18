"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatPrice, products } from "@/data/products";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const TURN = 1700; // ms com cada caixa aberta, quando ninguém está mexendo
const COLUMNS = 5;

/** Fim da página: as caixas caem, se empilham e mostram o que têm dentro. */
export function Boxes() {
  const pile = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const node = pile.current!;
    const ids = products.map((_, i) => i);
    let timer = 0;
    let visible = false;
    let busy = false;
    let last = -1;

    const next = () => {
      // Só abre caixas que estão inteiras na tela.
      const ready = ids.filter((i) => {
        const box = node.children[i].getBoundingClientRect();
        return i !== last && box.top > 120 && box.bottom < window.innerHeight;
      });
      last = ready.length ? ready[Math.floor(Math.random() * ready.length)] : -1;
      setOpen(last);
      timer = window.setTimeout(next, TURN);
    };
    const update = (wait: number) => {
      window.clearTimeout(timer);
      setOpen(-1);
      if (visible && !busy) timer = window.setTimeout(next, wait);
    };
    // A pilha só fica suspensa se ainda estiver abaixo da tela.
    if (node.getBoundingClientRect().top > window.innerHeight) node.dataset.pile = "up";
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        const falling = visible && node.dataset.pile === "up";
        if (falling) node.dataset.pile = "down";
        update(falling ? 1900 : 700);
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(node);

    const start = () => {
      busy = true;
      update(0);
    };
    const stop = () => {
      busy = false;
      update(1200);
    };
    const enter = (event: PointerEvent) => event.pointerType === "mouse" && start();
    node.addEventListener("pointerenter", enter);
    node.addEventListener("pointerleave", stop);
    node.addEventListener("focusin", start);
    node.addEventListener("focusout", stop);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      node.removeEventListener("pointerenter", enter);
      node.removeEventListener("pointerleave", stop);
      node.removeEventListener("focusin", start);
      node.removeEventListener("focusout", stop);
      delete node.dataset.pile;
    };
  }, []);

  return (
    <section className="overflow-hidden bg-[#e9e7e4] px-5 pt-16 lg:px-8 lg:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2 className="reveal text-4xl leading-none font-extrabold tracking-tight lg:text-7xl">
            Qual caixa é a sua?
          </h2>
          <p className="mt-4 max-w-md text-lg lg:text-xl">
            Os {products.length} modelos da casa, prontos para sair do estoque. Abra uma caixa e veja o par em
            3D.
          </p>
        </div>
        <Link
          href="/loja"
          className="press bg-ink grid min-h-14 place-items-center px-7 text-lg font-bold text-white"
        >
          Ver a loja completa
        </Link>
      </div>

      <ul ref={pile} className="pile mx-auto mt-24 max-w-[96rem] lg:mt-32">
        {products.map((product, i) => {
          const row = Math.floor(i / COLUMNS);
          const fromBottom = Math.floor((products.length - 1 - i) / COLUMNS);
          return (
            <li
              key={product.id}
              data-open={open === i}
              className="box"
              style={
                {
                  "--box": product.ground,
                  "--shift": `${[-5, 4, -2, 6, -4, 3, -6, 2][i % 8]}px`,
                  "--wait": `${fromBottom * 260 + ((i * 3) % COLUMNS) * 70}ms`,
                  "--wait-phone": `${(products.length - 1 - i) * 70}ms`,
                  zIndex: 10 - row,
                } as CSSProperties
              }
            >
              <Link href={`/tenis/${product.id}`} className="box-link">
                <span aria-hidden className="box-inside" />
                <span aria-hidden className="box-lid" />
                <Image
                  src={product.image}
                  alt=""
                  width={640}
                  height={480}
                  sizes="(min-width: 64rem) 20vw, 50vw"
                  className="box-shoe"
                />
                <span className="box-front">
                  <span className="box-label">
                    <span className="block truncate font-bold">
                      {product.word}
                      <span className="font-normal"> {product.color ?? product.category}</span>
                    </span>
                    <span className="block tabular-nums">{formatPrice(product.price)}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
