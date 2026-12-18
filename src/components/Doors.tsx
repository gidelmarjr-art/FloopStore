"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { products, type Product } from "@/data/products";
import { clamp } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const ROWS = 6;

function Wall({ side, offset }: { side: "left" | "right"; offset: number }) {
  return (
    <div className={`door door-${side}`} data-door={side === "left" ? 1 : -1} aria-hidden>
      {[0, 1].map((column) => (
        <div key={column} className="door-column" data-pace={column ? -1 : 1}>
          {Array.from({ length: ROWS }, (_, row): Product => {
            return products[(offset + column * ROWS + row) % products.length];
          }).map((product, row) => (
            <div
              key={row}
              className="grid aspect-square place-items-center"
              style={{ background: product.ground }}
            >
              <Image
                src={product.image}
                alt=""
                width={640}
                height={480}
                sizes="(min-width: 64rem) 25vw, 50vw"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Entrada da loja: duas paredes de tênis se abrem como portas conforme a seção entra na tela. */
export function Doors() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current!;
    const text = element.querySelector<HTMLElement>("[data-doors-text]")!;
    const doors = [...element.querySelectorAll<HTMLElement>("[data-door]")];
    const columns = [...element.querySelectorAll<HTMLElement>("[data-pace]")];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const view = window.innerHeight;
      // 0 quando a seção aponta embaixo, 1 quando ocupa a tela.
      const progress = prefersReducedMotion() ? 1 : clamp(1 - element.getBoundingClientRect().top / view);
      const t = clamp((progress - 0.35) / 0.6);
      const open = t * t * (3 - 2 * t);
      const angle = open * (window.innerWidth < 1024 ? 78 : 62);
      for (const door of doors) door.style.transform = `rotateY(${angle * Number(door.dataset.door)}deg)`;
      // As colunas sobem e descem em ritmos diferentes.
      for (const column of columns) {
        column.style.transform = `translateY(${-14 + (progress - 1) * 14 * Number(column.dataset.pace)}%)`;
      }
      text.style.transform = `scale(${0.8 + 0.2 * open})`;
      text.style.opacity = String(clamp(open * 2 - 1));
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section ref={section} className="doors bg-ink relative h-svh min-h-[36rem] overflow-hidden text-white">
      <div
        data-doors-text
        className="absolute inset-0 grid place-content-center justify-items-center px-5 text-center"
      >
        <h2 className="text-5xl leading-none font-extrabold tracking-tight lg:text-7xl">
          Entre
          <br />
          na loja
        </h2>
        <p className="mt-5 max-w-[15rem] text-lg lg:max-w-sm">
          {products.length} modelos para filtrar, comparar e abrir em 3D.
        </p>
        <Link
          href="/loja"
          className="press text-ink mt-7 grid min-h-14 place-items-center bg-white px-8 text-lg font-bold"
        >
          Ver todos os tênis
        </Link>
      </div>
      <Wall side="left" offset={0} />
      <Wall side="right" offset={5} />
    </section>
  );
}
