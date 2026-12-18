import Link from "next/link";
import { products } from "@/data/products";
import { support } from "@/data/support";
import { terms } from "@/data/terms";
import { Logo } from "./Logo";

const groups = [
  {
    title: "Comprar",
    links: [
      { href: "/loja", label: "Todos os tênis" },
      { href: "/#favoritos", label: "Favoritos da casa" },
      { href: "/#dunk", label: "Cores do Dunk" },
      { href: "/loja?preco=ate-900", label: "Até R$ 900" },
    ],
  },
  {
    title: "Por uso",
    links: ["Lifestyle", "Corrida", "Skate", "Basquete", "Trilha"].map((name) => ({
      href: `/loja?categoria=${name}`,
      label: name,
    })),
  },
  {
    title: "Ajuda",
    links: [
      { href: "/#medidas", label: "Guia de medidas" },
      { href: "/#duvidas", label: "Entrega e frete" },
      { href: "/#duvidas", label: "Trocas e devoluções" },
      { href: "/#duvidas", label: "Pagamento" },
    ],
  },
];

const credits = [...new Map(products.map(({ credit }) => [credit.url, credit])).values()];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden rounded-t-[2rem] bg-[var(--brand)] lg:rounded-t-[3rem] px-5 pt-12 lg:px-8 lg:pt-16">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-xl font-extrabold lg:text-2xl">{title}</h2>
            <ul className="mt-2">
              {links.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="nav press flex min-h-11 w-fit items-center lg:text-lg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-xl font-extrabold lg:text-2xl">Atendimento</h2>
          <a
            href={`mailto:${support.email}`}
            className="press mt-2 flex min-h-11 w-fit items-center font-bold underline underline-offset-4 lg:text-lg"
          >
            {support.email}
          </a>
          <p className="lg:text-lg">{support.hours}</p>
          <p className="lg:text-lg">{support.reply}</p>
          <p className="mt-4 lg:text-lg">
            Pix com {terms.pixDiscount * 100}% de desconto, cartão em até {terms.installments}x sem juros ou
            boleto
          </p>
        </div>
      </div>
      <div className="mt-12">
        <div className="text-sm">
          <p className="max-w-xl text-base">
            A FloopStore é uma loja fictícia, criada para portfólio e sem vínculo com a Nike. Preços, prazos e
            condições são ilustrativos, e nenhuma compra é cobrada.
          </p>
          <h2 className="mt-6 text-base font-bold">Modelos 3D</h2>
          <ul className="mt-1 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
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
