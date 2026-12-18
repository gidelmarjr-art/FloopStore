/** Símbolo: um cadarço em laço, com um "o" de cada lado. Usa a cor do texto em volta. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="4 20 92 65" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="11.5" strokeLinejoin="round">
        <path d="M50 53C58 60 67 62 72 62C83 62 90 54 90 44C90 34 83 26 73 26C66.5 26 61.7 30.2 57.2 36.2" />
        <path
          strokeLinecap="round"
          d="M50 47 30 79M50 53C42 60 33 62 28 62C17 62 10 54 10 44C10 34 17 26 27 26C37 26 43 36 50 47L70 79"
        />
      </g>
    </svg>
  );
}

/** Nome da loja. Os dois "o" se encostam e formam um loop. */
export function Logo({ short = false }: { short?: boolean }) {
  return (
    <>
      <span className="sr-only">FloopStore</span>
      {!short && <Mark className="mr-2.5 h-7 w-auto shrink-0 max-[359px]:hidden" />}
      <span aria-hidden>
        Fl<span className="loop">oo</span>p{!short && "Store"}
      </span>
    </>
  );
}
