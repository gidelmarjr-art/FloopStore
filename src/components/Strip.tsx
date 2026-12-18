"use client";

import { useEffect, useRef } from "react";
import { terms } from "@/data/terms";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const promises = [
  "Tênis originais",
  "Nota fiscal em todo pedido",
  `Troca em até ${terms.exchangeDays} dias`,
  `${terms.installments}x sem juros`,
  `Frete grátis a partir de R$ ${terms.freeShipping}`,
];

/** Faixa que corre com a rolagem. Parada, continua legível. */
export function Strip() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const top = section.current!.offsetTop;
    const node = track.current!;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const travel = window.scrollY - top + window.innerHeight;
      node.style.transform = `translate3d(${(-travel * 0.45).toFixed(1)}px, 0, 0)`;
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
    };
  }, []);

  return (
    <section ref={section} aria-label="Condições da loja" className="strip overflow-hidden py-4 lg:py-5">
      <ul className="sr-only">
        {promises.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <div
        ref={track}
        aria-hidden
        className="flex w-max text-2xl font-extrabold tracking-tight whitespace-nowrap will-change-transform lg:text-4xl"
      >
        {[0, 1, 2].map((copy) =>
          promises.map((text) => (
            <span key={copy + text} className="pl-5 lg:pl-8">
              {text}
              <span className="loop pl-5 lg:pl-8">oo</span>
            </span>
          )),
        )}
      </div>
    </section>
  );
}
