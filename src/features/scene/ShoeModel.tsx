"use client";

import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { Box3, Mesh, MeshStandardMaterial, Vector3 } from "three";

/** Comprimento do tênis em unidades da cena, qualquer que seja a escala do arquivo. */
export const SHOE_LENGTH = 3;

type Props = { id: string; url: string; onLoaded: (id: string) => void };

export function ShoeModel({ id, url, onLoaded }: Props) {
  const { scene } = useGLTF(url);
  const gl = useThree((state) => state.gl);

  const { scale, offset } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    return {
      scale: SHOE_LENGTH / Math.max(size.x, size.y, size.z),
      offset: box.getCenter(new Vector3()).negate(),
    };
  }, [scene]);

  useEffect(() => {
    // Envia as texturas à GPU já no carregamento, para a troca não engasgar.
    scene.traverse((node) => {
      const material = (node as Mesh).material as MeshStandardMaterial | undefined;
      if (!material) return;
      for (const texture of [material.map, material.normalMap, material.roughnessMap]) {
        if (texture) gl.initTexture(texture);
      }
    });
    onLoaded(id);
  }, [gl, id, onLoaded, scene]);

  return (
    <group scale={scale}>
      <group position={offset}>
        <primitive object={scene} />
      </group>
    </group>
  );
}
