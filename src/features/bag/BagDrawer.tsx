"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Price } from "@/components/Price";
import { formatPrice, products } from "@/data/products";
import { installment, terms } from "@/data/terms";
import { useBag } from "./store";

export function BagDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { items, open, setOpen, change } = useBag();

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });
  const total = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="bag-title"
      className="drawer"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between">
          <h2 id="bag-title" className="text-2xl font-bold">
            Sacola
          </h2>
          <button
            type="button"
            className="press -mr-3 min-h-11 px-3 font-semibold"
            onClick={() => setOpen(false)}
          >
            Fechar
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="mt-8">Sua sacola está vazia. Escolha um tênis e um tamanho para começar.</p>
        ) : (
          <>
            <ul className="mt-6 flex-1 space-y-6 overflow-y-auto">
              {lines.map(({ product, size, quantity }) => (
                <li key={`${product.id}-${size}`} className="flex gap-4">
                  <div
                    className="grid size-24 shrink-0 place-items-center rounded-2xl"
                    style={{ background: product.ground }}
                  >
                    <Image src={product.image} alt="" width={88} height={66} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{product.name}</h3>
                    <p>Tamanho {size}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <div className="-ml-3 flex items-center">
                        <button
                          type="button"
                          className="press size-11 text-xl"
                          aria-label={
                            quantity === 1
                              ? `Remover ${product.name}, tamanho ${size}`
                              : `Diminuir ${product.name}, tamanho ${size}`
                          }
                          onClick={() => change(product.id, size, -1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          className="press size-11 text-xl"
                          aria-label={`Aumentar ${product.name}, tamanho ${size}`}
                          onClick={() => change(product.id, size, 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="tabular-nums">{formatPrice(product.price * quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="pt-6">
              <p className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <Price value={total} />
              </p>
              <p className="text-right tabular-nums">
                ou {terms.installments}x de {formatPrice(installment(total))} sem juros
              </p>
              <p className="mt-2 font-semibold">
                {total >= terms.freeShipping
                  ? "Seu frete é grátis."
                  : `Faltam ${formatPrice(terms.freeShipping - total)} para o frete grátis.`}
              </p>
              <p className="mt-2">Loja fictícia: o pedido termina aqui, sem pagamento.</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
