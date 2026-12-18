"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { formatPrice, type Product } from "@/data/products";
import { motion } from "@/lib/motion";

/** Cartão de produto. O tênis 3D parte da imagem clicada e viaja até a página dele. */
export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const onOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    motion.origin = event.currentTarget.querySelector("img")!.getBoundingClientRect();
  };

  return (
    <Link href={`/tenis/${product.id}`} className="tile block" onClick={onOpen}>
      <span
        className="grid aspect-square place-items-center overflow-hidden lg:aspect-[5/4]"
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
      </span>
      <span className="mt-3 block font-bold lg:text-xl">{product.name}</span>
      <span className="block text-sm lg:text-base">
        {product.category}
        {product.favorite && ", favorito da casa"}
      </span>
      <span className="mt-1 block font-semibold tabular-nums">{formatPrice(product.price)}</span>
    </Link>
  );
}
