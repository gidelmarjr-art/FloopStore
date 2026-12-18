import { products } from "@/data/products";

export function SiteFooter() {
  return (
    <footer className="px-5 pt-10 pb-8 text-sm lg:px-8">
      <p>Projeto conceitual de portfólio, sem vínculo com a Nike. Preços e descrições são ilustrativos.</p>
      <h2 className="mt-5 font-bold">Modelos 3D</h2>
      <ul className="mt-1 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(({ id, credit }) => (
          <li key={id} className="py-1">
            <a className="underline" href={credit.url}>
              {credit.title}
            </a>
            , de {credit.author}
          </li>
        ))}
      </ul>
      <p className="mt-3">
        Todos com licença{" "}
        <a className="underline" href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">
          CC BY 4.0
        </a>
        , adaptados: malha simplificada, alinhada e recomprimida.
      </p>
    </footer>
  );
}
