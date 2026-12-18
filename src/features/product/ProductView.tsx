"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { colorsOf, nextModel, products, type Product } from "@/data/products";
import { motion, releaseDrag } from "@/features/scene/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { CHAPTERS, useStage } from "@/features/scene/store";
import { BuyControls } from "./BuyControls";
import { ColorPicker } from "./ColorPicker";
import { DragArea } from "./DragArea";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Price } from "@/components/Price";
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

/** `initial` é o tênis com que a página abriu; trocar de cor muda o endereço sem recarregar nada. */
export function ProductView({ product: initial }: { product: Product }) {
  const pathname = usePathname();
  const colors = colorsOf(initial);
  const product = colors.find(({ id }) => pathname === `/tenis/${id}`) ?? initial;
  const enter = useStage((state) => state.enter);
  const ready = useStage((state) => colors.some(({ id }) => state.loaded.has(id)));
  const [chapter, setChapter] = useState(0);
  const opening = useRef<HTMLElement>(null);
  const buy = useRef<HTMLElement>(null);
  const openingText = useRef<HTMLDivElement>(null);
  const buyText = useRef<HTMLDivElement>(null);

  const index = products.findIndex((item) => item.id === product.id);
  const next = nextModel(product);
  const tone = TONES[chapter];

  useEffect(() => {
    motion.texts = { opening: openingText.current, buy: buyText.current };
  }, []);

  useEffect(() => enter("product", index), [enter, index]);

  useEffect(() => {
    document.title = `${product.name} | FloopStore`;
  }, [product.name]);

  const picker = colors.length > 1 && (
    <ColorPicker
      colors={colors}
      selected={product}
      onSelect={({ id }) => window.history.replaceState(null, "", `/tenis/${id}`)}
    />
  );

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
          <div
            ref={openingText}
            className="rise pointer-events-none relative z-20 flex flex-col gap-5 px-5 pb-8 lg:flex-row lg:items-end lg:justify-between lg:px-8"
          >
            <div className="max-w-sm">
              <h1 className="text-lg font-bold">{product.name}</h1>
              <p>
                {product.category}. {product.summary}.
              </p>
              <p className="mt-1">{product.description}</p>
            </div>
            <div className="flex min-w-0 flex-col gap-4 lg:w-[22rem]">
              {picker}
              <div className="flex items-center justify-between gap-3">
                <p className="text-xl font-bold min-[380px]:text-2xl">
                  <Price value={product.price} />
                </p>
                <a
                  href="#comprar"
                  className="press bg-ink rounded-full pointer-events-auto grid min-h-14 place-items-center px-4 font-bold whitespace-nowrap text-white min-[380px]:px-5 min-[380px]:text-lg"
                  onClick={(event) => {
                    event.preventDefault();
                    buy.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
                  }}
                >
                  Escolher tamanho
                </a>
              </div>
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
          <div ref={buyText} className="chapter w-full lg:w-[26rem]" data-active={chapter === CHAPTERS - 1}>
            <h2 className="text-3xl leading-none min-[380px]:text-4xl font-extrabold tracking-tight lg:text-5xl">
              {/* A cor já aparece logo abaixo, na escolha. */}
              {picker ? product.name.replace(` ${product.color}`, "") : product.name}
            </h2>
            <p className="mt-2 mb-5 text-2xl lg:mt-3 font-bold">
              <Price value={product.price} />
            </p>
            <div className="pointer-events-auto">
              <BuyControls product={product}>{picker}</BuyControls>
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
