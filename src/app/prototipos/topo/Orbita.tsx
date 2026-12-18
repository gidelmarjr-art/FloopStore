"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { favorites } from "@/data/products";
import { clamp, motion } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";
import { HeroActions, PauseButton, useFrameLoop } from "./shared";

const SPEED = 0.016; // voltas por segundo
const items = favorites.slice(0, 12);

/** Caminho arredondado junto às bordas, amostrado para os tênis andarem com velocidade constante. */
function makePath(a: number, b: number) {
  const points: [number, number, number][] = [];
  let length = 0;
  for (let i = 0; i <= 240; i++) {
    const angle = (i / 240) * Math.PI * 2;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const x = a * Math.sign(c) * Math.abs(c) ** 0.72;
    const y = b * Math.sign(s) * Math.abs(s) ** 0.72;
    if (i) length += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    points.push([x, y, length]);
  }
  return (t: number): [number, number] => {
    const at = (((t % 1) + 1) % 1) * length;
    const i = Math.max(
      1,
      points.findIndex((point) => point[2] >= at),
    );
    const [p, q] = [points[i - 1], points[i]];
    const f = (at - p[2]) / (q[2] - p[2] || 1);
    return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
  };
}

type Item = { x: number; y: number; turn: number; scale: number; opacity: number };

/** Órbita do site Leitura em Cristo, com tênis no lugar de livros. */
export function Orbita() {
  const router = useRouter();
  const stage = useRef<HTMLElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({
    turn: 0,
    velocity: 0,
    hover: -1,
    born: 0,
    moved: false,
    drag: null as { angle: number; x: number; y: number; time: number } | null,
    now: [] as Item[],
    goals: [] as [number, number][],
  });
  const [size, setSize] = useState<{ w: number; h: number; small: boolean; shoe: number } | null>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(-1);
  const [swap, setSwap] = useState(0);

  useEffect(() => {
    const element = stage.current!;
    const measure = () => {
      const { width: w, height: h } = element.getBoundingClientRect();
      const small = w < 760;
      setSize({ w, h, small, shoe: small ? Math.min(w * 0.4, h * 0.2) : Math.min(w * 0.2, h * 0.33) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const timer = setInterval(() => setSwap((n) => n + 1), 1700);
    return () => clearInterval(timer);
  }, [paused]);

  const path = useMemo(
    () => size && makePath(size.w * (size.small ? 0.62 : 0.41), size.h * (size.small ? 0.4 : 0.41)),
    [size],
  );

  useFrameLoop(stage, (dt) => {
    if (!size || !path) return;
    const s = state.current;
    const still = prefersReducedMotion();
    s.born += dt;
    s.velocity *= Math.exp(-dt * 1.8);
    const rest = paused || still || s.drag ? 0 : s.hover >= 0 ? 0.12 : 1;
    s.turn += dt * (SPEED * rest + s.velocity);
    items.forEach((_, i) => {
      const node = nodes.current[i];
      if (!node) return;
      const [x, y] = path(i / items.length + s.turn);
      const goal = { x, y, turn: Math.sin(i * 2.4) * 13, scale: i === s.hover ? 1.1 : 1, opacity: 1 };
      // No começo, os tênis saem do centro um depois do outro.
      const now = (s.now[i] ??= still
        ? { ...goal }
        : { x: 0, y: size.h * 0.12, turn: -30, scale: 0.05, opacity: 0 });
      const before = s.goals[i];
      s.goals[i] = [x, y];
      if (!still && s.born < 0.35 + i * 0.07) return;
      // O tênis anda junto com o lugar dele; assim a órbita não encolhe quando gira rápido.
      if (before) {
        now.x += x - before[0];
        now.y += y - before[1];
      }
      const follow = still ? 1 : 1 - Math.exp(-dt * 6.5);
      for (const key of ["x", "y", "turn", "scale", "opacity"] as const)
        now[key] += (goal[key] - now[key]) * follow;
      node.style.transform = `translate(-50%, -50%) translate3d(${now.x.toFixed(2)}px, ${now.y.toFixed(2)}px, 0) rotate(${now.turn.toFixed(2)}deg) scale(${now.scale.toFixed(4)})`;
      node.style.opacity = now.opacity.toFixed(3);
    });
  });

  const angleAt = (event: PointerEvent) => {
    const box = stage.current!.getBoundingClientRect();
    return Math.atan2(
      (event.clientY - box.top - box.height / 2) / box.height,
      (event.clientX - box.left - box.width / 2) / box.width,
    );
  };
  const onPointerDown = (event: PointerEvent) => {
    const s = state.current;
    s.moved = false;
    if (event.button !== 0) return;
    s.drag = { angle: angleAt(event), x: event.clientX, y: event.clientY, time: event.timeStamp };
  };
  const onPointerMove = (event: PointerEvent) => {
    const s = state.current;
    if (event.pointerType === "mouse") {
      // A etiqueta passa para a esquerda do cursor quando não cabe à direita.
      const box = stage.current!.getBoundingClientRect();
      const x = event.clientX - box.left;
      const own = label.current!.offsetWidth;
      const left = x + 16 + own > box.width ? x - own - 10 : x + 16;
      label.current!.style.transform = `translate(${left}px, ${event.clientY - box.top + 18}px)`;
    }
    if (!s.drag) return;
    if (!s.moved) {
      if (Math.hypot(event.clientX - s.drag.x, event.clientY - s.drag.y) < 6) return;
      s.moved = true;
      stage.current!.setPointerCapture(event.pointerId);
    }
    const angle = angleAt(event);
    let delta = angle - s.drag.angle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    const turns = delta / (Math.PI * 2);
    s.turn += turns;
    s.velocity = clamp(turns / Math.max(0.008, (event.timeStamp - s.drag.time) / 1000), -1.2, 1.2);
    s.drag.angle = angle;
    s.drag.time = event.timeStamp;
  };
  const onPointerUp = () => {
    state.current.drag = null;
    // Só depois do clique que encerra o arraste, para ele não abrir um tênis.
    setTimeout(() => {
      state.current.moved = false;
    });
  };
  const point = (i: number) => {
    state.current.hover = i;
    setHover(i);
  };

  const inline = items[swap % items.length];
  return (
    <section
      ref={stage}
      className="orbit relative h-svh min-h-[38rem] cursor-grab touch-pan-y overflow-hidden bg-white select-none active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <SiteHeader current="/" className="absolute inset-x-0 top-0 z-30" />
      <div className="pointer-events-none absolute inset-0 z-10 grid content-center justify-items-center gap-5 px-4 text-center">
        <h1
          aria-label="Gire antes de calçar"
          className="text-[min(12.5vw,10svh)] leading-[0.98] font-extrabold tracking-[-0.05em] whitespace-nowrap lg:text-[clamp(3.25rem,min(7.2vw,12.5svh),8rem)]"
        >
          <span aria-hidden className="line hero-line">
            <span>
              Gire{" "}
              <span className="relative -mb-[0.08em] inline-block h-[0.8em] w-[1.1em] perspective-[5em]">
                <span
                  key={swap}
                  className="hero-swap absolute inset-0 grid place-items-center"
                  style={{ background: inline.ground }}
                >
                  <Image src={inline.image} alt="" width={160} height={120} />
                </span>
              </span>{" "}
              antes
            </span>
          </span>
          <span aria-hidden className="line hero-line" style={{ "--d": "100ms" } as CSSProperties}>
            <span>de calçar</span>
          </span>
        </h1>
        <p
          className="lead hero-up max-w-[17rem] text-lg text-balance lg:max-w-sm lg:text-xl"
          style={{ "--d": "300ms" } as CSSProperties}
        >
          {items.length} tênis Nike em 3D para ver de todos os lados.
        </p>
        <HeroActions className="justify-center" />
      </div>

      <div className="orbit-books absolute top-1/2 left-1/2">
        {size &&
          items.map((product, i) => (
            <button
              key={product.id}
              ref={(node) => {
                nodes.current[i] = node;
              }}
              type="button"
              aria-label={`Abrir ${product.name}`}
              className="absolute z-20 will-change-transform"
              style={{ width: size.shoe, opacity: 0 }}
              onClick={(event) => {
                if (state.current.moved) return;
                motion.origin = event.currentTarget.getBoundingClientRect();
                router.push(`/tenis/${product.id}`);
              }}
              onPointerEnter={(event) => event.pointerType === "mouse" && point(i)}
              onPointerLeave={() => point(-1)}
              onFocus={() => point(i)}
              onBlur={() => point(-1)}
              onDragStart={(event) => event.preventDefault()}
            >
              <Image
                src={product.image}
                alt=""
                width={640}
                height={480}
                loading="eager"
                sizes="24rem"
                draggable={false}
              />
            </button>
          ))}
      </div>

      <div className="absolute right-2 bottom-3 z-20 lg:right-5 lg:bottom-5">
        <PauseButton paused={paused} onToggle={() => setPaused(!paused)} />
      </div>
      <div
        ref={label}
        aria-hidden
        data-on={hover >= 0}
        className="hero-tag bg-ink pointer-events-none absolute top-0 left-0 z-30 px-3 py-2 font-semibold whitespace-nowrap text-white"
      >
        {items[hover]?.name}
      </div>
    </section>
  );
}
