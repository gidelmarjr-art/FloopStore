"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatPrice, products, type Product } from "@/data/products";
import { releaseDrag } from "@/features/scene/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { CHAPTERS, useStage } from "@/features/scene/store";
import { BuyControls } from "./BuyControls";
import { DragArea } from "./DragArea";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Word } from "@/components/Word";

const DETAILS = ["upper", "inside", "heel", "sole"] as const;

/** Tom do ambiente em cada capítulo, sempre derivado da cor do tênis. */
const TONES = ["full", "light", "full", "light", "dark", "full"] as const;
const groundColor = (ground: string, tone: (typeof TONES)[number]) =>
  ({
    full: ground,
    light: `color-mix(in oklab, ${ground} 45%, white)`,
    dark: `color-mix(in oklab, ${ground} 22%, #150a0c)`,
  })[tone];

export function ProductView({ product }: { product: Product }) {
  const enter = useStage((state) => state.enter);
  const ready = useStage((state) => state.loaded.has(product.id));
  const [chapter, setChapter] = useState(0);
  const opening = useRef<HTMLElement>(null);
  const buy = useRef<HTMLElement>(null);

  const index = products.findIndex((item) => item.id === product.id);
  const next = products[(index + 1) % products.length];
  const tone = TONES[chapter];

  useEffect(() => enter("product", index), [enter, index]);

  useEffect(() => {
    let last = -1;
    const update = () => {
      const height = opening.current?.offsetHeight || window.innerHeight;
      const now = Math.min(CHAPTERS - 1, Math.max(0, Math.round(window.scrollY / height)));
      if (now === last) return;
      // Cada capítulo começa na própria pose, sem o giro que sobrou do anterior.
      if (last !== -1) releaseDrag();
      last = now;
      setChapter(now);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="ground" style={{ "--ground": groundColor(product.ground, tone) } as CSSProperties}>
      <main className="relative">
        <DragArea />

        <div className="pointer-events-none sticky top-0 z-30 h-0">
          <SiteHeader
            bare
            className={`transition-colors duration-500 ${tone === "dark" ? "text-white" : ""}`}
          />
        </div>

        <section ref={opening} className="relative flex h-svh flex-col justify-end">
          <div className="absolute inset-x-0 top-18 bottom-0 lg:inset-y-0">
            <Word word={product.word} />
          </div>
          {!ready && (
            <p role="status" className="relative z-20 text-center font-semibold">
              Carregando o modelo 3D
            </p>
          )}
          <div className="rise pointer-events-none relative z-20 flex flex-col gap-5 px-5 pb-8 lg:flex-row lg:items-end lg:justify-between lg:px-8">
            <div className="max-w-sm">
              <h1 className="text-lg font-bold">{product.name}</h1>
              <p>
                {product.category}. {product.summary}.
              </p>
              <p className="mt-1">{product.description}</p>
            </div>
            <div className="flex items-center justify-between gap-4 lg:gap-6">
              <p className="text-2xl font-bold tabular-nums">{formatPrice(product.price)}</p>
              <a
                href="#comprar"
                className="press bg-ink rounded-full pointer-events-auto grid min-h-14 place-items-center px-5 text-lg font-bold whitespace-nowrap text-white lg:px-6"
                onClick={(event) => {
                  event.preventDefault();
                  buy.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
                }}
              >
                Escolher tamanho
              </a>
            </div>
          </div>
        </section>

        {DETAILS.map((key, i) => (
          <section
            key={key}
            className={`pointer-events-none relative z-20 flex h-svh items-end px-5 pb-12 lg:items-center lg:px-8 lg:pb-0 ${i % 2 ? "lg:justify-end" : ""} ${TONES[i + 1] === "dark" ? "text-white" : ""}`}
          >
            <div className="chapter lg:w-[30vw]" data-active={chapter === i + 1}>
              <h2 className="text-5xl leading-none font-extrabold tracking-tight text-balance lg:text-[clamp(3rem,4.6vw,5.5rem)]">
                {product.details[key].title}
              </h2>
              <p className="mt-4 max-w-md text-lg lg:mt-6 lg:text-xl">{product.details[key].text}</p>
            </div>
          </section>
        ))}

        <section
          ref={buy}
          id="comprar"
          className="pointer-events-none relative z-20 flex h-svh items-end px-5 pb-4 lg:items-center lg:justify-end lg:px-8 lg:pb-0"
        >
          <div className="chapter w-full lg:w-[26rem]" data-active={chapter === CHAPTERS - 1}>
            <h2 className="text-4xl leading-none font-extrabold tracking-tight lg:text-5xl">
              {product.name}
            </h2>
            <p className="mt-3 mb-5 text-2xl font-bold tabular-nums">{formatPrice(product.price)}</p>
            <div className="pointer-events-auto">
              <BuyControls product={product} />
            </div>
          </div>
        </section>
      </main>

      <Link
        href={`/tenis/${next.id}`}
        className="next relative z-20 flex flex-col items-center justify-center gap-2 overflow-hidden px-5 py-16 lg:flex-row lg:justify-between lg:px-8"
        style={{ background: next.ground }}
      >
        <span>
          <span className="block text-xl font-bold">Próximo tênis</span>
          <span className="block text-5xl leading-none font-extrabold tracking-tight lg:text-[clamp(3rem,6vw,7rem)]">
            {next.word}
          </span>
        </span>
        <Image
          src={next.image}
          alt=""
          width={640}
          height={480}
          className="next-image h-auto w-full max-w-md"
        />
      </Link>
      <SiteFooter />
    </div>
  );
}
