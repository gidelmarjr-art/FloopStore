export const TURN = Math.PI * 2;

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const wrap = (value: number, size: number) => ((value % size) + size) % size;

/**
 * Estado de movimento, lido a cada quadro pela cena. Fica fora do React de propósito:
 * muda dezenas de vezes por segundo e não deve causar renderizações.
 */
export const motion = {
  /** Posição no arco. Cresce sem limite: depois do último tênis volta o primeiro */
  at: 0,
  target: 0,
  /** Outra cor do mesmo tênis, esperando o modelo carregar para entrar no lugar da atual */
  swap: null as number | null,
  /** A pessoa está arrastando o arco */
  dragging: false,
  /** Giro que a pessoa somou arrastando, na página do tênis */
  dragYaw: 0,
  dragPitch: 0,
  /** Inclinação da pose atual, para limitar o arraste */
  basePitch: 0,
  /** Área dos favoritos onde o tênis fica centralizado */
  anchor: null as HTMLElement | null,
  /** Textos da abertura e da compra: no celular, o tênis fica acima deles */
  texts: { opening: null as HTMLElement | null, buy: null as HTMLElement | null },
  /** Imagem do cartão da loja de onde o tênis parte até a página dele */
  origin: null as DOMRect | null,
  /** Centro do tênis na tela e tamanho de uma unidade da cena, em pixels */
  screenX: 0,
  screenY: 0,
  pixelsPerUnit: 1,
};

/** Desfaz o giro pelo caminho mais curto, mesmo depois de várias voltas. */
export function releaseDrag() {
  motion.dragYaw = Math.round(motion.dragYaw / TURN) * TURN;
  motion.dragPitch = 0;
}

/** Passa o arco de favoritos. */
export function goBy(steps: number) {
  motion.target = Math.round(motion.target) + steps;
}

/** Distância do centro do arco até cada tênis, em unidades da cena (o tênis tem 3). */
export const ARC = { first: 2.35, next: 1.3 };
