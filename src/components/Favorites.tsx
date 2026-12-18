"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { favorites } from "@/data/products";
import { ARC, clamp, goBy, motion } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { useStage } from "@/store/stage";
import { Price } from "./Price";
import { SiteHeader } from "./SiteHeader";
import { Word } from "./Word";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d={direction === "left" ? "M20 12H5m7-7-7 7 7 7" : "M4 12h15m-7-7 7 7-7 7"} />
    </svg>
  );
}

/**
 * Arco 3D com os favoritos. `leading` indica que ele abre a página: só então traz o
 * cabeçalho e o título principal.
 */
export function Favorites({ leading = false }: { leading?: boolean }) {
  const { index, loaded, enter, setArcTop } = useStage();
  const section = useRef<HTMLElement>(null);
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    x: number;
    from: number;
    last: number;
    time: number;
    speed: number;
    moved: boolean;
  } | null>(null);
  // Ao sair para outra página, o índice pode apontar para um tênis fora do arco.
  const product = favorites[index] ?? favorites[0];
  const href = `/tenis/${product.id}`;
  const Title = leading ? "h1" : "h2";

  useEffect(() => {
    motion.anchor = stage.current;
    enter("favorites");
    // A cena 3D fica no layout e precisa saber em que altura da página está o arco.
    const element = section.current!;
    const measure = () => setArcTop(element.offsetTop);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [enter, setArcTop]);

  // Na horizontal o arco acompanha o dedo; na vertical a página rola.
  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    drag.current = {
      x: event.clientX,
      from: motion.target,
      last: event.clientX,
      time: event.timeStamp,
      speed: 0,
      moved: false,
    };
  };
  const onPointerMove = (event: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(event.clientX - d.x) < 6) return;
      d.moved = true;
      motion.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const step = motion.pixelsPerUnit * ARC.first;
    motion.target = d.from - (event.clientX - d.x) / step;
    const elapsed = Math.max(1, event.timeStamp - d.time);
    d.speed = d.speed * 0.6 - ((event.clientX - d.last) / step / elapsed) * 0.4;
    d.last = event.clientX;
    d.time = event.timeStamp;
  };
  const onPointerUp = (event: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    motion.dragging = false;
    if (!d) return;
    if (d.moved) {
      const speed = prefersReducedMotion() || event.timeStamp - d.time > 80 ? 0 : d.speed;
      motion.target = Math.round(motion.target + clamp(speed * 260, -4, 4));
      return;
    }
    // Clique: o do centro abre a página dele, os outros vêm para o centro.
    const offset = (event.clientX - motion.screenX) / motion.pixelsPerUnit;
    const far = Math.abs(offset);
    if (far < ARC.first * 0.68) router.push(href);
    else goBy(Math.sign(offset) * (1 + Math.max(0, Math.round((far - ARC.first) / (ARC.next * 0.9)))));
  };
  const onPointerCancel = () => {
    drag.current = null;
    motion.dragging = false;
    motion.target = Math.round(motion.target);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goBy(event.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <section
      ref={section}
      id="favoritos"
      className="ground relative flex h-(--arc-height) flex-col"
      style={{ "--ground": product.ground } as CSSProperties}
      onKeyDown={onKeyDown}
    >
      {leading && <SiteHeader current="/" className="relative z-20" />}
      <Title
        className={`relative z-20 px-5 text-center text-4xl leading-none font-extrabold tracking-tight lg:text-6xl ${leading ? "mt-3 lg:mt-0" : "mt-8 lg:mt-10"}`}
      >
        Os favoritos da casa
      </Title>

      <div ref={stage} className="arc relative min-h-0 flex-1">
        <Word key={product.id} word={product.word} />
        <div
          className="absolute inset-0 z-[15] cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        />
        {!loaded.has(product.id) && (
          <p role="status" className="absolute inset-x-0 bottom-4 text-center font-semibold">
            Carregando o modelo 3D
          </p>
        )}
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-3xl items-start justify-between px-3 lg:px-0">
        <button type="button" className="arrow press" aria-label="Tênis anterior" onClick={() => goBy(-1)}>
          <Arrow direction="left" />
        </button>
        <div aria-live="polite" className="text-center">
          <p key={product.id} className="caption text-2xl font-extrabold tracking-tight lg:text-3xl">
            {product.name}
          </p>
          <p className="mt-1">
            {product.category}, <Price value={product.price} />
          </p>
          <Link
            href={href}
            className="press bg-ink mt-4 inline-grid min-h-14 place-items-center px-8 text-lg font-bold text-white"
          >
            Ver de perto
          </Link>
        </div>
        <button type="button" className="arrow press" aria-label="Próximo tênis" onClick={() => goBy(1)}>
          <Arrow direction="right" />
        </button>
      </div>

      {/* Posição no arco */}
      <div aria-hidden className="relative z-20 mx-5 mt-6 mb-5 h-1 bg-white/40 lg:mx-8 lg:mb-8">
        <div
          className="ruler bg-ink h-full"
          style={{ width: `${100 / favorites.length}%`, transform: `translateX(${index * 100}%)` }}
        />
      </div>
    </section>
  );
}
