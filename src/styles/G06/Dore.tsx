import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { INTER, SERIF } from "../../ui/polices";
import { G06 } from "./theme";

/** Fond noir avec une lumière chaude très douce. */
export const FondDore: React.FC<{ x?: number; y?: number; force?: number }> = ({ x = 540, y = 960, force = 1 }) => {
  const f = useCurrentFrame();
  const r = 1 + Math.sin(f / 30) * 0.05;
  return (
    <AbsoluteFill style={{ background: G06.fond, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: x - 600,
          top: y - 700,
          width: 1200,
          height: 1400,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(245,165,36,0.20) 0%, rgba(245,120,20,0.07) 40%, rgba(0,0,0,0) 70%)",
          transform: `scale(${r})`,
          opacity: force,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Texte « dessiné » par une traînée de lumière dorée (contour qui se trace,
 * puis remplissage). p = 0..1.
 */
export const TexteTrace: React.FC<{
  texte: string;
  p: number;
  taille: number;
  largeur?: number;
  famille?: string;
  poids?: number;
  remplissage?: string;
}> = ({ texte, p, taille, largeur = 1000, famille = INTER, poids = 300, remplissage = G06.texte }) => {
  const h = taille * 1.25;
  const trace = interpolate(p, [0, 0.75], [0, 1], { extrapolateRight: "clamp" });
  const rempli = interpolate(p, [0.6, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const L = 4000;
  return (
    <svg width={largeur} height={h} viewBox={`0 0 ${largeur} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <filter id="lueur-or" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <text
        x={largeur / 2}
        y={taille * 0.98}
        textAnchor="middle"
        fontFamily={famille}
        fontWeight={poids}
        fontSize={taille}
        fill={remplissage}
        fillOpacity={rempli}
        stroke={G06.or}
        strokeWidth={3}
        strokeDasharray={L}
        strokeDashoffset={L * (1 - trace)}
        filter="url(#lueur-or)"
        style={{ letterSpacing: taille * 0.02 }}
      >
        {texte}
      </text>
    </svg>
  );
};

/** Trait doré qui se dessine sous un mot (p = 0..1). */
export const TraitDore: React.FC<{ p: number; largeur: number; epaisseur?: number }> = ({ p, largeur, epaisseur = 7 }) => (
  <div
    style={{
      width: largeur * p,
      height: epaisseur,
      borderRadius: epaisseur,
      background: `linear-gradient(90deg, ${G06.or}, ${G06.orClair})`,
      boxShadow: `0 0 18px ${G06.or}, 0 0 40px rgba(245,165,36,0.6)`,
    }}
  />
);

export type MotD = { t: string; a: number; serif?: boolean; souligne?: boolean };

/** Slogan blanc centré, mot par mot ; les mots `souligne` reçoivent le trait doré. */
export const Slogan: React.FC<{ mots: MotD[]; taille?: number; largeur?: number }> = ({ mots, taille = 96, largeur = 960 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: largeur, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", columnGap: taille * 0.26, rowGap: 10, lineHeight: 1.1 }}>
      {mots.map((m, i) => {
        const p = interpolate(f, [m.a, m.a + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const e = 1 - Math.pow(1 - p, 3);
        const trait = interpolate(f, [m.a + 5, m.a + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <span key={i} style={{ display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
            <span
              style={{
                fontFamily: m.serif ? SERIF : INTER,
                fontStyle: m.serif ? "italic" : "normal",
                fontWeight: m.serif ? 400 : 800,
                fontSize: m.serif ? taille * 1.12 : taille,
                letterSpacing: m.serif ? 0 : -taille * 0.03,
                color: m.serif ? G06.orClair : G06.texte,
                opacity: e,
                filter: `blur(${(1 - e) * 12}px)`,
                transform: `translateY(${(1 - e) * taille * 0.3}px)`,
                textShadow: m.serif ? `0 0 30px rgba(245,165,36,0.5)` : undefined,
              }}
            >
              {m.t}
            </span>
            {m.souligne && (
              <span
                style={{
                  marginTop: 4,
                  width: `${trait * 100}%`,
                  height: 7,
                  borderRadius: 7,
                  background: `linear-gradient(90deg, ${G06.or}, ${G06.orClair})`,
                  boxShadow: `0 0 18px ${G06.or}, 0 0 40px rgba(245,165,36,0.6)`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
