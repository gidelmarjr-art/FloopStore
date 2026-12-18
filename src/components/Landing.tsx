import type { ReactNode } from "react";
import { Doors } from "./Doors";
import { Favorites } from "./Favorites";
import { Grounds } from "./Grounds";
import { SiteFooter } from "./SiteFooter";

/** Página inicial. Sem `hero`, o arco de favoritos abre a página. */
export function Landing({ hero }: { hero?: ReactNode }) {
  return (
    <>
      <main>
        {hero}
        <Favorites leading={!hero} />
        <Grounds />
        <Doors />
      </main>
      <SiteFooter />
    </>
  );
}
