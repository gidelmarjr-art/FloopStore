"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Drive } from "./LoopTrack";
import { SiteHeader } from "./SiteHeader";

const LoopTrack = dynamic(() => import("./LoopTrack"), { ssr: false });

/** Abertura: o loop do nome da loja vira uma pista, e os tênis correm por ela. */
export function Hero() {
  const still = useReducedMotion();
  const drive = useRef<Drive>({ paused: false, held: false });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    drive.current.paused = paused;
  }, [paused]);

  const hold = (held: boolean) => {
    drive.current.held = held;
    if (held) setPaused(false);
  };

  return (
    <section className="relative h-svh min-h-[40rem] overflow-hidden bg-[#8fd0ff]">
      <LoopTrack driveRef={drive} still={still} />
      <SiteHeader className="absolute inset-x-0 top-0 z-30" />
      <div className="pointer-events-none relative z-10 px-5 pt-[5.5rem] lg:px-8 lg:pt-[17svh]">
        <h1 className="text-[min(16.5vw,10svh)] leading-[0.9] font-extrabold tracking-[-0.05em] lg:text-[min(9.4vw,19svh)]">
          <span className="hero-line">
            <span>Gire antes</span>
          </span>
          <span className="hero-line" style={{ "--d": "80ms" } as CSSProperties}>
            <span>de calçar</span>
          </span>
        </h1>
        <p
          className="hero-up mt-4 max-w-[19rem] text-lg leading-snug lg:mt-6 lg:max-w-sm lg:text-xl"
          style={{ "--d": "250ms" } as CSSProperties}
        >
          Tênis originais em 3D. Veja todos os lados, escolha o número e leve.
        </p>
        <div
          className="hero-up mt-4 flex flex-wrap gap-2 lg:mt-6"
          style={{ "--d": "330ms" } as CSSProperties}
        >
          <Link
            href="/loja"
            className="press bg-ink pointer-events-auto grid min-h-14 place-items-center px-6 text-lg font-bold text-white"
          >
            Comprar tênis
          </Link>
          <a
            href="#favoritos"
            className="nav press pointer-events-auto grid min-h-14 place-items-center px-4 text-lg font-bold"
          >
            Ver os favoritos
          </a>
        </div>
      </div>
      {!still && (
        <div className="absolute right-2 bottom-2 z-20 flex lg:right-5 lg:bottom-4">
          <button
            type="button"
            className="nav press min-h-11 touch-none px-3 font-semibold select-none"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              hold(true);
            }}
            onPointerUp={() => hold(false)}
            onPointerCancel={() => hold(false)}
            onKeyDown={(event) => (event.key === " " || event.key === "Enter") && hold(true)}
            onKeyUp={() => hold(false)}
            onBlur={() => hold(false)}
            onContextMenu={(event) => event.preventDefault()}
          >
            Segure para acelerar
          </button>
          <button
            type="button"
            className="nav press min-h-11 px-3 font-semibold"
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Continuar" : "Pausar"}
          </button>
        </div>
      )}
    </section>
  );
}
