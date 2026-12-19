"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { brands, products, sizes } from "@/data/products";
import { support } from "@/data/support";
import { terms } from "@/data/terms";
import { BagButton } from "@/features/bag/BagButton";
import { Logo } from "./Logo";

const links = [
  { href: "/loja", label: "Loja" },
  { href: "/#favoritos", label: "Favoritos" },
  { href: "/#medidas", label: "Medidas" },
  { href: "/#duvidas", label: "Dúvidas" },
];

const notices = [
  `Frete grátis a partir de R$ ${terms.freeShipping}`,
  `${terms.installments}x sem juros no cartão`,
  `${terms.pixDiscount * 100}% de desconto no Pix`,
  `Primeira troca grátis em ${terms.exchangeDays} dias`,
];

const uses = [...new Set(products.map((product) => product.category))].sort((a, b) =>
  a.localeCompare(b, "pt-BR"),
);
const prices = [
  { href: "/loja?preco=ate-900", label: "Até R$ 900" },
  { href: "/loja?preco=900-1200", label: "R$ 900 a R$ 1.200" },
  { href: "/loja?preco=mais-1200", label: "Acima de R$ 1.200" },
];

function Search({ className = "", onDone }: { className?: string; onDone: () => void }) {
  const router = useRouter();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get("busca")).trim();
    onDone();
    router.push(text ? `/loja?busca=${encodeURIComponent(text)}` : "/loja");
  };
  return (
    <form role="search" action="/loja" className={`relative ${className}`} onSubmit={submit}>
      <input
        type="search"
        name="busca"
        aria-label="Buscar tênis"
        placeholder="Buscar marca, modelo ou cor"
        className="field text-ink pr-14"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="press text-ink absolute inset-y-0 right-1 grid w-11 place-items-center rounded-full"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          className="size-5"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
    </form>
  );
}

/**
 * Cabeçalho da loja. Ao descer ele sai do caminho; ao subir, volta.
 * `bare` é a versão da página do tênis, sem fundo, sobre a cena 3D.
 */
export function SiteHeader({
  current,
  bare = false,
  className = "",
}: {
  current?: string;
  bare?: boolean;
  className?: string;
}) {
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (bare) return;
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 6) return;
      setAway(now > last && now > 160);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bare]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPress = (event: PointerEvent) => {
      if (!header.current!.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <>
      {!bare && (
        <div className="bg-ink text-white">
          <ul className="flex h-10 items-center justify-center gap-x-[4vw] overflow-hidden px-5 text-sm font-semibold whitespace-nowrap lg:px-8">
            {notices.map((notice, i) => (
              <li key={notice} className={["", "hidden sm:block", "hidden md:block", "hidden lg:block"][i]}>
                {notice}
              </li>
            ))}
            <li className="hidden xl:block">
              <a href={`mailto:${support.email}`} className="underline underline-offset-4">
                {support.email}
              </a>
            </li>
          </ul>
        </div>
      )}
      <header
        ref={header}
        data-away={away && !open}
        className={`site-header ${bare ? "pointer-events-none relative" : "sticky top-0 z-40 bg-white"} ${className}`}
      >
        <div className="flex h-18 items-center gap-2 px-5 lg:gap-6 lg:px-8">
          <Link
            href="/"
            className="press pointer-events-auto flex min-h-11 items-center text-2xl font-extrabold tracking-tight"
          >
            <Logo />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            className="press pointer-events-auto order-last -mr-2 flex min-h-11 items-center gap-1.5 rounded-full px-3 font-bold lg:order-none lg:mr-0"
            onClick={() => setOpen(!open)}
          >
            <span className="hidden lg:block">Tênis</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className={`menu-chevron hidden size-4 lg:block ${open ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span className="sr-only lg:hidden">Menu</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              className="size-6 lg:hidden"
            >
              <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 8h18M3 16h18"} />
            </svg>
          </button>
          <Search className="pointer-events-auto hidden min-w-0 max-w-md flex-1 lg:block" onDone={close} />
          <nav aria-label="Principal" className="pointer-events-auto ml-auto hidden lg:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={current === href ? "page" : undefined}
                className="nav press flex min-h-11 items-center px-3 font-semibold"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto lg:ml-0">
            <BagButton />
          </div>
        </div>

        <div
          id="menu"
          hidden={!open}
          className="menu text-ink pointer-events-auto absolute inset-x-3 top-full max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl bg-white p-5 lg:inset-x-8 lg:p-8"
          onClick={(event) => (event.target as HTMLElement).closest("a") && close()}
        >
          <Search className="mb-6 lg:hidden" onDone={close} />
          <ul className="mb-6 grid grid-cols-2 gap-x-6 lg:hidden">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="press flex min-h-12 items-center text-2xl font-extrabold tracking-tight"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-[0.6fr_1fr_1fr_1.3fr_1.3fr] lg:gap-x-10">
            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-lg font-bold">Por marca</h2>
              <ul className="mt-1 grid grid-cols-2 gap-x-6 lg:block">
                {brands.map((brand) => (
                  <li key={brand}>
                    <Link
                      href={`/loja?marca=${brand}`}
                      className="nav press flex min-h-11 w-fit items-center"
                    >
                      {brand}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold">Por uso</h2>
              <ul className="mt-1">
                {uses.map((use) => (
                  <li key={use}>
                    <Link
                      href={`/loja?categoria=${use}`}
                      className="nav press flex min-h-11 w-fit items-center"
                    >
                      {use}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold">Por preço</h2>
              <ul className="mt-1">
                {prices.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="nav press flex min-h-11 w-fit items-center">
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/#dunk" className="nav press flex min-h-11 w-fit items-center">
                    Cores do Dunk
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <h2 className="text-lg font-bold">Por número</h2>
              <ul className="mt-3 grid grid-cols-4 gap-1.5">
                {sizes.map((size) => (
                  <li key={size}>
                    <Link href={`/loja?numero=${size}`} className="option press justify-center">
                      {size}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#medidas"
                className="press mt-2 flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
              >
                Descobrir o meu número
              </Link>
            </div>
            <div className="col-span-2 rounded-2xl bg-[#efedee] p-5 lg:col-span-1">
              <h2 className="text-lg font-bold">Atendimento</h2>
              <a
                href={`mailto:${support.email}`}
                className="press flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
              >
                {support.email}
              </a>
              <p>{support.hours}</p>
              <p>{support.reply}</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
