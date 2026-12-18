/** Condições de EXEMPLO, usadas em toda a loja. Troque pelas reais antes de vender. */
export const terms = {
  freeShipping: 900,
  installments: 10,
  pixDiscount: 0.05,
  exchangeDays: 30,
};

export const pixPrice = (price: number) => Math.round(price * (1 - terms.pixDiscount) * 100) / 100;
export const installment = (price: number) => Math.ceil((price / terms.installments) * 100) / 100;
