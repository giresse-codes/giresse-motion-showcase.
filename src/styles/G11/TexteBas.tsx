import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { OSWALD } from "../../ui/polices";
import { G11 } from "./theme";

export type LigneBas = { t: string; a: number; accent?: boolean };

/**
 * Textes G11 : majuscules condensées en bas à gauche, trait souligné vert citron.
 * Chaque ligne remplace la précédente à l'image `a` (relative à la séquence).
 */
export const TexteBas: React.FC<{
  lignes: LigneBas[];
  taille?: number;
  bas?: number;
  gauche?: number;
  fin?: number; // image où le texte sort
}> = ({ lignes, taille = 128, bas = 250, gauche = 80, fin }) => {
  const f = useCurrentFrame();
  const idx = lignes.reduce((acc, l, i) => (f >= l.a ? i : acc), -1);
  if (idx < 0) return null;
  const l = lignes[idx];
  const loc = f - l.a;
  const p = interpolate(loc, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const e = 1 - Math.pow(1 - p, 3);
  const trait = interpolate(loc, [3, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sortie = fin !== undefined ? interpolate(f, [fin - 4, fin], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return (
    <div style={{ position: "absolute", left: gauche, bottom: bas, maxWidth: 1080 - gauche - 60, opacity: sortie }}>
      <div
        style={{
          fontFamily: OSWALD,
          fontWeight: 700,
          fontSize: taille,
          lineHeight: 0.98,
          letterSpacing: taille * 0.01,
          textTransform: "uppercase",
          color: l.accent ? G11.accent : G11.texte,
          opacity: e,
          filter: `blur(${(1 - e) * 12}px)`,
          transform: `translateY(${(1 - e) * 40}px)`,
          textShadow: "0 6px 30px rgba(0,0,0,0.6)",
        }}
      >
        {l.t}
      </div>
      <div
        style={{
          marginTop: taille * 0.14,
          height: Math.max(6, taille * 0.06),
          width: `${trait * 62}%`,
          background: G11.accent,
          boxShadow: `0 0 24px ${G11.accent}`,
        }}
      />
    </div>
  );
};
