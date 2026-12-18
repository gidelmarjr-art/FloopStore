"use client";

import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  Box3,
  DoubleSide,
  MathUtils,
  Matrix4,
  Mesh,
  Vector3,
  type Group,
  type PerspectiveCamera,
} from "three";
import { dunks, type Product } from "@/data/products";
import { motion } from "@/lib/motion";
import { distanceAt, INDICES_PER_STEP, RADIUS, ridingMatrix, STEPS, trackGeometry } from "@/lib/track";

const FOV = 28;
const DISTANCE = 13;
const VISIBLE_HEIGHT = 2 * DISTANCE * Math.tan(MathUtils.degToRad(FOV / 2));
const LAP = 8.5; // segundos para um tênis ir de ponta a ponta
const BUILD = 1.5; // segundos para a pista se montar
const SHOE = 1.7; // comprimento do tênis, em unidades da cena
const runners = dunks;

/** Tudo que a abertura controla sem refazer a cena. */
export type Drive = { paused: boolean; held: boolean };

/** O tênis sai da pista, no ponto do clique, e voa até a página dele. */
function launchFrom(x: number, y: number) {
  motion.origin = new DOMRect(x - 120, y - 90, 240, 180);
  document.body.style.cursor = "";
}

const setCursor = (cursor: string) => {
  document.body.style.cursor = cursor;
};

function Runner({ product }: { product: Product }) {
  const { scene } = useGLTF(product.model);
  const model = useMemo(() => {
    const copy = scene.clone();
    const box = new Box3().setFromObject(copy);
    const size = box.getSize(new Vector3());
    const scale = SHOE / size.x;
    const center = box.getCenter(new Vector3());
    copy.scale.multiplyScalar(scale);
    // Sola apoiada na pista.
    copy.position.sub(new Vector3(center.x, box.min.y, center.z).multiplyScalar(scale));
    copy.traverse((node) => {
      if (node instanceof Mesh) node.castShadow = true;
    });
    return copy;
  }, [scene]);
  return <primitive object={model} />;
}

function Scene({ driveRef, still }: { driveRef: RefObject<Drive>; still: boolean }) {
  const router = useRouter();
  const world = useRef<Group>(null);
  const slots = useRef<(Group | null)[]>([]);
  const geometry = useMemo(() => trackGeometry(), []);
  const matrix = useMemo(() => new Matrix4(), []);
  const state = useRef({ age: 0, lap: 0.1, rate: 1, scroll: 0, x: 0, y: 0, hover: false });

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      state.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      state.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      setCursor("");
    };
  }, []);

  useFrame(({ camera, size }, delta) => {
    const s = state.current;
    const dt = Math.min(delta, 0.05);
    const { width, height } = size;
    s.age += dt;

    // A pista se monta da entrada até a saída.
    const built = still ? 1 : MathUtils.smootherstep(s.age / BUILD, 0, 1);
    geometry.setDrawRange(0, Math.ceil(built * STEPS) * INDICES_PER_STEP);

    // Segurar o botão ou rolar a página acelera todo mundo.
    const scrolled = Math.abs(window.scrollY - s.scroll) / dt;
    s.scroll = window.scrollY;
    const { paused, held } = driveRef.current;
    const goal = paused || still ? 0 : (held ? 4 : s.hover ? 0.35 : 1) + Math.min(3, scrolled / 900);
    s.rate = MathUtils.damp(s.rate, goal, held ? 5 : 3, dt);
    if (goal === 0 && s.rate < 0.02) s.rate = 0;
    s.lap += (dt / LAP) * s.rate;

    slots.current.forEach((slot, i) => {
      if (!slot) return;
      const distance = distanceAt((s.lap + i / runners.length) % 1);
      ridingMatrix(distance, SHOE, matrix);
      slot.position.setFromMatrixPosition(matrix);
      slot.quaternion.setFromRotationMatrix(matrix);
      slot.visible = distanceAt(built) > distance + SHOE;
    });

    // Enquadramento: o looping fica à direita do título, ou embaixo dele no celular.
    const wide = width >= 1024;
    const x = wide ? width * 0.71 : width * 0.5;
    const y = wide ? height * 0.53 : height * 0.71;
    const diameter = wide ? Math.min(height * 0.64, width * 0.42) : Math.min(height * 0.34, width * 0.74);
    const view = camera as PerspectiveCamera;
    view.zoom = ((diameter / (RADIUS * 2)) * VISIBLE_HEIGHT) / height;
    view.setViewOffset(width, height, width / 2 - x, height / 2 - y, width, height);

    const group = world.current!;
    const follow = (from: number, to: number) => (still ? to : MathUtils.damp(from, to, 3, dt));
    group.rotation.y = follow(group.rotation.y, -0.36 + (still ? 0 : s.x * 0.16));
    group.rotation.x = follow(group.rotation.x, 0.14 + (still ? 0 : s.y * 0.07));
  });

  const open = (event: ThreeEvent<MouseEvent>, product: Product) => {
    event.stopPropagation();
    launchFrom(event.clientX, event.clientY);
    router.push(`/tenis/${product.id}`);
  };
  const hover = (on: boolean) => {
    state.current.hover = on;
    setCursor(on ? "pointer" : "");
  };

  return (
    <group ref={world} rotation={[0.14, -0.36, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow frustumCulled={false}>
        <meshStandardMaterial color="#ff4a1f" roughness={0.45} side={DoubleSide} />
      </mesh>
      {runners.map((product, i) => (
        <group
          key={product.id}
          visible={false}
          ref={(node) => {
            slots.current[i] = node;
          }}
          onClick={(event) => open(event, product)}
          onPointerOver={(event) => event.pointerType === "mouse" && hover(true)}
          onPointerOut={() => hover(false)}
        >
          <Suspense fallback={null}>
            <Runner product={product} />
          </Suspense>
        </group>
      ))}
      <mesh rotation-x={-Math.PI / 2} position={[0, -RADIUS - 0.08, 0]} receiveShadow>
        <planeGeometry args={[60, 24]} />
        <shadowMaterial opacity={0.24} />
      </mesh>
      <ambientLight intensity={0.9} />
      <directionalLight
        castShadow
        intensity={2.2}
        position={[-3, 9, 5]}
        shadow-mapSize={[2048, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
      />
    </group>
  );
}

/** Pista com looping em 3D, com os tênis correndo por ela. */
export default function LoopTrack({ driveRef, still }: { driveRef: RefObject<Drive>; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} aria-hidden className="absolute inset-0">
      <Canvas
        shadows
        frameloop={onScreen ? "always" : "never"}
        camera={{ fov: FOV, position: [0, 0, DISTANCE] }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        style={{ touchAction: "pan-y" }}
      >
        <Scene driveRef={driveRef} still={still} />
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.4} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[9, 5, 1]} />
          <Lightformer intensity={1.6} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
          <Lightformer intensity={1.4} position={[0, 0, 6]} rotation-y={Math.PI} scale={[8, 4, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
