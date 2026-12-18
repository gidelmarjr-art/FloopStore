"use client";

import "./picker.css";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Landing } from "@/components/Landing";
import { DePerto } from "./DePerto";
import { EmFila } from "./EmFila";
import { Orbita } from "./Orbita";

const variants = [
  { name: "Órbita", Hero: Orbita },
  { name: "Perto", Hero: DePerto },
  { name: "Fila", Hero: EmFila },
];

export function Harness() {
  const param = Number(useSearchParams().get("v")) || 1;
  const current = Math.min(variants.length, Math.max(1, param)) - 1;
  const [run, setRun] = useState(0);
  const picker = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);

  const show = useCallback((i: number) => {
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(i + 1));
    window.history.replaceState(null, "", url);
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const move = () => {
      const item = picker.current!.querySelector<HTMLElement>("[data-active]")!;
      highlight.current!.style.width = `${item.offsetWidth}px`;
      highlight.current!.style.transform = `translateX(${item.offsetLeft}px)`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [current]);

  useEffect(() => {
    // O destaque só desliza depois da primeira pintura.
    const frame = requestAnimationFrame(() => picker.current?.setAttribute("data-ready", ""));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.defaultPrevented || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (target.isContentEditable || event.metaKey || event.ctrlKey || event.altKey) return;
      const number = Number(event.key);
      if (number >= 1 && number <= variants.length) show(number - 1);
      else if (event.key === "ArrowRight") show((current + 1) % variants.length);
      else if (event.key === "ArrowLeft") show((current - 1 + variants.length) % variants.length);
      else if (event.key.toLowerCase() === "r") setRun((n) => n + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, show]);

  const { Hero } = variants[current];
  return (
    <>
      <Landing hero={<Hero key={`${current}-${run}`} />} />
      <nav ref={picker} className="proto-picker" aria-label="Prototype variants">
        <span ref={highlight} className="proto-picker-highlight" aria-hidden="true" />
        {variants.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            className="proto-picker-item"
            data-active={i === current ? "" : undefined}
            aria-current={i === current ? "true" : undefined}
            onClick={() => show(i)}
          >
            {name}
          </button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button
          type="button"
          className="proto-picker-item proto-picker-replay"
          aria-label="Replay animation (R)"
          onClick={() => setRun((n) => n + 1)}
        >
          ↻
        </button>
      </nav>
    </>
  );
}
