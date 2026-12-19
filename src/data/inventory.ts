import { sizes } from "./products";

/** Pares de EXEMPLO em estoque, do 37 ao 43. Troque pelo estoque real antes de vender. */
const stock: Record<string, number[]> = {
  dunksb: [0, 2, 4, 6, 5, 3, 0],
  jordan1: [1, 3, 5, 0, 6, 4, 2],
  presto: [4, 4, 0, 5, 3, 0, 1],
  lebron9: [0, 0, 2, 3, 4, 2, 2],
  airforce: [6, 8, 9, 7, 8, 6, 4],
  dunkverde: [3, 0, 5, 4, 2, 1, 0],
  pegasustrail: [0, 3, 4, 5, 4, 3, 2],
  pegasus36: [5, 6, 4, 2, 0, 3, 3],
  airmax95: [0, 1, 2, 0, 3, 2, 1],
  dunkpreto: [8, 9, 12, 10, 9, 7, 5],
  dunkcinza: [4, 5, 6, 6, 3, 0, 2],
  dunkmarinho: [0, 4, 5, 7, 6, 4, 3],
  dunkrosa: [7, 6, 5, 3, 1, 0, 0],
  dunktrigo: [2, 3, 0, 4, 4, 3, 1],
  dunkverdeamarelo: [1, 2, 4, 5, 0, 3, 2],
  dunkcaramelo: [3, 5, 6, 4, 4, 2, 0],
  dunkmilitar: [0, 1, 3, 5, 6, 5, 4],
  dunkprata: [2, 4, 4, 0, 5, 3, 1],
  dunkroyal: [5, 6, 7, 6, 4, 0, 2],
  dunkvinho: [0, 2, 1, 3, 4, 2, 0],
  jordanvermelho: [0, 2, 3, 5, 4, 6, 1],
  jordanroyal: [3, 4, 5, 4, 0, 3, 2],
  jordansombra: [2, 0, 4, 6, 5, 4, 3],
  jordanverde: [1, 3, 2, 4, 3, 0, 0],
  jordanceu: [5, 6, 4, 0, 2, 1, 0],
  airforcebranco: [9, 12, 14, 11, 10, 8, 6],
  airforcepreto: [6, 7, 9, 10, 8, 7, 5],
  airforcetrigo: [0, 2, 4, 5, 3, 2, 1],
  airforcevermelho: [4, 5, 0, 6, 5, 3, 0],
  airforceverde: [2, 3, 5, 4, 0, 2, 1],
};

export const pairsLeft = (id: string, size: number) => stock[id]?.[sizes.indexOf(size)] ?? 0;
export const sizesInStock = (id: string) => sizes.filter((size) => pairsLeft(id, size) > 0);

/** Cores principais de cada modelo, para o filtro da loja. */
export const palette: Record<string, string> = {
  Preto: "#1b1718",
  Branco: "#ffffff",
  Cinza: "#9a9da1",
  Azul: "#3c5fa8",
  Verde: "#2f7d4f",
  Amarelo: "#f2c230",
  Laranja: "#ee7b30",
  Vermelho: "#b3202c",
  Rosa: "#e58bc6",
  Marrom: "#a9793f",
};

const colors: Record<string, string[]> = {
  dunksb: ["Verde", "Marrom", "Laranja"],
  jordan1: ["Vermelho", "Preto", "Branco"],
  presto: ["Preto", "Amarelo"],
  lebron9: ["Cinza", "Rosa", "Verde"],
  airforce: ["Cinza", "Preto", "Verde"],
  dunkverde: ["Verde", "Marrom", "Laranja"],
  pegasustrail: ["Azul", "Laranja", "Vermelho"],
  pegasus36: ["Cinza", "Laranja"],
  airmax95: ["Marrom", "Vermelho", "Branco"],
  dunkpreto: ["Preto", "Branco"],
  dunkcinza: ["Cinza", "Branco"],
  dunkmarinho: ["Azul", "Branco"],
  dunkrosa: ["Rosa", "Branco"],
  dunktrigo: ["Marrom"],
  dunkverdeamarelo: ["Verde", "Amarelo", "Branco"],
  dunkcaramelo: ["Laranja", "Marrom", "Branco"],
  dunkmilitar: ["Verde"],
  dunkprata: ["Preto", "Cinza"],
  dunkroyal: ["Azul", "Branco"],
  dunkvinho: ["Vermelho", "Laranja", "Preto"],
  jordanvermelho: ["Vermelho", "Preto"],
  jordanroyal: ["Azul", "Branco", "Preto"],
  jordansombra: ["Cinza", "Preto"],
  jordanverde: ["Verde", "Branco", "Preto"],
  jordanceu: ["Azul", "Branco"],
  airforcebranco: ["Branco"],
  airforcepreto: ["Preto"],
  airforcetrigo: ["Marrom"],
  airforcevermelho: ["Vermelho", "Branco"],
  airforceverde: ["Verde", "Branco"],
};

export const colorsOf = (id: string) => colors[id] ?? [];
