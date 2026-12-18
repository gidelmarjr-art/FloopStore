import { BufferAttribute, BufferGeometry, Matrix4, Vector3 } from "three";

/** Raio do looping, em unidades da cena. O centro dele é a origem. */
export const RADIUS = 1.6;
const LANE = 0.62; // metade da largura da pista
const SHIFT = 0.85; // quanto a pista anda para o fundo dentro do looping, para não bater nela mesma
const BEFORE = 15;
const AFTER = 11;
const AROUND = 2 * Math.PI * RADIUS;
const LENGTH = BEFORE + AROUND + AFTER;

/** Ponto da pista a `s` unidades do começo: posição, direção e o lado em que o tênis pisa. */
function place(s: number) {
  if (s < BEFORE) return { x: s - BEFORE, y: -RADIUS, z: SHIFT, angle: 0 };
  if (s > BEFORE + AROUND) return { x: s - BEFORE - AROUND, y: -RADIUS, z: -SHIFT, angle: 0 };
  const t = (s - BEFORE) / AROUND;
  const angle = t * Math.PI * 2;
  return {
    x: Math.sin(angle) * RADIUS,
    y: -Math.cos(angle) * RADIUS,
    z: SHIFT * Math.cos(t * Math.PI),
    angle,
  };
}

const along = new Vector3();
const up = new Vector3();
const side = new Vector3();

export function trackMatrix(s: number, target: Matrix4) {
  const { x, y, z, angle } = place(s);
  along.set(Math.cos(angle), Math.sin(angle), 0);
  up.set(-Math.sin(angle), Math.cos(angle), 0);
  return target.makeBasis(along, up, side.set(0, 0, 1)).setPosition(x, y, z);
}

const heel = new Matrix4();
const toe = new Matrix4();
const from = new Vector3();
const to = new Vector3();

/** Apoia o calcanhar e a ponta na pista: na curva, o tênis não atravessa o piso. */
export function ridingMatrix(s: number, length: number, target: Matrix4) {
  from.setFromMatrixPosition(trackMatrix(s - length * 0.42, heel));
  to.setFromMatrixPosition(trackMatrix(s + length * 0.42, toe));
  along.subVectors(to, from).normalize();
  up.crossVectors(side.set(0, 0, 1), along).normalize();
  side.crossVectors(along, up);
  return target.makeBasis(along, up, side).setPosition(from.lerp(to, 0.5));
}

/**
 * Posição por tempo, de 0 a 1. Como em um looping de verdade, o tênis perde velocidade na
 * subida e ganha na descida.
 */
const samples = (() => {
  const times = [0];
  const count = 600;
  for (let i = 1; i <= count; i++) {
    const height = place(((i - 0.5) / count) * LENGTH).y + RADIUS;
    times.push(times[i - 1] + 1 / Math.sqrt(1 - 0.24 * height));
  }
  return times.map((time) => time / times[count]);
})();

export function distanceAt(time: number) {
  let low = 0;
  let high = samples.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (samples[middle] > time) high = middle;
    else low = middle;
  }
  const part = (time - samples[low]) / (samples[high] - samples[low]);
  return ((low + part) / (samples.length - 1)) * LENGTH;
}

/** Corte da pista, em U: piso com duas bordas, como pista de carrinho. */
const PROFILE: [z: number, y: number][] = [
  [-LANE, 0.15],
  [-LANE + 0.07, 0.15],
  [-LANE + 0.07, 0],
  [LANE - 0.07, 0],
  [LANE - 0.07, 0.15],
  [LANE, 0.15],
  [LANE, -0.07],
  [-LANE, -0.07],
];

export const STEPS = 420;
/** Índices por trecho: desenhar só os primeiros trechos faz a pista se montar. */
export const INDICES_PER_STEP = PROFILE.length * 6;

export function trackGeometry() {
  const matrix = new Matrix4();
  const point = new Vector3();
  const positions: number[] = [];
  const index: number[] = [];
  const corners = PROFILE.length;
  for (let i = 0; i <= STEPS; i++) {
    trackMatrix((i / STEPS) * LENGTH, matrix);
    // Cada face tem os próprios vértices, para as quinas ficarem vivas.
    for (let c = 0; c < corners; c++) {
      for (const [z, y] of [PROFILE[c], PROFILE[(c + 1) % corners]]) {
        point.set(0, y, z).applyMatrix4(matrix);
        positions.push(point.x, point.y, point.z);
      }
    }
  }
  const row = corners * 2;
  for (let i = 0; i < STEPS; i++) {
    for (let c = 0; c < corners; c++) {
      const a = i * row + c * 2;
      const b = a + row;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
