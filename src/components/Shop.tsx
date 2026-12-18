"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, type MouseEvent } from "react";
import { formatPrice, products, type Product } from "@/data/products";
import { motion } from "@/lib/motion";
import { useStage } from "@/store/stage";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const categories = [...new Set(products.map((product) => product.category))].sort((a, b) =>
  a.localeCompare(b, "pt-BR"),
);

const orders: Record<string, { label: string; compare?: (a: Product, b: Product) => number }> = {
  "": { label: "Favoritos primeiro" },
  menor: { label: "Menor preço", compare: (a, b) => a.price - b.price },
  maior: { label: "Maior preço", compare: (a, b) => b.price - a.price },
  nome: { label: "Nome, de A a Z", compare: (a, b) => a.name.localeCompare(b.name, "pt-BR") },
};

function find(query: string, category: string, order: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const found = products.filter((product) => {
    const text = normalize(`${product.name} ${product.word} ${product.category} ${product.summary}`);
    return (!category || product.category === category) && words.every((word) => text.includes(word));
  });
  const compare = orders[order]?.compare;
  return compare ? found.sort(compare) : found;
}

/** Busca, filtro e ordem ficam no endereço: dá para compartilhar e voltar sem perder. */
export function ShopFromUrl() {
  const params = useSearchParams();
  return (
    <Shop
      query={params.get("busca") ?? ""}
      category={params.get("categoria") ?? ""}
      order={params.get("ordem") ?? ""}
    />
  );
}

export function Shop({
  query = "",
  category = "",
  order = "",
}: {
  query?: string;
  category?: string;
  order?: string;
}) {
  const enter = useStage((state) => state.enter);
  const setIndex = useStage((state) => state.setIndex);
  const results = find(query, category, order);

  useEffect(() => enter("shop"), [enter]);

  const set = (values: Record<string, string>) => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  };

  // O tênis 3D parte do cartão clicado e viaja até a página dele.
  const onOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    motion.origin = event.currentTarget.querySelector("img")!.getBoundingClientRect();
  };

  return (
    <div className="px-5 pb-20 lg:px-8">
      <div className="mt-8 grid gap-x-10 gap-y-6 lg:mt-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div role="group" aria-label="Filtrar por uso" className="-mx-3 flex flex-wrap">
          {["", ...categories].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === category}
              className="filter press min-h-11 px-3 text-lg font-semibold"
              onClick={() => set({ categoria: item })}
            >
              {item || "Todos"}{" "}
              <span className="tabular-nums">
                ({item ? products.filter((product) => product.category === item).length : products.length})
              </span>
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:w-[32rem]">
          <label className="grid gap-1 text-sm font-semibold">
            Buscar
            <input
              type="search"
              className="field"
              value={query}
              placeholder="Modelo, uso ou cor"
              onChange={(event) => set({ busca: event.target.value })}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Ordenar
            <select className="field" value={order} onChange={(event) => set({ ordem: event.target.value })}>
              {Object.entries(orders).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p role="status" className="sr-only">
        {results.length === 1 ? "1 tênis encontrado" : `${results.length} tênis encontrados`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-12">
          {results.map((product, i) => (
            <li key={product.id} className="rise">
              <Link
                href={`/tenis/${product.id}`}
                className="tile block"
                onClick={onOpen}
                onPointerEnter={() => setIndex(products.indexOf(product))}
              >
                <span
                  className="grid aspect-square place-items-center overflow-hidden lg:aspect-[5/4]"
                  style={{ background: product.ground }}
                >
                  <Image
                    src={product.image}
                    alt=""
                    width={640}
                    height={480}
                    sizes="(min-width: 64rem) 33vw, 50vw"
                    loading={i < 3 ? "eager" : "lazy"}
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
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-16 grid justify-items-start gap-5">
          <p className="text-xl">Nenhum tênis encontrado. Confira a escrita ou veja a lista completa.</p>
          <button
            type="button"
            className="press bg-ink min-h-14 px-6 text-lg font-bold text-white"
            onClick={() => set({ busca: "", categoria: "" })}
          >
            Ver todos os tênis
          </button>
        </div>
      )}
    </div>
  );
}
