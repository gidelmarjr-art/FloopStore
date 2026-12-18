import Link from "next/link";
import type { CSSProperties } from "react";
import { PhotoRow } from "./PhotoRow";
import { SiteHeader } from "./SiteHeader";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Abertura: título no centro e uma fileira de fotos que se abre a partir de um monte. */
export function Hero() {
  return (
    <section className="flex h-svh min-h-[42rem] flex-col overflow-hidden bg-white">
      <SiteHeader />
      <div className="px-5 pt-[min(5svh,2.75rem)] pb-[min(5svh,2.75rem)] text-center">
        <h1 className="text-[min(13.2vw,8.5svh)] leading-[0.94] font-extrabold tracking-[-0.05em] lg:text-[min(7vw,12svh)]">
          <span className="hero-line">
            <span>O par certo,</span>
          </span>
          <span className="hero-line" style={delay(80)}>
            <span>visto de perto</span>
          </span>
        </h1>
        <p
          className="hero-up mx-auto mt-4 max-w-[21rem] text-lg leading-snug lg:mt-5 lg:max-w-none lg:text-xl"
          style={delay(220)}
        >
          Tênis originais para ver em 3D, de todos os lados, antes de comprar.
        </p>
        <div className="hero-up mt-5 flex flex-wrap justify-center gap-2 lg:mt-6" style={delay(300)}>
          <Link
            href="/loja"
            className="press bg-ink grid min-h-14 place-items-center px-7 text-lg font-bold text-white"
          >
            Comprar tênis
          </Link>
          <a href="#favoritos" className="nav press grid min-h-14 place-items-center px-4 text-lg font-bold">
            Ver os favoritos
          </a>
        </div>
      </div>
      <PhotoRow />
    </section>
  );
}
