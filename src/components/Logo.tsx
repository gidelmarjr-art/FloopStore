/** Nome da loja. Os dois "o" se encostam e formam um loop. */
export function Logo({ short = false }: { short?: boolean }) {
  return (
    <>
      <span className="sr-only">FloopStore</span>
      <span aria-hidden>
        Fl<span className="loop">oo</span>p{!short && "Store"}
      </span>
    </>
  );
}
