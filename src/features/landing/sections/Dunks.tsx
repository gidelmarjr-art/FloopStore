"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { dunks } from "@/data/products";
import { motion } from "@/features/scene/motion";
import { BuyControls } from "@/features/product/BuyControls";
import { Price } from "@/components/Price";

/** Um modelo, várias cores: trocar a cor muda o ambiente, o preço e o que vai para a sacola. */
export function Dunks() {
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(1);
  const product = dunks[index];

  return (
    <section
      id="dunk"
      className="panel ground grid min-h-svh items-center gap-x-10 gap-y-2 overflow-hidden px-5 py-16 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:px-8 lg:py-12"
      style={{ "--ground": product.ground } as CSSProperties}
    >
      <div className="min-w-0">
        <h2 className="reveal text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] lg:text-[min(6.6vw,11svh)]">
          Um Dunk, <br />
          sete cores
        </h2>
        <div ref={stage} aria-hidden className="relative h-[34svh] lg:h-[50svh]">
          {dunks.map((item, i) => {
            const side = Math.sign(i - index);
            return (
              <Image
                key={item.id}
                src={item.image}
                alt=""
                width={1280}
                height={960}
                sizes="(min-width: 64rem) 60vw, 100vw"
                data-in={i === index}
                className="stepper absolute inset-0 m-auto h-auto w-[min(104vw,50svh)] max-w-none lg:w-[min(56vw,80svh)]"
                style={{
                  transform: side ? `translateX(${side * 45}%) rotate(${side * 10}deg) scale(0.85)` : "none",
                }}
              />
            );
          })}
        </div>
        <fieldset className="relative z-10">
          <legend className="sr-only">Cor</legend>
          <div className="grid grid-cols-7 gap-1 lg:max-w-3xl lg:gap-2">
            {dunks.map((item, i) => (
              <label
                key={item.id}
                className="swatch press grid min-h-11 place-items-center py-1"
                title={item.color}
              >
                <input
                  type="radio"
                  name="dunk"
                  className="sr-only"
                  aria-label={item.color}
                  checked={i === index}
                  onChange={() => setIndex(i)}
                />
                <Image src={item.image} alt="" width={160} height={120} sizes="8rem" />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="relative z-10 mt-4 lg:mt-0">
        <h3 aria-live="polite" className="text-3xl leading-none font-extrabold tracking-tight lg:text-4xl">
          {product.color}
        </h3>
        <p className="mt-3 lg:text-lg">{product.description}</p>
        <p className="mt-3 mb-5 text-2xl font-bold">
          <Price value={product.price} />
        </p>
        <BuyControls key={product.id} product={product} />
        <button
          type="button"
          className="nav press -ml-2 min-h-11 px-2 font-bold"
          onClick={() => {
            const image = stage.current!.querySelector<HTMLElement>("[data-in=true]")!;
            motion.origin = image.getBoundingClientRect();
            router.push(`/tenis/${product.id}`);
          }}
        >
          Girar em 3D
        </button>
      </div>
    </section>
  );
}
