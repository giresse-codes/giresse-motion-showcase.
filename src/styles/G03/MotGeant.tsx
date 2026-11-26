import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { INTER, SERIF } from "../../ui/polices";
import { G03 } from "./theme";

/**
 * Mot géant qui entre lettre par lettre avec flou.
 * `taille` en px (200 à 320 dans le style G03).
 */
export const MotGeant: React.FC<{
  texte: string;
  taille: number;
  debut?: number;
  ecart?: number; // images entre deux lettres
  serif?: boolean;
  couleur?: string;
  style?: React.CSSProperties;
}> = ({ texte, taille, debut = 0, ecart = 1.4, serif, couleur = G03.encre, style }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-flex",
        whiteSpace: "pre",
        fontFamily: serif ? SERIF : INTER,
        fontWeight: serif ? 400 : 800,
        fontStyle: serif ? "italic" : "normal",
        fontSize: taille,
        letterSpacing: serif ? 0 : -taille * 0.055,
        lineHeight: 1,
        color: couleur,
        ...style,
      }}
    >
      {texte.split("").map((c, i) => {
        const a = debut + i * ecart;
        const p = interpolate(f, [a, a + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const e = 1 - Math.pow(1 - p, 3);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: e,
              filter: `blur(${(1 - e) * 22}px)`,
              transform: `translateY(${(1 - e) * taille * 0.28}px) scale(${1.15 - 0.15 * e})`,
            }}
          >
            {c}
          </span>
        );
      })}
    </div>
  );
};

/** Taille de police qui fait tenir `texte` dans `largeur` (approximation Inter ExtraBold). */
export const tailleQuiTient = (texte: string, largeur: number, max = 320) => {
  const k = 0.6; // largeur moyenne d'un caractère / taille
  return Math.min(max, Math.floor(largeur / (texte.length * k)));
};
