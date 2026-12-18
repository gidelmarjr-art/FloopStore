"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { MathUtils, type DirectionalLight, type Group, type PerspectiveCamera } from "three";
import { products, type Product } from "@/data/products";
import { ARC, motion, TURN, wrap } from "./motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CHAPTERS, ringSize, useStage } from "./store";
import { SHOE_LENGTH, ShoeModel } from "./ShoeModel";

const FOV = 26;
const DISTANCE = 8;
/** Altura visível na origem, em unidades da cena, com zoom 1 */
const VISIBLE_HEIGHT = 2 * DISTANCE * Math.tan(MathUtils.degToRad(FOV / 2));

/** No centro do arco o tênis mostra a lateral; nas pontas, o calcanhar, como a lombada de um livro. */
const FRONT = { yaw: -0.5, pitch: 0.16 };
const SPINE_YAW = Math.PI / 2;

/** x e y: distância do centro, em fração da tela. size: comprimento do tênis, em fração da tela. */
type Framing = { x: number; y: number; size: number };
type Pose = { yaw: number; pitch: number; wide: Framing; narrow: Framing };

/** Uma pose de câmera por capítulo da página do tênis. */
const POSES: Pose[] = [
  { yaw: -0.5, pitch: 0.16, wide: { x: 0, y: -0.02, size: 0.52 }, narrow: { x: 0, y: -0.06, size: 0.86 } },
  { yaw: -0.72, pitch: 0.42, wide: { x: 0.2, y: 0, size: 0.86 }, narrow: { x: 0.05, y: -0.14, size: 1.25 } },
  { yaw: -0.95, pitch: 1.12, wide: { x: -0.2, y: 0.02, size: 0.6 }, narrow: { x: 0, y: -0.14, size: 1 } },
  { yaw: 1.2, pitch: 0.2, wide: { x: 0.2, y: -0.02, size: 0.72 }, narrow: { x: 0, y: -0.14, size: 1.2 } },
  { yaw: -0.4, pitch: -1.32, wide: { x: -0.19, y: 0, size: 0.56 }, narrow: { x: 0, y: -0.14, size: 0.95 } },
  { yaw: -0.5, pitch: 0.16, wide: { x: -0.18, y: 0, size: 0.5 }, narrow: { x: 0, y: -0.2, size: 0.76 } },
];

/** Troca de cor: o tênis dá uma volta, em segundos, e muda quando está girando mais rápido. */
const COLOR_TURN = { duration: 0.9, swapAt: 0.18 };

/** Lugar de um tênis no arco, a `d` posições do centro. */
function arcPlace(d: number) {
  const far = Math.abs(d);
  const near = Math.min(1, far);
  const x = Math.sign(d) * (near * ARC.first + Math.max(0, far - 1) * ARC.next);
  const z = -(far ** 1.2) * 0.75;
  // Nas pontas, o calcanhar se volta para quem olha.
  const yaw =
    MathUtils.lerp(FRONT.yaw, SPINE_YAW, MathUtils.smoothstep(near, 0, 1)) +
    near * Math.atan2(x, DISTANCE - z);
  return { x, z, yaw };
}

const HEADER = 72;

/** No celular, encolhe e sobe o tênis só o quanto precisar para caber entre o cabeçalho e o texto. */
function fitAbove(text: HTMLElement | null, framing: Framing, width: number, height: number): Framing {
  if (!text) return framing;
  const length = Math.min(framing.size * width, (text.offsetTop - HEADER) * 1.15);
  // Do centro do tênis até o fim da sombra vão 42% do comprimento.
  const y = (text.offsetTop - length * 0.42) / height - 0.5;
  return { x: framing.x, y: Math.min(framing.y, y), size: length / width };
}

function Rig() {
  const { mode, index, loaded, setIndex, markLoaded } = useStage();
  const reduced = useReducedMotion();
  const gl = useThree((state) => state.gl);
  const soleLight = useRef<DirectionalLight>(null);
  const slots = useRef<(Group | null)[]>([]);
  const current = useRef({
    yaw: FRONT.yaw,
    pitch: FRONT.pitch,
    // Posição e comprimento na tela, em pixels; comprimento 0 = ainda não posicionado
    x: 0,
    y: 0,
    length: 0,
    /** 0 = em arco, 1 = um tênis sozinho */
    solo: mode === "product" ? 1 : 0,
    mode,
    /** Volta da troca de cor, de 0 a 1 */
    turn: 1,
    /** Entrada de cada tênis depois de carregar, de 0 a 1 */
    grown: products.map(() => 0),
  });

  const size = ringSize(mode);
  const ready = loaded.has(products[index].id);
  // O tênis atual e os vizinhos primeiro; o resto dos favoritos só depois que eles chegam.
  const near = (i: number) => {
    const gap = Math.abs(i - index);
    return i < size && Math.min(gap, size - gap) <= 1;
  };
  const nearReady = products.every((product, i) => !near(i) || loaded.has(product.id));
  const shouldMount = (product: Product, i: number) =>
    i === index ||
    loaded.has(product.id) ||
    (mode !== "shop" && ((ready && near(i)) || (mode === "favorites" && nearReady && i < size)));

  useFrame((state, delta) => {
    const c = current.current;
    const dt = Math.min(delta, 0.05);
    const follow = (from: number, to: number, speed: number) =>
      reduced ? to : MathUtils.damp(from, to, speed, dt);
    const { width, height } = state.size;
    const canvas = gl.domElement.getBoundingClientRect();

    // Onde o tênis em destaque deve estar: no centro do arco ou na pose do capítulo.
    let { yaw, pitch } = FRONT;
    let x: number, y: number, length: number;
    if (mode === "favorites") {
      const area = motion.anchor?.getBoundingClientRect();
      if (!area?.width) return;
      x = area.left + area.width / 2 - (canvas.left + width / 2);
      y = area.top + area.height / 2 - (canvas.top + height / 2);
      length = Math.min(area.height * 1.05, area.width * (width >= 1024 ? 0.35 : 0.74));
    } else {
      const progress = MathUtils.clamp(window.scrollY / height, 0, CHAPTERS - 1);
      const from = Math.min(Math.floor(progress), CHAPTERS - 2);
      // Cada pose descansa no centro do capítulo e gira na passagem para o próximo.
      const t = reduced ? Math.round(progress - from) : MathUtils.smootherstep(progress - from, 0.12, 0.88);
      const a = POSES[from];
      const b = POSES[from + 1];
      const wide = width >= 1024;
      const { opening, buy } = motion.texts;
      const framing = (i: number) => {
        if (wide) return POSES[i].wide;
        const text = i === 0 ? opening : i === CHAPTERS - 1 ? buy : null;
        return fitAbove(text, POSES[i].narrow, width, height);
      };
      const fa = framing(from);
      const fb = framing(from + 1);
      yaw = MathUtils.lerp(a.yaw, b.yaw, t);
      pitch = MathUtils.lerp(a.pitch, b.pitch, t);
      x = MathUtils.lerp(fa.x, fb.x, t) * width;
      y = MathUtils.lerp(fa.y, fb.y, t) * height;
      length = MathUtils.lerp(fa.size, fb.size, t) * (wide ? Math.min(width, height * 1.7) : width);
    }
    motion.basePitch = pitch;

    if (c.mode !== mode) {
      // A cena mudou de lugar na página: o tênis continua de onde estava na tela.
      c.mode = mode;
      c.y = motion.screenY - (canvas.top + height / 2);
    }
    if (motion.origin && mode === "product") {
      // Vindo da loja, o tênis parte do cartão em que a pessoa clicou.
      const from = motion.origin;
      motion.origin = null;
      c.x = from.left + from.width / 2 - width / 2;
      c.y = from.top + from.height / 2 - height / 2;
      c.length = from.width * 0.85;
      c.solo = 1;
      c.grown[index] = ready ? 1 : 0;
    }
    const first = c.length === 0;
    c.x = first ? x : follow(c.x, x, 8);
    c.y = first ? y : follow(c.y, y, 8);
    c.length = first ? length : follow(c.length, length, 8);
    c.solo = follow(c.solo, mode === "product" ? 1 : 0, 6);
    c.yaw = follow(c.yaw, yaw + motion.dragYaw, 7);
    c.pitch = follow(c.pitch, pitch + motion.dragPitch, 7);

    c.turn = Math.min(1, c.turn + dt / COLOR_TURN.duration);
    if (motion.swap !== null && loaded.has(products[motion.swap].id)) {
      if (!reduced && c.turn === 1) c.turn = 0;
      if (reduced || c.turn >= COLOR_TURN.swapAt) {
        motion.at = motion.target = motion.swap;
        c.grown[motion.swap] = 1;
        motion.swap = null;
      }
    }
    const spin = TURN * (1 - (1 - c.turn) ** 3);

    motion.at = follow(motion.at, motion.target, motion.dragging ? 18 : 7);
    if (mode === "favorites") setIndex(wrap(Math.round(motion.at), size));

    const pixelsPerUnit = c.length / SHOE_LENGTH;
    // Distância entre vizinhos que deixa o próximo tênis inteiro fora da tela.
    const out = (width / 2 + Math.abs(c.x)) / pixelsPerUnit + SHOE_LENGTH * 0.7;
    const reach = width >= 1024 ? 3.4 : 2.2;

    slots.current.forEach((slot, i) => {
      if (!slot) return;
      const d = wrap(i - motion.at + size / 2, size) - size / 2;
      const far = Math.abs(d);
      if (loaded.has(products[i].id)) c.grown[i] = follow(c.grown[i], 1, 5);
      // Os da ponta somem encolhendo, e só o que aparece é desenhado.
      const edge = MathUtils.lerp(
        MathUtils.clamp((reach - far) * 2, 0, 1),
        far < 1 ? 1 : 0,
        c.solo > 0.97 ? 1 : 0,
      );
      const scale = c.grown[i] * edge;
      slot.visible = i < size && scale > 0.01;
      if (!slot.visible) return;
      const arc = arcPlace(d);
      const center = Math.max(0, 1 - far);
      const float = reduced ? 0 : Math.sin(state.clock.elapsedTime * 1.1) * 0.035 * center;
      slot.position.set(MathUtils.lerp(arc.x, d * out, c.solo), float, arc.z * (1 - c.solo));
      // O que está no centro segue a câmera e o arraste; os outros, o lugar deles no arco.
      const turned = arc.yaw + (c.yaw - FRONT.yaw) * center;
      slot.rotation.set(
        MathUtils.lerp(FRONT.pitch, c.pitch, center) * MathUtils.lerp(Math.max(center, 0.6), 1, c.solo),
        MathUtils.lerp(turned, c.yaw + spin + d * 2.4, c.solo) + (1 - c.grown[i]) * 1.6,
        0,
      );
      slot.scale.setScalar(scale);
    });

    // Solas escuras sumiriam no fundo: esta luz só acende quando a sola vira para a câmera.
    if (soleLight.current) soleLight.current.intensity = Math.max(0, -c.pitch) * 3;

    // O tênis fica na origem (a sombra depende disso); quem enquadra é a câmera.
    const camera = state.camera as PerspectiveCamera;
    camera.zoom = (pixelsPerUnit * VISIBLE_HEIGHT) / height;
    camera.setViewOffset(width, height, -c.x, -c.y, width, height);

    motion.screenX = canvas.left + width / 2 + c.x;
    motion.screenY = canvas.top + height / 2 + c.y;
    motion.pixelsPerUnit = pixelsPerUnit;
  });

  return (
    <>
      <directionalLight ref={soleLight} intensity={0} position={[-2, 3, 6]} />
      {products.map((product, i) => (
        <group
          key={product.id}
          visible={false}
          ref={(node) => {
            slots.current[i] = node;
          }}
        >
          {shouldMount(product, i) && (
            <Suspense fallback={null}>
              <ShoeModel id={product.id} url={product.model} onLoaded={markLoaded} />
            </Suspense>
          )}
        </group>
      ))}
    </>
  );
}

/**
 * Cena única, montada no layout: ela sobrevive à navegação, e o tênis viaja do arco de
 * favoritos ou do cartão da loja para a página dele sem recarregar.
 */
export default function ShoeStage() {
  const mode = useStage((state) => state.mode);
  const arcTop = useStage((state) => state.arcTop);
  const track = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  // Fora da tela, a cena para de ser desenhada.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={track}
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-10 ${mode === "shop" ? "invisible" : ""}`}
      style={{
        top: mode === "favorites" ? arcTop : 0,
        height: mode === "product" ? `${CHAPTERS * 100}svh` : "var(--arc-height)",
      }}
    >
      <div className={`sticky top-0 ${mode === "product" ? "h-svh" : "h-(--arc-height)"}`}>
        <Canvas
          frameloop={onScreen && mode !== "shop" ? "always" : "never"}
          camera={{ fov: FOV, position: [0, 0, DISTANCE] }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          style={{ pointerEvents: "none" }}
        >
          <Rig />
          <Environment resolution={256} frames={1}>
            <Lightformer intensity={3} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[9, 5, 1]} />
            <Lightformer intensity={2.2} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
            <Lightformer intensity={1.6} position={[5, 1, 3]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
            <Lightformer intensity={1.2} position={[0, 0, 6]} rotation-y={Math.PI} scale={[8, 4, 1]} />
            <Lightformer intensity={0.8} position={[0, -5, 1]} rotation-x={-Math.PI / 2} scale={[8, 5, 1]} />
          </Environment>
          <directionalLight intensity={1.4} position={[3, 5, 4]} />
          {/* Precisa ficar na origem. A área é larga para a sombra não ser cortada quando o tênis sai da tela. */}
          <ContactShadows
            position={[0, -1.16, 0]}
            scale={16}
            blur={1.2}
            far={2.6}
            opacity={0.5}
            resolution={1024}
          />
        </Canvas>
      </div>
    </div>
  );
}
