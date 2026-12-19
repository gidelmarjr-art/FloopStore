"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { colorsOf, pairsLeft, palette } from "@/data/inventory";
import { brands, products, sizes, type Product } from "@/data/products";
import { pixPrice, terms } from "@/data/terms";
import { useStage } from "@/features/scene/store";
import { ProductCard } from "./ProductCard";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const categories = [...new Set(products.map((product) => product.category))].sort((a, b) =>
  a.localeCompare(b, "pt-BR"),
);

const prices: Record<string, { label: string; fits: (price: number) => boolean }> = {
  "ate-900": { label: "Até R$ 900", fits: (price) => price < 900 },
  "900-1200": { label: "R$ 900 a R$ 1.200", fits: (price) => price >= 900 && price <= 1200 },
  "mais-1200": { label: "Acima de R$ 1.200", fits: (price) => price > 1200 },
};

const orders: Record<string, { label: string; compare?: (a: Product, b: Product) => number }> = {
  "": { label: "Favoritos primeiro" },
  menor: { label: "Menor preço", compare: (a, b) => a.price - b.price },
  maior: { label: "Maior preço", compare: (a, b) => b.price - a.price },
  nome: { label: "Nome, de A a Z", compare: (a, b) => a.name.localeCompare(b.name, "pt-BR") },
};

/** Cada filtro tem o próprio nome no endereço da página. */
const tests = {
  marca: (product: Product, value: string) => product.brand === value,
  categoria: (product: Product, value: string) => product.category === value,
  numero: (product: Product, value: string) => pairsLeft(product.id, Number(value)) > 0,
  cor: (product: Product, value: string) => colorsOf(product.id).includes(value),
  preco: (product: Product, value: string) => prices[value]?.fits(product.price) ?? true,
};
type Filter = keyof typeof tests;
type Chosen = Partial<Record<Filter | "busca" | "ordem", string>>;
const filters = Object.keys(tests) as Filter[];

function find(chosen: Chosen) {
  const words = normalize(chosen.busca ?? "")
    .split(/\s+/)
    .filter(Boolean);
  const found = products.filter((product) => {
    const text = normalize(
      [
        product.brand,
        product.name,
        product.word,
        product.category,
        product.summary,
        ...colorsOf(product.id),
      ].join(" "),
    );
    return (
      filters.every((key) => !chosen[key] || tests[key](product, chosen[key])) &&
      words.every((word) => text.includes(word))
    );
  });
  const compare = orders[chosen.ordem ?? ""]?.compare;
  return compare ? found.sort(compare) : found;
}

const nameOf = (key: Filter, value: string) =>
  key === "numero" ? `Número ${value}` : key === "preco" ? (prices[value]?.label ?? value) : value;

/** Busca, filtros e ordem ficam no endereço: dá para compartilhar e voltar sem perder. */
export function ShopFromUrl() {
  const params = useSearchParams();
  return <Shop chosen={Object.fromEntries(params)} />;
}

function Group({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div role="group" aria-label={title}>
      <div className="mb-2 flex min-h-11 items-center justify-between">
        <h2 className="text-lg font-bold">{title}</h2>
        {aside}
      </div>
      {children}
    </div>
  );
}

export function Shop({ chosen = {} }: { chosen?: Chosen }) {
  const enter = useStage((state) => state.enter);
  const [showFilters, setShowFilters] = useState(false);
  const results = find(chosen);
  const active = filters.filter((key) => chosen[key]);

  useEffect(() => enter("shop"), [enter]);

  const set = (values: Chosen) => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  };
  const clear = () => set({ busca: "", marca: "", categoria: "", numero: "", cor: "", preco: "" });

  // Quantos tênis sobram se esta opção entrar, mantendo os outros filtros.
  const count = (key: Filter, value: string) => find({ ...chosen, [key]: value }).length;
  const option = (key: Filter, value: string, label: ReactNode, className = "") => {
    const pressed = chosen[key] === value;
    const total = count(key, value);
    return (
      <button
        key={value}
        type="button"
        aria-pressed={pressed}
        disabled={!pressed && total === 0}
        className={`option press disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        onClick={() => set({ [key]: pressed ? "" : value })}
      >
        {label}
      </button>
    );
  };
  const withCount = (key: Filter, value: string, label: ReactNode) => (
    <>
      {label}
      <span className="ml-auto font-normal">{count(key, value)}</span>
    </>
  );

  return (
    <div className="grid items-start gap-x-10 px-5 pb-20 lg:grid-cols-[17rem_minmax(0,1fr)] lg:px-8 lg:pb-28">
      <aside aria-label="Filtros" className="mt-6 lg:mt-12">
        <button
          type="button"
          aria-expanded={showFilters}
          aria-controls="filtros"
          className="press bg-ink rounded-full min-h-14 w-full px-5 text-lg font-bold text-white lg:hidden"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? "Fechar filtros" : "Filtrar"}
          {active.length > 0 && ` (${active.length})`}
        </button>
        <div id="filtros" className={`gap-6 ${showFilters ? "mt-5 grid" : "hidden"} lg:grid`}>
          <Group title="Marca">
            <div className="grid grid-cols-2 gap-1.5">
              {brands.map((item) => option("marca", item, withCount("marca", item, item)))}
            </div>
          </Group>
          <Group title="Uso">
            <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {categories.map((item) => option("categoria", item, withCount("categoria", item, item)))}
            </div>
          </Group>
          <Group
            title="Número"
            aside={
              <a
                href="#medidas"
                className="press flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                Qual é o meu?
              </a>
            }
          >
            <div className="grid grid-cols-4 gap-1.5">
              {sizes.map((size) => option("numero", String(size), size, "justify-center"))}
            </div>
          </Group>
          <Group title="Cor">
            <div className="grid grid-cols-2 gap-1.5">
              {Object.entries(palette).map(([name, color]) =>
                option(
                  "cor",
                  name,
                  <>
                    <span
                      aria-hidden
                      className="size-5 shrink-0 rounded-full"
                      style={{ background: color }}
                    />
                    {name}
                  </>,
                ),
              )}
            </div>
          </Group>
          <Group title="Preço">
            <div className="grid gap-1.5">
              {Object.entries(prices).map(([key, { label }]) =>
                option("preco", key, withCount("preco", key, label)),
              )}
            </div>
          </Group>
        </div>
      </aside>

      <div className="mt-6 min-w-0 lg:mt-12">
        <div className="grid gap-3 sm:grid-cols-[1fr_15rem]">
          <label className="grid gap-1 text-sm font-semibold">
            Buscar
            <input
              type="search"
              className="field"
              value={chosen.busca ?? ""}
              placeholder="Marca, modelo ou cor"
              onChange={(event) => set({ busca: event.target.value })}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Ordenar
            <select
              className="field"
              value={chosen.ordem ?? ""}
              onChange={(event) => set({ ordem: event.target.value })}
            >
              {Object.entries(orders).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex min-h-11 flex-wrap items-center gap-2">
          <p role="status" className="mr-3 text-lg font-bold tabular-nums">
            {results.length === 1 ? "1 tênis" : `${results.length} tênis`}
          </p>
          {active.map((key) => (
            <button
              key={key}
              type="button"
              className="option press"
              aria-label={`Tirar o filtro ${nameOf(key, chosen[key]!)}`}
              onClick={() => set({ [key]: "" })}
            >
              {nameOf(key, chosen[key]!)} <span aria-hidden>×</span>
            </button>
          ))}
          {active.length > 1 && (
            <button type="button" className="nav press min-h-11 px-2 font-semibold" onClick={clear}>
              Limpar tudo
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-9 xl:grid-cols-3 lg:gap-x-5 lg:gap-y-12">
            {results.map((product, i) => (
              <li key={product.id} className="rise">
                <ProductCard product={product} eager={i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 grid justify-items-start gap-5">
            <p className="max-w-md text-xl">
              Nenhum tênis com essa combinação. Tire um dos filtros ou veja a lista completa.
            </p>
            <button
              type="button"
              className="press bg-ink rounded-full min-h-14 px-6 text-lg font-bold text-white"
              onClick={clear}
            >
              Ver todos os tênis
            </button>
          </div>
        )}
        <p className="mt-12 max-w-2xl">
          O preço no Pix já tem {terms.pixDiscount * 100}% de desconto: um tênis de R$ 1.000 sai por{" "}
          {pixPrice(1000).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}. Preços e estoque
          são ilustrativos. Ficou com dúvida?{" "}
          <Link href="/#duvidas" className="font-bold underline underline-offset-4">
            Veja as respostas
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
