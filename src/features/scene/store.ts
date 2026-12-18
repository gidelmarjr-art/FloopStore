import { create } from "zustand";
import { favorites, products, sameModel } from "@/data/products";
import { motion, releaseDrag, wrap } from "./motion";

/** Capítulos da página do tênis: abertura, quatro detalhes e compra. */
export const CHAPTERS = 6;

/** favorites: arco da página inicial. product: página do tênis. shop: lista, sem cena 3D. */
export type Mode = "favorites" | "product" | "shop";

/** No arco só giram os favoritos; na página do tênis, "próximo" passa por todos. */
export const ringSize = (mode: Mode) => (mode === "favorites" ? favorites.length : products.length);

type StageState = {
  mode: Mode;
  /** Tênis em destaque, na ordem de `products` */
  index: number;
  /** ids dos modelos já carregados */
  loaded: ReadonlySet<string>;
  /** Altura da página em que o arco começa, em pixels */
  arcTop: number;
  setArcTop: (arcTop: number) => void;
  enter: (mode: Mode, index?: number) => void;
  setIndex: (index: number) => void;
  markLoaded: (id: string) => void;
};

export const useStage = create<StageState>((set, get) => ({
  mode: "favorites",
  index: 0,
  loaded: new Set(),
  arcTop: 0,
  setArcTop: (arcTop) => set({ arcTop }),
  enter: (mode, index = get().index) => {
    const previous = get().mode;
    const size = ringSize(mode);
    // Um tênis fora dos favoritos não tem lugar no arco.
    const next = index < size ? index : 0;
    const now = wrap(Math.round(motion.target), ringSize(previous));
    motion.swap = null;
    if (
      previous === "product" &&
      mode === "product" &&
      next !== now &&
      sameModel(products[next], products[now])
    ) {
      // Só a cor mudou: a atual fica em cena até a nova carregar, e a cena faz a troca.
      motion.swap = next;
      set({ index: next });
      return;
    }
    // O vizinho chega pelo lado dele; do último para o primeiro, continua em frente.
    const gap = wrap(next - now + size / 2, size) - size / 2;
    const offset = motion.at - motion.target;
    motion.target = next;
    motion.at =
      previous === "product" && mode === "product" && Math.abs(gap) <= 1 ? next - gap + offset : next;
    releaseDrag();
    set({ mode, index: next });
  },
  setIndex: (index) => {
    if (index !== get().index) set({ index });
  },
  markLoaded: (id) => set(({ loaded }) => ({ loaded: new Set(loaded).add(id) })),
}));
