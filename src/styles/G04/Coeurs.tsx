import React from "react";
import { G04 } from "./theme";

/** Cœurs qui s'envolent depuis (x, y) à partir de l'image `debut`. */
export const Coeurs: React.FC<{ f: number; debut: number; x: number; y: number; n?: number; taille?: number }> = ({
  f,
  debut,
  x,
  y,
  n = 9,
  taille = 34,
}) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const t = (f - debut - i * 2.2) / 34;
      if (t < 0 || t > 1) return null;
      const dx = Math.sin(i * 2.4 + t * 5) * 30 + (i % 3 - 1) * 24;
      const sc = (0.6 + (i % 3) * 0.25) * Math.min(1, t * 6);
      return (
        <svg
          key={i}
          width={taille}
          height={taille}
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            left: x + dx - taille / 2,
            top: y - t * 380 - taille / 2,
            opacity: 1 - t * t,
            transform: `scale(${sc}) rotate(${dx * 0.4}deg)`,
            filter: `drop-shadow(0 0 8px ${G04.accent})`,
          }}
        >
          <path d="M12 21s-7.5-4.7-9.5-9.6C1.1 7.9 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.8 3.4 4.4 6.9C19.5 16.3 12 21 12 21z" fill={G04.accent} />
        </svg>
      );
    })}
  </>
);
