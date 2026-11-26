import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { WHATSAPP } from "../config";
import { Logo } from "./Logo";
import { INTER } from "./polices";
import { prog } from "./temps";

/** Carte de fin : logo + WhatsApp. Les animations finissent avant `fixeA`. */
export const FinGenesis: React.FC<{
  fond?: string;
  texte?: string;
  accent?: string;
  fixeA?: number; // image à partir de laquelle tout est figé
}> = ({ fond = "#F4F3F1", texte = "#141414", accent = "#8C8377", fixeA = 20 }) => {
  const f = Math.min(useCurrentFrame(), fixeA);
  const a = prog(f, 0, 14);
  const b = prog(f, 6, 14);
  return (
    <AbsoluteFill
      style={{ background: fond, alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ opacity: a, transform: `scale(${interpolate(a, [0, 1], [0.94, 1])})` }}>
        <Logo largeur={560} />
      </div>
      <div
        style={{
          marginTop: 90,
          opacity: b,
          transform: `translateY(${(1 - b) * 20}px)`,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "26px 44px",
          borderRadius: 999,
          background: texte,
          color: fond,
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 50,
        }}
      >
        <IconeMessage taille={50} couleur={fond} accent={accent} />
        WhatsApp {WHATSAPP}
      </div>
    </AbsoluteFill>
  );
};

/** Bulle de message générique (pas de logo de marque). */
export const IconeMessage: React.FC<{ taille: number; couleur: string; accent?: string }> = ({
  taille,
  couleur,
}) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24">
    <path
      d="M12 3C7 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.3-2.2c.9.2 1.8.3 2.7.3 5 0 9-3.6 9-8s-4-8-9-8z"
      fill="none"
      stroke={couleur}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="8.5" cy="11" r="1.2" fill={couleur} />
    <circle cx="12" cy="11" r="1.2" fill={couleur} />
    <circle cx="15.5" cy="11" r="1.2" fill={couleur} />
  </svg>
);
