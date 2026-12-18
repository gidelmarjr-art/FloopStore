import Link from "next/link";
import { BagButton } from "./BagButton";

const links = [
  { href: "/", label: "Favoritos" },
  { href: "/loja", label: "Loja" },
];

export function SiteHeader({ current, className = "" }: { current?: string; className?: string }) {
  return (
    <header
      className={`pointer-events-none flex items-center justify-between gap-2 px-5 pt-4 lg:px-8 lg:pt-6 ${className}`}
    >
      <Link href="/" className="press pointer-events-auto flex min-h-11 items-center text-xl font-extrabold">
        Nike Store
      </Link>
      <nav aria-label="Principal" className="pointer-events-auto ml-auto flex lg:mr-6">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={current === href ? "page" : undefined}
            className={`nav press min-h-11 items-center px-2 font-semibold lg:px-3 ${href === "/" ? "hidden sm:flex" : "flex"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <BagButton />
    </header>
  );
}
