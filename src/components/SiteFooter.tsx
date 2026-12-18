import Link from "next/link";
import { products } from "@/data/products";
import { Logo } from "./Logo";

const links = [
  { href: "/loja", label: "Todos os tênis" },
  { href: "/#favoritos", label: "Favoritos da casa" },
  { href: "/#dunk", label: "Cores do Dunk" },
  { href: "/#duvidas", label: "Dúvidas" },
];

const credits = [...new Map(products.map(({ credit }) => [credit.url, credit])).values()];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-[var(--brand)] px-5 pt-12 lg:px-8 lg:pt-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <nav aria-label="Rodapé" className="-ml-2 grid content-start justify-items-start">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav press flex min-h-11 items-center px-2 text-xl font-bold lg:text-2xl"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="max-w-xl text-base">
            A FloopStore é uma loja fictícia, criada para portfólio e sem vínculo com a Nike. Preços, prazos e
            condições são ilustrativos, e nenhuma compra é cobrada.
          </p>
          <h2 className="mt-6 text-base font-bold">Modelos 3D</h2>
          <ul className="mt-1 grid gap-x-8 sm:grid-cols-2">
            {credits.map(({ title, author, url }) => (
              <li key={url} className="py-1">
                <a className="underline" href={url}>
                  {title}
                </a>
                , de {author}
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-xl">
            Todos com licença{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">
              CC BY 4.0
            </a>
            , adaptados: malha simplificada, alinhada e recomprimida. As outras cores do Dunk Low são
            repinturas do mesmo modelo.
          </p>
        </div>
      </div>
      <p className="mt-10 -mb-[0.13em] text-center text-[36vw] leading-[0.95] font-extrabold tracking-[-0.06em]">
        <Logo short />
      </p>
    </footer>
  );
}
