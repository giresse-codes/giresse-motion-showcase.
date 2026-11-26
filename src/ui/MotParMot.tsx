import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { INTER, SERIF } from "./polices";

export type Mot = {
  t: string; // texte du mot
  a: number; // image d'apparition (relative à la séquence)
  serif?: boolean; // Instrument Serif Italic
  bloc?: boolean; // dans un rectangle
  couleur?: string;
};

/**
 * Texte qui apparaît mot par mot avec flou de mouvement (montée + défloutage).
 */
export const MotParMot: React.FC<{
  mots: Mot[];
  taille: number;
  couleur?: string;
  blocFond?: string;
  blocTexte?: string;
  poids?: number;
  align?: "center" | "left";
  interligne?: number;
  largeur?: number;
  style?: React.CSSProperties;
}> = ({
  mots,
  taille,
  couleur = "#141414",
  blocFond = "#141414",
  blocTexte = "#F4F3F1",
  poids = 800,
  align = "center",
  interligne = 1.08,
  largeur = 960,
  style,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        width: largeur,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        alignItems: "baseline",
        columnGap: taille * 0.26,
        rowGap: taille * (interligne - 1) + 4,
        lineHeight: interligne,
        ...style,
      }}
    >
      {mots.map((m, i) => {
        const p = interpolate(f, [m.a, m.a + 9], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const e = 1 - Math.pow(1 - p, 3);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: m.serif ? SERIF : INTER,
              fontWeight: m.serif ? 400 : poids,
              fontStyle: m.serif ? "italic" : "normal",
              fontSize: m.serif ? taille * 1.12 : taille,
              letterSpacing: m.serif ? 0 : -taille * 0.035,
              color: m.bloc ? blocTexte : m.couleur ?? couleur,
              background: m.bloc ? blocFond : undefined,
              padding: m.bloc ? `0 ${taille * 0.18}px` : undefined,
              borderRadius: m.bloc ? taille * 0.12 : undefined,
              opacity: e,
              filter: `blur(${(1 - e) * 14}px)`,
              transform: `translateY(${(1 - e) * taille * 0.35}px)`,
            }}
          >
            {m.t}
          </span>
        );
      })}
    </div>
  );
};
