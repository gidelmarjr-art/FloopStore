import { formatPrice, products } from "./products";

type Photo = { src: string; width: number; height: number; href: string; title: string; note: string };

const price = (id: string) => formatPrice(products.find((product) => product.id === id)!.price);

/** Foto em pé (4:5), quadrada ou deitada, sempre com 1200 px de altura. */
function photo(file: string, width: number, id: string, title: string): Photo {
  return {
    src: `/images/photos/${file}.webp`,
    width,
    height: 1200,
    href: `/tenis/${id}`,
    title,
    note: price(id),
  };
}

/** Fotos da abertura. A primeira fica no meio da tela quando a página abre. */
export const photos: Photo[] = [
  photo("jordan", 960, "jordan1", "Air Jordan 1 High"),
  photo("rosa", 1200, "dunkrosa", "Dunk Low Rosa"),
  photo("trigo", 960, "dunktrigo", "Dunk Low Trigo"),
  {
    src: "/images/photos/fila.webp",
    width: 1680,
    height: 1200,
    href: "/#dunk",
    title: "Dunk Low",
    note: "Sete cores",
  },
  photo("verde", 960, "dunkverdeamarelo", "Dunk Low Verde"),
  photo("airmax", 960, "airmax95", "Air Max 95"),
  photo("branco", 1200, "airforce", "Air Force 1"),
  photo("trail", 960, "pegasustrail", "Pegasus Trail"),
  photo("lebron", 1200, "lebron9", "LeBron 9 P.S. Elite"),
  photo("preto", 960, "dunkpreto", "Dunk Low Preto"),
];
