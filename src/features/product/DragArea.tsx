"use client";

import { useRef, type PointerEvent } from "react";
import { clamp, motion } from "@/features/scene/motion";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

/** Camada transparente sobre a cena: arrastar gira o tênis, e o scroll vertical continua livre. */
export function DragArea() {
  const drag = useRef<{ id: number; x: number; y: number; vx: number; time: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, vx: 0, time: event.timeStamp };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!dx && !dy) return;
    d.vx = dx / Math.max(event.timeStamp - d.time, 1);
    d.x = event.clientX;
    d.y = event.clientY;
    d.time = event.timeStamp;
    motion.dragYaw += dx * 0.009;
    motion.dragPitch = clamp(motion.basePitch + motion.dragPitch + dy * 0.007, -1.4, 1.4) - motion.basePitch;
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    // Inércia: o giro continua um pouco conforme a velocidade do gesto.
    if (!prefersReducedMotion() && event.timeStamp - d.time < 60) {
      motion.dragYaw += clamp(d.vx, -3, 3) * 0.7;
    }
  };

  return (
    <div
      className="absolute inset-0 z-[15] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    />
  );
}
