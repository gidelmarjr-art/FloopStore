"use client";

import Link from "next/link";
import { useState } from "react";
import { footLengths, questions, support, topics, type Topic } from "@/data/support";

const ticket = `mailto:${support.email}?subject=${encodeURIComponent("Chamado: preciso de ajuda")}&body=${encodeURIComponent(
  "Número do pedido (se já comprou):\nModelo e tamanho:\nO que aconteceu:\n",
)}`;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

/** Dúvidas por assunto, com um cartão de atendimento que fica à vista durante a leitura. */
export function Questions() {
  const [topic, setTopic] = useState<Topic | "Todas">("Todas");
  const list = questions.filter((item) => topic === "Todas" || item.topic === topic);

  return (
    <section id="duvidas" className="faq panel bg-ink text-white">
      <div className="grid gap-x-16 gap-y-12 px-5 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8 lg:py-32">
        <div className="self-start lg:sticky lg:top-12">
          <h2 className="reveal text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] lg:text-[min(5vw,6rem)]">
            Suas dúvidas,
            <br />
            respondidas
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/75 lg:mt-7">
            As respostas rápidas estão aqui. Faltou alguma? Escreva para{" "}
            <a
              className="font-bold text-white underline-offset-4 hover:underline"
              href={`mailto:${support.email}`}
            >
              {support.email}
            </a>{" "}
            e uma pessoa responde.
          </p>

          <div className="mt-8 max-w-md rounded-2xl bg-[#271a1d] p-5">
            <div className="flex items-center gap-4">
              <span className="text-ink grid size-12 shrink-0 place-items-center rounded-full bg-white">
                <svg {...stroke} className="size-6">
                  <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12Z" />
                </svg>
              </span>
              <div>
                <h3 className="text-lg font-bold">Fale com uma pessoa</h3>
                <p className="flex items-center gap-1.5 text-white/75">
                  <svg {...stroke} className="size-4 shrink-0">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  {support.reply}
                </p>
              </div>
            </div>
            <a
              href={ticket}
              className="ticket press text-ink mt-5 flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-6 text-lg font-bold"
            >
              Abrir um chamado
              <svg {...stroke} className="ticket-arrow size-5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <p className="mt-4 text-center text-white/75">{support.hours}</p>
          </div>
        </div>

        <div className="min-w-0">
          <div role="group" aria-label="Filtrar dúvidas por assunto" className="-mx-1 flex flex-wrap gap-1">
            {(["Todas", ...topics] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === topic}
                className="topic press min-h-11 rounded-full px-4 font-semibold"
                onClick={() => setTopic(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-4 lg:mt-6">
            {list.map(({ question, answer, list: points, link, sizes }) => (
              <details key={question} name="duvidas" className="question border-b border-white/20">
                <summary className="flex min-h-16 items-center justify-between gap-4 py-5 text-lg font-bold lg:text-xl">
                  {question}
                  <svg {...stroke} className="chevron size-6 shrink-0">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <div className="max-w-2xl pb-7 text-lg text-white/80">
                  <p>{answer}</p>
                  {points && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5">
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {sizes && (
                    <div className="mt-5 overflow-x-auto rounded-2xl">
                      <table className="w-full text-center text-base tabular-nums lg:text-lg">
                        <caption className="mb-3 text-left text-base">Comprimento aproximado do pé</caption>
                        <tbody>
                          <tr className="text-ink bg-white">
                            <th scope="row" className="py-2.5 pr-1 pl-2 text-left lg:pl-3">
                              Número
                            </th>
                            {footLengths.map(([size]) => (
                              <td key={size} className="px-0.5 font-bold lg:px-2">
                                {size}
                              </td>
                            ))}
                          </tr>
                          <tr className="bg-[#271a1d] text-white">
                            <th scope="row" className="py-2.5 pr-1 pl-2 text-left lg:pl-3">
                              cm
                            </th>
                            {footLengths.map(([size, length]) => (
                              <td key={size} className="px-0.5 lg:px-2">
                                {length}
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                  {link && (
                    <Link
                      href={link.href}
                      className="mt-3 inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
