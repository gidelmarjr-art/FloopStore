import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Shop, ShopFromUrl } from "@/features/shop/Shop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SizeGuide } from "@/components/SizeGuide";
import { Terms } from "@/components/Terms";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Loja",
  description: "Todos os tênis da FloopStore, com filtro por marca, número, cor, uso e preço.",
};

export default function ShopPage() {
  return (
    <>
      <SiteHeader current="/loja" />
      <main>
        <nav aria-label="Você está em" className="mt-4 px-5 lg:mt-6 lg:px-8">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="press flex min-h-11 items-center underline underline-offset-4">
                Início
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-semibold">
              Loja
            </li>
          </ol>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-5 lg:px-8">
          <h1 className="text-6xl leading-[0.9] font-extrabold tracking-[-0.04em] lg:text-[8rem]">Loja</h1>
          <p className="max-w-md text-lg">
            {products.length} modelos originais, do 37 ao 43. Abra qualquer um para girar em 3D antes de
            escolher o número.
          </p>
        </div>
        <Suspense fallback={<Shop />}>
          <ShopFromUrl />
        </Suspense>
        <SizeGuide />
        <Terms />
      </main>
      <SiteFooter />
    </>
  );
}
