import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop, ShopFromUrl } from "@/components/Shop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Loja", description: "Todos os tênis para ver em 3D." };

export default function ShopPage() {
  return (
    <>
      <SiteHeader current="/loja" />
      <main>
        <h1 className="mt-6 px-5 text-6xl leading-none font-extrabold tracking-tight lg:mt-10 lg:px-8 lg:text-[9rem]">
          Loja
        </h1>
        <Suspense fallback={<Shop />}>
          <ShopFromUrl />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
