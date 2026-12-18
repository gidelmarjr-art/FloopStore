import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

export const prefersReducedMotion = () => window.matchMedia(QUERY).matches;

export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
