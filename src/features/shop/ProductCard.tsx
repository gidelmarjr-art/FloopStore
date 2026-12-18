"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { sizesInStock } from "@/data/inventory";
import { formatPrice, sizes, type Product } from "@/data/products";
import { installment, pixPrice, terms } from "@/data/terms";
import { motion } from "@/features/scene/motion";

/** Cartão de produto. O tênis 3D parte da imagem clicada e viaja até a página dele. */
export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const available = sizesInStock(product.id);
  const missing = sizes.filter((size) => !available.includes(size));

  const onOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    motion.origin = event.currentTarget.querySelector("img")!.getBoundingClientRect();
  };

  return (
    <Link href={`/tenis/${product.id}`} className="tile block" onClick={onOpen}>
      <span
        className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl lg:aspect-[5/4]"
        style={{ background: product.ground }}
      >
        <Image
          src={product.image}
          alt=""
          width={640}
          height={480}
          sizes="(min-width: 64rem) 33vw, 60vw"
          loading={eager ? "eager" : "lazy"}
          className="tile-image w-[88%]"
        />
        {product.price >= terms.freeShipping && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-3 py-1.5 lg:top-4 lg:left-4 text-sm font-bold">
            Frete grátis
          </span>
        )}
      </span>
      <span className="mt-3 block leading-tight font-bold lg:text-xl">{product.name}</span>
      <span className="mt-0.5 block text-sm lg:text-base">
        {product.category}
        {product.favorite && ", favorito da casa"}
      </span>
      <span className="mt-2 block text-lg font-extrabold tabular-nums lg:text-xl">
        {formatPrice(product.price)}
      </span>
      <span className="block text-sm tabular-nums lg:text-base">
        {terms.installments}x de {formatPrice(installment(product.price))} sem juros
      </span>
      <span className="block text-sm font-semibold text-[#14693f] tabular-nums lg:text-base">
        {formatPrice(pixPrice(product.price))} no Pix
      </span>
      <span className="mt-1 block text-sm tabular-nums lg:text-base">
        {missing.length === 0
          ? `Todos os números, do ${sizes[0]} ao ${sizes.at(-1)}`
          : `Números ${available.join(", ")}`}
      </span>
    </Link>
  );
}
