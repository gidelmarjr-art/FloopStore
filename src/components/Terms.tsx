import Link from "next/link";
import { terms } from "@/data/terms";

const facts = [
  {
    value: `R$ ${terms.freeShipping}`,
    title: "Frete grátis a partir daqui",
    text: "Abaixo disso, o valor depende do CEP e aparece antes de pagar. O pedido sai em 1 dia útil.",
  },
  {
    value: `${terms.installments}x`,
    title: "Sem juros no cartão",
    text: "A parcela já aparece ao lado do preço de cada tênis, sem surpresa no fim.",
  },
  {
    value: `${terms.pixDiscount * 100}%`,
    title: "De desconto no Pix",
    text: "O pagamento é confirmado na hora e o par entra na fila de envio no mesmo dia.",
  },
  {
    value: `${terms.exchangeDays} dias`,
    title: "Para trocar o número",
    text: "A primeira troca é grátis. Basta o par estar sem uso, na caixa e com as etiquetas.",
  },
];

/** As condições da compra, com os números em primeiro plano. */
export function Terms() {
  return (
    <section className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="reveal flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 className="text-4xl leading-none font-extrabold tracking-tight lg:text-7xl">Comprar é simples</h2>
        <Link
          href="/#duvidas"
          className="press flex min-h-11 items-center text-lg font-bold underline underline-offset-4"
        >
          Ler todas as condições
        </Link>
      </div>
      <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {facts.map(({ value, title, text }) => (
          <div key={value} className="reveal flex flex-col">
            <dt className="order-2 mt-3 text-xl font-bold">{title}</dt>
            <dd className="order-1 text-6xl leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-[#c9340f] lg:text-[min(5.6vw,6.5rem)]">
              {value}
            </dd>
            <dd className="order-3 mt-1 max-w-xs text-lg">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
