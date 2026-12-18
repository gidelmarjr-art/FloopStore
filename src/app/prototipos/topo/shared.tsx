"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

/** Chama `draw(dt)` a cada quadro, só enquanto o elemento está na tela. */
export function useFrameLoop(element: RefObject<HTMLElement | null>, draw: (dt: number) => void) {
  const latest = useRef(draw);
  useEffect(() => {
    latest.current = draw;
  });
  useEffect(() => {
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      latest.current(Math.min(0.05, last ? (now - last) / 1000 : 0.016));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(element.current!);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [element]);
}

export function HeroActions({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <div
      className={`hero-up actions pointer-events-auto flex flex-wrap gap-2 ${className}`}
      style={{ "--d": "400ms" } as CSSProperties}
    >
      <a
        href="#favoritos"
        className={`press grid min-h-14 place-items-center px-6 text-lg font-bold ${light ? "text-ink bg-white" : "bg-ink text-white"}`}
        onClick={(event) => {
          event.preventDefault();
          document
            .getElementById("favoritos")!
            .scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
        }}
      >
        Ver os favoritos
      </a>
      <Link href="/loja" className="nav press grid min-h-14 place-items-center px-4 text-lg font-bold">
        Ir para a loja
      </Link>
    </div>
  );
}

export function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="nav press pointer-events-auto min-h-11 px-3 font-semibold"
      onClick={onToggle}
    >
      {paused ? "Continuar" : "Pausar"}
    </button>
  );
}
