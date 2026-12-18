"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { products, type Product } from "@/data/products";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { HeroActions, PauseButton, useFrameLoop } from "./shared";

const rows = [0, 1, 2].map((row) => products.filter((_, i) => i % 3 === row));

function Row({ list }: { list: Product[] }) {
  return list.map((product) => (
    <span key={product.id} className="flex items-center">
      <span className="px-[0.12em]">{product.word}</span>
      <Image
        src={product.image}
        alt=""
        width={640}
        height={480}
        loading="eager"
        className="-mx-[0.1em] h-[1.5em] w-auto max-w-none"
      />
    </span>
  ));
}

/** Três fileiras de nomes e tênis que correm em sentidos opostos e aceleram com a rolagem. */
export function EmFila() {
  const stage = useRef<HTMLElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ offset: [0, 0, 0], loop: [1, 1, 1], boost: 0, scroll: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const s = state.current;
    s.scroll = window.scrollY;
    // Mede o comprimento das fileiras só quando ele muda, não a cada quadro.
    const list = tracks.current.filter((track) => track !== null);
    const observer = new ResizeObserver(() => {
      s.loop = list.map((track) => track.offsetWidth / 2);
    });
    for (const track of list) observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useFrameLoop(stage, (dt) => {
    const s = state.current;
    const still = prefersReducedMotion();
    const moved = window.scrollY - s.scroll;
    s.scroll = window.scrollY;
    // A rolagem empurra as fileiras, e o embalo passa aos poucos.
    s.boost += (moved / dt - s.boost) * (1 - Math.exp(-dt * 6));
    const speed = still || paused ? 0 : 70 + Math.abs(s.boost) * 0.6;
    tracks.current.forEach((track, i) => {
      if (!track) return;
      const loop = s.loop[i] || 1;
      s.offset[i] = (s.offset[i] + speed * dt * (1 + i * 0.15)) % loop;
      const x = i % 2 ? s.offset[i] - loop : -s.offset[i];
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    });
  });

  return (
    <section
      ref={stage}
      className="bg-ink relative flex h-svh min-h-[38rem] flex-col overflow-hidden text-white"
    >
      <SiteHeader current="/" className="relative z-30" />
      <div aria-hidden className="flex min-h-0 flex-1 flex-col justify-evenly text-[15svh] lg:text-[17svh]">
        {rows.map((list, i) => (
          <div key={i} className="hero-up h-[1.15em]" style={{ "--d": `${i * 70}ms` } as CSSProperties}>
            <div
              ref={(node) => {
                tracks.current[i] = node;
              }}
              className="flex h-full w-max items-center leading-none font-extrabold tracking-[-0.04em] will-change-transform"
            >
              <Row list={list} />
              <Row list={list} />
            </div>
          </div>
        ))}
      </div>
      <div className="relative z-10 flex flex-col gap-4 px-5 pt-3 pb-24 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-8">
        <div>
          <h1 className="text-4xl leading-none font-extrabold tracking-tight lg:text-5xl">
            Gire antes de calçar
          </h1>
          <p className="mt-3 text-lg text-balance">
            {products.length} tênis Nike em 3D para ver de todos os lados.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PauseButton paused={paused} onToggle={() => setPaused(!paused)} />
          <HeroActions light />
        </div>
      </div>
    </section>
  );
}
