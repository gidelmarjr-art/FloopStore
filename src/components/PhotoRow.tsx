"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { photos } from "@/data/photos";
import { useReducedMotion } from "@/lib/useReducedMotion";

const DRIFT = 34; // pixels por segundo
const RISE = 0.75; // segundos para o monte de fotos subir
const HOLD = 0.6; // momento em que o monte começa a se abrir
const DEAL = 1.15; // segundos para cada foto chegar ao lugar dela

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - (1 - clamp(t)) ** 4;
const easeInOut = (t: number) => {
  const c = clamp(t);
  return c < 0.5 ? 8 * c ** 4 : 1 - (-2 * c + 2) ** 4 / 2;
};

/**
 * Fileira de fotos da abertura. As fotos sobem empilhadas no centro, se abrem como um baralho
 * até ocupar a tela e seguem andando. Dá para arrastar.
 */
export function PhotoRow() {
  const still = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const motion = useRef({ scroll: 0, speed: 0, age: 0, hover: false, held: false, paused: false, goTo: -1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    motion.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    const row = list.current!;
    const cards = [...row.children] as HTMLElement[];
    const m = motion.current;
    const intro = HOLD + DEAL + 0.4;
    let widths: number[] = [];
    let centers: number[] = [];
    let total = 1;
    let view = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let started = false;

    const measure = () => {
      const gap = window.innerWidth >= 1024 ? 16 : 10;
      view = row.clientWidth;
      widths = cards.map((card) => card.offsetWidth);
      total = 0;
      centers = widths.map((width) => {
        const center = total + width / 2;
        total += width + gap;
        return center;
      });
      // A primeira foto fica no centro quando scroll é zero.
      const first = centers[0];
      centers = centers.map((center) => center - first);
    };
    const fromCenter = (i: number) => {
      const half = total / 2;
      return ((((centers[i] - m.scroll + half) % total) + total) % total) - half;
    };

    const place = () => {
      const order = cards.map((_, i) => i).sort((a, b) => Math.abs(fromCenter(a)) - Math.abs(fromCenter(b)));
      order.forEach((i, rank) => {
        const d = fromCenter(i);
        let x = view / 2 + d - widths[i] / 2;
        let y = 0;
        let turn = 0;
        if (m.age < intro) {
          // No monte, as fotos de trás aparecem giradas, atrás da primeira.
          const side = d < 0 ? -1 : 1;
          const depth = Math.min(2, Math.ceil(rank / 2));
          const open = easeInOut((m.age - HOLD - rank * 0.035) / DEAL);
          const pile = view / 2 - widths[i] / 2 + side * depth * widths[0] * 0.16;
          x = pile + (x - pile) * open;
          y = (1 - easeOut((m.age - rank * 0.05) / RISE)) * row.clientHeight * 1.15;
          turn = side * depth * 6 * (1 - open);
        }
        cards[i].style.zIndex = String(cards.length - rank);
        cards[i].style.transform =
          `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${turn.toFixed(3)}deg)`;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      m.age += dt;
      // As legendas só aparecem quando as fotos já se separaram.
      if (m.age > HOLD + DEAL * 0.75) row.dataset.open = "";
      if (m.goTo >= 0) {
        // Foto alcançada pelo teclado: ela vem para o centro.
        const left = fromCenter(m.goTo);
        m.scroll += still ? left : left * (1 - Math.exp(-9 * dt));
        m.speed = 0;
      } else if (!m.held) {
        const goal = still || m.paused || m.hover || m.age < intro - 0.5 ? 0 : DRIFT;
        m.speed = goal + (m.speed - goal) * Math.exp(-3.2 * dt);
        m.scroll += m.speed * dt;
      }
      place();
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && started) frame = requestAnimationFrame(tick);
    };

    // A entrada só começa quando as primeiras fotos estão prontas, ou depois de 1,5 s.
    const ready = Promise.allSettled(
      [cards[0], cards[1], cards.at(-1)!].map((card) => card.querySelector("img")!.decode()),
    );
    const limit = new Promise((resolve) => setTimeout(resolve, 1500));
    let alive = true;
    Promise.race([ready, limit]).then(() => {
      if (!alive) return;
      started = true;
      if (still) m.age = intro;
      measure();
      place();
      row.dataset.ready = "";
      if (m.age >= intro) row.dataset.open = "";
      run();
    });

    const size = new ResizeObserver(() => {
      measure();
      if (started) place();
    });
    size.observe(row);
    const screen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    screen.observe(row);

    // Arrastar com o mouse ou com o dedo.
    let grab: { x: number; scroll: number; moved: boolean; at: number; lastX: number } | null = null;
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || m.age < intro) return;
      grab = { x: event.clientX, scroll: m.scroll, moved: false, at: event.timeStamp, lastX: event.clientX };
      m.goTo = -1;
    };
    const move = (event: PointerEvent) => {
      if (!grab) return;
      if (!grab.moved && Math.abs(event.clientX - grab.x) < 6) return;
      if (!grab.moved) {
        grab.moved = true;
        m.held = true;
        row.setPointerCapture(event.pointerId);
      }
      m.scroll = grab.scroll - (event.clientX - grab.x);
      const seconds = Math.max(0.004, (event.timeStamp - grab.at) / 1000);
      const speed = (grab.lastX - event.clientX) / seconds;
      m.speed = Math.max(-2600, Math.min(2600, m.speed * 0.6 + speed * 0.4));
      grab.at = event.timeStamp;
      grab.lastX = event.clientX;
    };
    const up = (event: PointerEvent) => {
      if (!grab) return;
      if (grab.moved) {
        if (still || event.timeStamp - grab.at > 80) m.speed = 0;
        // O clique que vem depois de arrastar não abre a foto.
        const block = (click: Event) => {
          click.preventDefault();
          click.stopPropagation();
        };
        row.addEventListener("click", block, { capture: true, once: true });
        setTimeout(() => row.removeEventListener("click", block, { capture: true }), 50);
      }
      m.held = false;
      grab = null;
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") m.hover = true;
    };
    const leave = () => {
      m.hover = false;
      if (grab && !grab.moved) grab = null;
    };
    const focus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      m.goTo = target.matches(":focus-visible") ? cards.findIndex((card) => card.contains(target)) : -1;
    };
    const blur = () => {
      m.goTo = -1;
    };
    row.addEventListener("pointerdown", down);
    row.addEventListener("pointermove", move);
    row.addEventListener("pointerup", up);
    row.addEventListener("pointercancel", up);
    row.addEventListener("pointerenter", enter);
    row.addEventListener("pointerleave", leave);
    row.addEventListener("focusin", focus);
    row.addEventListener("focusout", blur);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      size.disconnect();
      screen.disconnect();
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", move);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", up);
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("pointerleave", leave);
      row.removeEventListener("focusin", focus);
      row.removeEventListener("focusout", blur);
      m.hover = m.held = false;
    };
  }, [still]);

  return (
    <div className="relative min-h-0 flex-1">
      <ul ref={list} aria-label="Tênis em destaque" className="photo-row absolute inset-0">
        {photos.map(({ src, width, height, href, title, note }, i) => (
          <li key={src} style={{ "--ratio": width / height } as CSSProperties}>
            <Link href={href} draggable={false} className="block select-none">
              <span className="photo rounded-3xl bg-[#e9e9ea]">
                <Image
                  src={src}
                  width={width}
                  height={height}
                  alt=""
                  draggable={false}
                  loading={i < 3 || i > 7 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  sizes={`(min-width: 1024px) ${Math.round((50 * width) / height)}vh, ${Math.round((48 * width) / height)}vh`}
                  className="size-full object-cover"
                />
              </span>
              <span className="caption-row flex h-12 items-center justify-between gap-3 font-semibold whitespace-nowrap">
                <span className="min-w-0 truncate">{title}</span>
                <span className="tabular-nums">{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden className="edge z-20" />
      <div aria-hidden className="edge edge-right z-20" />
      {!still && (
        <button
          type="button"
          aria-label={paused ? "Continuar a fileira de fotos" : "Pausar a fileira de fotos"}
          className="photo-pause press absolute right-5 bottom-15 z-30 grid size-11 place-items-center rounded-full bg-white lg:right-8"
          onClick={() => setPaused(!paused)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5">
            <path d={paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
