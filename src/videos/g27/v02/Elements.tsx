import React from "react";
import { AbsoluteFill, Easing, Freeze, Img, interpolate, OffthreadVideo, random, staticFile } from "remotion";
import { MONTSERRAT, SERIF } from "../../../ui/polices";
import { ABRIL } from "./police";
import { MOTS } from "./temps";

export const ROSE = "#FF1C76";
export const CREME = "#FFF0DE";
export const PRUNE = "#2E0A1B";
export const SAPIN = "#0F4A3A";
export const borne = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sortie = Easing.bezier(0.16, 1, 0.3, 1);
export const deux = Easing.inOut(Easing.cubic);
export const va = (t: number, a: number, d: number, e: (x: number) => number = sortie) => interpolate(t, [a, a + d], [0, 1], { ...borne, easing: e });
/** ressort amorti, 0 -> 1 avec dépassement */
export const ressort = (t: number, a: number, f = 15, am = 6.5) => (t <= a ? 0 : 1 - Math.exp(-am * (t - a)) * Math.cos(f * (t - a)));
export const img = (n: string) => staticFile(`g27-02/${n}`);

export const Clip: React.FC<{ src: string; n: number; max: number; style?: React.CSSProperties }> = ({ src, n, max, style }) => (
  <Freeze frame={Math.max(0, Math.min(max, Math.round(n)))}>
    <OffthreadVideo muted src={img(src)} style={{ position: "absolute", width: 1080, height: 1920, left: 0, top: 0, ...style }} />
  </Freeze>
);

/** Fleur de lilas stylisée : emblème du salon fictif « Maison Lila ». */
export const Fleur: React.FC<{ taille: number; c?: string; coeur?: string }> = ({ taille, c = ROSE, coeur = "#F2B24A" }) => (
  <svg width={taille} height={taille} viewBox="-100 -100 200 200">
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d="M0 -6 C-46 -26 -50 -78 0 -96 C50 -78 46 -26 0 -6Z" fill={c} transform={`rotate(${i * 90 + 45})`} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d="M0 -16 L0 -58" stroke={coeur} strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 90 + 45})`} opacity=".8" />
    ))}
    <circle r="15" fill={coeur} />
  </svg>
);
export const LogoLila: React.FC<{ largeur: number; c?: string; texte?: string; coeur?: string }> = ({ largeur, c = ROSE, texte = PRUNE, coeur }) => (
  <div style={{ width: largeur, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <Fleur taille={largeur * 0.52} c={c} coeur={coeur} />
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: largeur * 0.225, lineHeight: 1, color: texte, whiteSpace: "nowrap", marginTop: largeur * 0.03 }}>Maison Lila</div>
  </div>
);
export const Eclat: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = "#fff", o = 1 }) => (
  <svg style={{ position: "absolute", left: x - r, top: y - r, opacity: o }} width={2 * r} height={2 * r} viewBox="-10 -10 20 20">
    <path d="M0 -10 C.9 -2.500 2.500 -.9 10 0 C2.500 .9 .9 2.500 0 10 C-.9 2.500 -2.500 .9 -10 0 C-2.500 -.9 -.9 -2.500 0 -10Z" fill={c} />
  </svg>
);

/** Logo qui tourne : la fleur a une épaisseur, le nom reste lisible des deux côtés. */
export const LogoTournant: React.FC<{ largeur: number; angle: number }> = ({ largeur, angle }) => {
  const a = angle - 22 * Math.sin((angle * Math.PI) / 90); // s'attarde un peu de face
  const face: React.CSSProperties = { position: "absolute", top: 0, left: 0, width: largeur, display: "flex", justifyContent: "center", backfaceVisibility: "hidden" };
  const e = largeur * 0.05;
  return (
    <div style={{ width: largeur, height: largeur * 0.84, perspective: 1600 }}>
      <div style={{ position: "relative", transformStyle: "preserve-3d", transform: `rotateY(${a}deg)` }}>
        {Array.from({ length: 37 }, (_, i) => (
          <div key={i} style={{ ...face, backfaceVisibility: "visible", transform: `translateZ(${((i - 18) / 18) * e}px)` }}><Fleur taille={largeur * 0.52} c="#B50C50" coeur="#B50C50" /></div>
        ))}
        <div style={{ ...face, transform: `translateZ(${e + 1}px)` }}><LogoLila largeur={largeur} /></div>
        <div style={{ ...face, transform: `rotateY(180deg) translateZ(${e + 1}px)` }}><LogoLila largeur={largeur} /></div>
      </div>
    </div>
  );
};

/** Texte sur étiquette pleine, légèrement de travers : la signature typographique de cette vidéo. */
export const Etiquettes: React.FC<{ t: number; a: number; fin?: number; haut: number; lignes: { m: string; taille: number; fond: string; c: string; rot: number }[] }> = ({ t, a, fin = 999, haut, lignes }) =>
  t < a || t >= fin ? null : (
    <div style={{ position: "absolute", top: haut, left: 0, width: 1080, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {lignes.map(({ m, taille, fond, c, rot }, i) => {
        const k = a <= 0 ? 1 : ressort(t, a + i * 0.08, 17, 9);
        return (
          <div key={i} style={{ background: fond, color: c, fontFamily: ABRIL, fontSize: taille, lineHeight: 1, whiteSpace: "nowrap", padding: `${taille * 0.11}px ${taille * 0.3}px ${taille * 0.2}px`, marginTop: i ? -12 : 0, transform: `rotate(${rot + (1 - k) * 9}deg) scale(${k})`, zIndex: i }}>{m}</div>
        );
      })}
    </div>
  );

type G = { m: typeof MOTS; s: number; e: number };
const groupes: G[] = (() => {
  const g: G[] = [];
  let c: typeof MOTS = [];
  MOTS.forEach((m, i) => {
    c.push(m);
    const s = MOTS[i + 1];
    if (/[.?,…:]$/.test(m.w) || !s || c.length === 4 || (c.length === 3 && !/[.?,…:]$/.test(s.w))) {
      g.push({ m: c, s: c[0].s, e: m.e });
      c = [];
    }
  });
  return g;
})();
export const SousTitres: React.FC<{ t: number; sauf: [number, number][] }> = ({ t, sauf }) => {
  const i = groupes.findIndex((g, k) => t >= g.s - 0.02 && t < Math.min(g.e + 0.4, (groupes[k + 1]?.s ?? 1e9) - 0.02));
  if (i < 0 || sauf.some(([a, b]) => groupes[i].s >= a - 0.05 && groupes[i].s < b)) return null;
  return (
    <div style={{ position: "absolute", top: 1446, left: 0, width: 1080, display: "flex", justifyContent: "center", gap: 8 }}>
      {groupes[i].m.map((m, k) => {
        const on = t >= m.s - 0.02;
        const p = va(t, m.s - 0.02, 0.12);
        return (
          <span key={k} style={{ fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 41, lineHeight: 1.1, padding: "10px 16px 12px", borderRadius: 999, background: on ? PRUNE : CREME, color: on ? CREME : "#A98A97", transform: `translateY(${on ? -8 * Math.sin(p * Math.PI) : 0}px)`, whiteSpace: "nowrap" }}>
            {m.w}
          </span>
        );
      })}
    </div>
  );
};

const FORMAT = 3.2; // hauteur / largeur affichée du pouce
export const Pouce: React.FC<{ ton?: "a" | "b" | "c" | "d"; x: number; y: number; l: number; rot?: number; o?: number; flou?: number; fondu?: boolean }> = ({ ton = "a", x, y, l, rot = 0, o = 1, flou = 0, fondu }) => (
  // x, y : bout du pouce
  <Img
    src={img(`pouce_${ton}.png`)}
    style={{ position: "absolute", width: l, left: x - l / 2, top: y - l * 0.09, transformOrigin: "50% 4%", transform: `rotate(${rot}deg)`, opacity: o, filter: `${flou ? `blur(${flou}px) ` : ""}drop-shadow(-8px 16px 14px rgba(46,10,27,.35))`, maxHeight: l * FORMAT, maskImage: fondu ? "linear-gradient(#000 48%, transparent 97%)" : undefined }}
  />
);

export const Rayons: React.FC<{ angle: number; a: string; b: string; cx: number; cy: number }> = ({ angle, a, b, cx, cy }) => (
  <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${angle}deg at ${cx}px ${cy}px, ${a} 0deg 12deg, ${b} 12deg 24deg)` }} />
);

export const Oeil: React.FC<{ taille: number; c: string }> = ({ taille, c }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24">
    <path d="M1.800 12S5.500 5.300 12 5.300 22.200 12 22.200 12 18.500 18.700 12 18.700 1.800 12 1.800 12Z" fill="none" stroke={c} strokeWidth="2.200" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3.400" fill={c} />
  </svg>
);
export const hasard = (s: string) => random(`v2-${s}`);
