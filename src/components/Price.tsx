"use client";

import NumberFlow from "@number-flow/react";

/** Preço em que os dígitos rolam quando o valor muda. */
export function Price({ value }: { value: number }) {
  return <NumberFlow value={value} locales="pt-BR" format={{ style: "currency", currency: "BRL" }} />;
}
