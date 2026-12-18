import type { Metadata } from "next";
import { Suspense } from "react";
import { Harness } from "./Harness";

export const metadata: Metadata = { title: "Versões do topo", robots: { index: false } };

export default function PrototypePage() {
  return (
    <Suspense>
      <Harness />
    </Suspense>
  );
}
