"use client";

import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MathUtils, type Group } from "three";
import { SiteHeader } from "@/components/SiteHeader";
import { products } from "@/data/products";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { HeroActions } from "./shared";

const product = products.find(({ id }) => id === "presto")!;

function Shoe({ still }: { still: boolean }) {
  const { scene } = useGLTF(product.model);
  // Cópia própria: o original continua no arco de favoritos.
  const model = useMemo(() => scene.clone(), [scene]);
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { width, height } = useThree((state) => state.viewport);
  const wide = width > height;

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const node = group.current!;
    const scroll = window.scrollY / window.innerHeight;
    const sway = still ? 0 : Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    // O tênis persegue o ponteiro com atraso e continua girando com a rolagem.
    const yaw = -0.62 + sway + (still ? 0 : pointer.current.x * 0.5 + scroll * 1.8);
    const pitch = 0.34 + (still ? 0 : pointer.current.y * 0.28 - scroll * 0.5);
    node.rotation.y = still ? yaw : MathUtils.damp(node.rotation.y, yaw, 4, delta);
    node.rotation.x = still ? pitch : MathUtils.damp(node.rotation.x, pitch, 4, delta);
  });

  return (
    <group
      ref={group}
      position={wide ? [width * 0.22, height * 0.08, 0] : [width * 0.06, height * 0.13, 0]}
      rotation={[0.1, -2.6, 0.12]}
      scale={wide ? Math.min(width * 0.66, height * 1.15) : width * 1.25}
    >
      <primitive object={model} />
    </group>
  );
}

/** Um tênis só, enorme, que se vira para onde o ponteiro vai. */
export function DePerto() {
  const still = useReducedMotion();
  const stage = useRef<HTMLElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={stage}
      className="relative h-svh min-h-[38rem] overflow-hidden"
      style={{ background: product.ground }}
    >
      <SiteHeader current="/" className="absolute inset-x-0 top-0 z-30" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Canvas
          frameloop={onScreen ? "always" : "never"}
          camera={{ fov: 26, position: [0, 0, 8] }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <Suspense fallback={null}>
            <Shoe still={still} />
          </Suspense>
          <Environment resolution={256} frames={1}>
            <Lightformer intensity={3} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[9, 5, 1]} />
            <Lightformer intensity={2.2} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
            <Lightformer intensity={1.6} position={[5, 1, 3]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
            <Lightformer intensity={1.2} position={[0, 0, 6]} rotation-y={Math.PI} scale={[8, 4, 1]} />
          </Environment>
          <directionalLight intensity={1.4} position={[3, 5, 4]} />
        </Canvas>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-24 lg:px-8 lg:pb-12">
        <h1 className="text-[15vw] leading-[0.92] font-extrabold tracking-[-0.05em] lg:text-[min(7.2vw,15svh)]">
          <span className="hero-line">
            <span>Gire antes</span>
          </span>
          <span className="hero-line" style={{ "--d": "80ms" } as CSSProperties}>
            <span>de calçar</span>
          </span>
        </h1>
        <p
          className="hero-up mt-5 max-w-xs text-lg text-balance lg:max-w-sm lg:text-xl"
          style={{ "--d": "300ms" } as CSSProperties}
        >
          {products.length} tênis Nike em 3D para ver de todos os lados.
        </p>
        <HeroActions className="mt-5" />
      </div>
    </section>
  );
}
