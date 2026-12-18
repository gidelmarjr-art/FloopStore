"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { products } from "@/data/products";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const faces = products.slice(1, 4);

/** Convite para a loja: um campo com vento, gravado em loop a partir dos nossos modelos. */
export function EnterShop() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const node = video.current!;
    // O vídeo só é baixado perto da tela, na proporção certa, e para quando sai dela.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return node.pause();
        if (!node.src) {
          node.src = window.matchMedia("(min-width: 48rem)").matches
            ? "/videos/field-wide.mp4"
            : "/videos/field-tall.mp4";
          node.defaultPlaybackRate = node.playbackRate = 0.6;
        }
        node.play().catch(() => {});
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="panel relative isolate mb-3 overflow-hidden bg-[#1a5dab] text-white">
      <picture>
        <source media="(min-width: 48rem)" srcSet="/images/field/wide.webp" />
        {}
        <img
          src="/images/field/tall.webp"
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover object-[70%_100%]"
        />
      </picture>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className="field-video absolute inset-0 -z-10 size-full object-cover object-[70%_100%]"
        onPlaying={(event) => (event.currentTarget.dataset.on = "")}
      />
      <div className="flex min-h-[44rem] flex-col items-start px-6 pt-10 pb-10 md:min-h-[min(42vw,44rem)] md:pt-[min(4.5vw,4.5rem)] md:px-12 lg:px-16">
        <div className="reveal flex items-center gap-4">
          <p className="text-lg font-semibold">{products.length} modelos na loja</p>
          <div aria-hidden className="flex -space-x-3">
            {faces.map((product) => (
              <span
                key={product.id}
                className="grid size-11 place-items-center rounded-full border-2 border-white"
                style={{ background: product.ground }}
              >
                <Image src={product.image} alt="" width={80} height={60} className="w-9" />
              </span>
            ))}
          </div>
        </div>
        <h2 className="reveal mt-6 text-[min(11vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.04em] lg:mt-8 lg:text-[min(5vw,5.5rem)]">
          Entre na loja e <br />
          ache o seu par
        </h2>
        <p className="reveal mt-4 max-w-md text-lg md:max-w-[14.5rem] lg:mt-6 lg:max-w-xs xl:max-w-md xl:text-xl">
          Filtre por número, cor e preço. Depois gire o tênis em 3D e veja cada lado antes de comprar.
        </p>
        <Link
          href="/loja"
          className="arrow-button press text-ink mt-6 inline-flex min-h-16 items-center gap-5 rounded-full bg-[var(--brand)] py-2 pr-2 pl-7 text-lg font-bold lg:mt-9"
        >
          Ver os produtos
          <span aria-hidden className="bg-ink grid size-12 place-items-center rounded-full text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" className="size-5">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
