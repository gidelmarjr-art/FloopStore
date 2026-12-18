import type { CSSProperties } from "react";

/** Letreiro gigante que fica atrás do tênis. */
export function Word({ word }: { word: string }) {
  return (
    <p className="word" aria-hidden style={{ "--length": word.length } as CSSProperties}>
      {[...word].map((letter, i) => (
        <span key={i} className="word-clip">
          <span style={{ "--i": i } as CSSProperties}>{letter}</span>
        </span>
      ))}
    </p>
  );
}
