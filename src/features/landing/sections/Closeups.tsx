import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

/** Três lugares para olhar em um tênis, com recortes tirados dos próprios modelos 3D. */
const closeups = [
  {
    id: "jordan1",
    image: "/images/renders/detalhe-costura.webp",
    title: "Costura",
    text: "Siga os pontos em volta do swoosh: eles têm o mesmo tamanho e a mesma distância.",
  },
  {
    id: "dunksb",
    image: "/images/renders/detalhe-etiqueta.webp",
    title: "Etiqueta",
    text: "Olhe a língua por cima e leia o logo de perto.",
  },
  {
    id: "pegasustrail",
    image: "/images/renders/detalhe-sola.webp",
    title: "Sola",
    text: "Vire o tênis e veja o desenho da borracha, que muda em cada modelo.",
  },
];

export function Closeups() {
  return (
    <section className="px-5 py-20 lg:px-8 lg:py-32">
      <div className="reveal grid gap-5 lg:grid-cols-[2fr_1fr] lg:items-end">
        <h2 className="text-4xl leading-none font-extrabold tracking-tight text-balance lg:text-7xl">
          Confira antes de levar
        </h2>
        <p className="max-w-md text-lg text-balance lg:text-xl">
          Em foto, todo tênis parece igual. Em 3D, você chega perto dos detalhes que mostram o que ele é.
        </p>
      </div>
      <ul className="mt-10 grid gap-x-5 gap-y-10 lg:mt-14 lg:grid-cols-12 lg:grid-rows-2">
        {closeups.map(({ id, image, title, text }, i) => {
          const product = products.find((item) => item.id === id)!;
          return (
            <li
              key={id}
              className={`reveal flex flex-col ${i === 0 ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}`}
            >
              <Link
                href={`/tenis/${id}`}
                className="tile flex grow flex-col"
                aria-label={`${title}: ver ${product.name} em 3D`}
              >
                <span
                  className={`relative block grow overflow-hidden rounded-3xl lg:rounded-[2.25rem] ${i === 0 ? "min-h-[62vw] lg:min-h-[34rem]" : "min-h-[50vw] lg:min-h-[17rem]"}`}
                  style={{ background: product.ground }}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 60vw, 100vw"
                    className="tile-image object-cover"
                  />
                </span>
              </Link>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight lg:text-3xl">{title}</h3>
              <p className="mt-1 max-w-md lg:text-lg">{text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
