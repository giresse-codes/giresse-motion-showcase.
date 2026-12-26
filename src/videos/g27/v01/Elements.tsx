import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../../config";
import { INTER, OSWALD } from "../../../ui/polices";
import { MOTS } from "./temps";

export const ENCRE = "#17120A";
export const borne = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lisse = Easing.bezier(0.16, 1, 0.3, 1);
/** 0 -> 1 entre t0 et t0+d (secondes) */
export const va = (t: number, t0: number, d: number, e: (x: number) => number = lisse) =>
  interpolate(t, [t0, t0 + d], [0, 1], { ...borne, easing: e });
/** petit rebond amorti après t0 */
export const rebond = (t: number, t0: number, force = 0.05) =>
  t < t0 ? 0 : force * Math.exp(-(t - t0) * 7) * Math.cos((t - t0) * 24);

export const image = (n: string) => staticFile(`g27-01/${n}`);

/** Repère commun : plateau 1440x2560 (même cadrage que V001), posé dans l'écran 1080x1920. */
export const Plateau: React.FC<{ zoom?: number; x?: number; y?: number; children: React.ReactNode }> = ({
  zoom = 1,
  x = 0,
  y = 0,
  children,
}) => {
  // zoom 1 : burger de 1010 px de large, posé à y = 1450
  const k = 0.96 * zoom;
  // on garde le centre du burger fixe, sans jamais découvrir un bord
  const cy = 1015 + y;
  const tx = Math.min(0, Math.max(1080 - 1440 * k, 540 + x - 720 * k));
  const ty = Math.min(0, Math.max(1920 - 2560 * k, cy - 1310 * k));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1440,
          height: 2560,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${k})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const Calque: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => (
  <Img src={image(src)} style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 2560, ...style }} />
);

/** Texte géant : chaque ligne claque à son instant. */
export const Geant: React.FC<{
  t: number;
  lignes: { m: string; a: number; taille?: number }[];
  fin?: number;
  taille?: number;
  haut?: number;
  couleur?: string;
}> = ({ t, lignes, fin = 999, taille = 210, haut = 165, couleur = "#fff" }) => {
  const s = va(t, fin - 0.14, 0.14, Easing.in(Easing.quad));
  if (s >= 1) return null;
  return (
    <div style={{ position: "absolute", top: haut, left: 0, width: 1080, textAlign: "center", opacity: 1 - s, transform: `translateY(${-s * 60}px)` }}>
      {lignes.map((l, i) => {
        const k = l.a <= 0 ? 1 : va(t, l.a, 0.2);
        return (
          <div
            key={i}
            style={{
              fontFamily: OSWALD,
              fontWeight: 700,
              fontSize: l.taille ?? taille,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: couleur,
              opacity: k > 0 ? 1 : 0,
              transform: `scale(${interpolate(k, [0, 1], [1.35, 1]) + rebond(t, Math.max(0, l.a) + 0.12, 0.03)})`,
              whiteSpace: "nowrap",
            }}
          >
            {l.m}
          </div>
        );
      })}
    </div>
  );
};

type Groupe = { mots: typeof MOTS; s: number; e: number };
const groupes: Groupe[] = (() => {
  const g: Groupe[] = [];
  let c: typeof MOTS = [];
  MOTS.forEach((m, i) => {
    c.push(m);
    const suiv = MOTS[i + 1];
    const seul = suiv && /[.?…,]$/.test(suiv.w) && c.length === 3 && suiv.s - m.e < 0.4;
    if (/[.?…,]$/.test(m.w) || !suiv || (c.length >= 3 && !seul) || c.length === 4) {
      g.push({ mots: c, s: c[0].s, e: m.e });
      c = [];
    }
  });
  return g;
})();

/** Sous-titres mot à mot, au-dessus de la zone des boutons. */
export const SousTitres: React.FC<{ sauf: [number, number][] }> = ({ sauf }) => {
  const t = useCurrentFrame() / FPS;
  const i = groupes.findIndex((g, k) => t >= g.s - 0.02 && t < Math.min(g.e + 0.35, groupes[k + 1]?.s - 0.02 || 1e9));
  if (i < 0) return null;
  const g = groupes[i];
  if (sauf.some(([a, b]) => g.s >= a - 0.05 && g.s < b)) return null;
  return (
    <div style={{ position: "absolute", top: 1448, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          background: ENCRE,
          borderRadius: 18,
          padding: "11px 26px 13px",
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 44,
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          display: "flex",
          gap: 13,
        }}
      >
        {g.mots.map((m, k) => (
          <span key={k} style={{ color: t >= m.s - 0.02 ? "#fff" : "#7d766a" }}>
            {m.w}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Coeur: React.FC<{ taille: number; plein?: string; trait?: string; style?: React.CSSProperties }> = ({ taille, plein = "none", trait, style }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" style={style}>
    <path
      d="M12 20.6S3 15.3 3 8.9C3 6 5.2 4 7.7 4c1.8 0 3.4 1 4.3 2.6C12.9 5 14.5 4 16.3 4 18.8 4 21 6 21 8.9c0 6.4-9 11.7-9 11.7z"
      fill={plein}
      stroke={trait ?? plein}
      strokeWidth={trait ? 1.9 : 0}
      strokeLinejoin="round"
    />
  </svg>
);

/** Pouce vu du dessus (dégradés doux, ongle), posé sur l'écran. Pointe en (0,0), vers le haut. */
export const Pouce: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg width={760} height={1500} viewBox="-380 -40 760 1500" style={{ position: "absolute", overflow: "visible", ...style }}>
    <defs>
      <linearGradient id="p-peau" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#5B3320" />
        <stop offset=".2" stopColor="#8A5536" />
        <stop offset=".48" stopColor="#A86D48" />
        <stop offset=".8" stopColor="#7E4B2F" />
        <stop offset="1" stopColor="#4C2917" />
      </linearGradient>
      <linearGradient id="p-ongle" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#E9BFA6" />
        <stop offset=".55" stopColor="#CF9A7D" />
        <stop offset="1" stopColor="#B67D61" />
      </linearGradient>
      <filter id="p-f1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
      <filter id="p-f2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" /></filter>
      <filter id="p-f3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" /></filter>
      <clipPath id="p-c"><path d={POUCE} /></clipPath>
    </defs>
    <path d={POUCE} fill="#000" opacity=".34" filter="url(#p-f1)" transform="translate(-26 34)" />
    <path d={POUCE} fill="url(#p-peau)" />
    <g clipPath="url(#p-c)">
      <ellipse cx="-20" cy="60" rx="95" ry="60" fill="#C48A63" opacity=".55" filter="url(#p-f1)" />
      <path d="M-112 420 Q0 470 118 415" stroke="#4A2716" strokeWidth="9" fill="none" opacity=".45" filter="url(#p-f3)" />
      <path d="M-104 448 Q0 500 112 446" stroke="#4A2716" strokeWidth="7" fill="none" opacity=".35" filter="url(#p-f3)" />
      <path d="M-98 398 Q0 440 104 392" stroke="#4A2716" strokeWidth="6" fill="none" opacity=".28" filter="url(#p-f3)" />
      <ellipse cx="0" cy="540" rx="80" ry="60" fill="#BC815B" opacity=".4" filter="url(#p-f1)" />
      <path d="M-86 60 C-94 150 -90 235 -62 268 C-30 292 34 292 62 266 C92 232 94 150 84 60 C70 6 -72 6 -86 60Z" fill="#3E2012" opacity=".55" filter="url(#p-f2)" />
    </g>
    <path d="M-78 66 C-86 150 -82 226 -56 254 C-28 276 30 276 56 252 C84 224 86 148 76 64 C62 14 -64 14 -78 66Z" fill="url(#p-ongle)" />
    <path d="M-76 70 C-62 18 60 18 75 68 C58 44 -58 44 -76 70Z" fill="#F4DDCF" opacity=".9" />
    <path d="M-50 236 C-28 214 30 214 52 234 C28 268 -26 268 -50 236Z" fill="#EBC9B6" opacity=".7" filter="url(#p-f3)" />
    <path d="M-52 80 C-60 130 -58 180 -48 210" stroke="#fff" strokeWidth="15" strokeLinecap="round" fill="none" opacity=".5" filter="url(#p-f2)" />
  </svg>
);
const POUCE =
  "M0 0 C70 0 112 46 118 120 C124 210 116 300 114 380 C112 470 140 560 152 700 C164 860 180 1100 210 2600 L-220 2600 C-190 1100 -166 860 -148 700 C-132 560 -112 470 -114 380 C-118 300 -126 210 -118 120 C-110 46 -70 0 0 0Z";
