import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, MARGE_COTE, MARQUE, PRIX_PUB_MONTANT } from "../../../config";
import { FinGenesis } from "../../../ui/FinGenesis";
import { MotParMot } from "../../../ui/MotParMot";
import { INTER, OSWALD, SERIF } from "../../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../../ui/temps";
import { Flacon3D, IVOIRE, OR, VELOURS, Vue } from "./Flacon3D";
import { SonsGenesisDec2 } from "./Sons";

/*
 * Genesis Déc. #2 — « No camera touched this ad » (fiche decembre/fiches/2.md, EN)
 * Une pub de parfum de luxe (fictif : OBSIDIAN No 9) en 3D, puis la caméra recule :
 * c'est un aperçu dans un éditeur de code. Plans calés sur la voix
 * (videos/genesis-2/timing.json, whisper).
 */

const T = {
  hook: [["No", 0.05], ["camera", 0.24], ["touched", 0.62], ["this", 0.95], ["ad.", 1.2]] as [string, number][],
  liste: [
    { mot: "Camera", t: 2.2 },
    { mot: "Studio", t: 2.45 },
    { mot: "Lights", t: 3.3 },
    { mot: "Actors", t: 4.2 },
  ],
  fichier: "obsidian-no9.tsx",
  besoin: "All you need:",
  cartes: [
    { mot: "Your product", t: 9.94 },
    { mot: "Something to say", t: 10.88 },
  ],
};

/* Plans (secondes de vidéo) */
export const D2 = {
  editeur: 2.1, // la caméra recule : c'est un éditeur
  balayage: 2.95, // relance : la lumière dorée traverse le flacon
  pub: 5.0, // retour dans la pub, pièce par pièce
  goutte: 6.4,
  code: 7.4,
  besoin: 8.9,
  prix: 12.2,
  fin: 16.9,
  moitie: 11.3,
};
export const D2_DUREE = s(22.6);
const FIN_FIGE = s(17.8);

const mots = (liste: [string, number][], debut: number, opts: Partial<{ serif: boolean; couleur: string }>[] = []) =>
  liste.map(([t, a], i) => ({ t, a: s(a - debut), ...(opts[i] ?? {}) }));

const mix3 = (k: number, a: [number, number, number], b: [number, number, number]): [number, number, number] => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
];
const k = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

/** La « caméra » de la pub, plan par plan (coupes franches entre les plans). */
const vueA = (t: number): Vue => {
  const base: Vue = { t, pos: [0, 0.4, 5.8], cible: [0, 0.3, 0], rotation: 0.4, spirale: 1, fil: 0, balayage: 9, goutte: -1, poussiere: 1 };
  if (t < D2.editeur) {
    // macro : épaule du flacon et bouchon, l'or liquide se dessine
    const q = k(t, 0, D2.editeur);
    return { ...base, pos: mix3(q, [1.7, 1.6, 4.6], [1.1, 1.3, 5.0]), cible: [0, 0.95, 0], rotation: 0.55 - q * 0.25, spirale: 0.15 + 0.85 * k(t, 0, 2.4) };
  }
  if (t < D2.pub) {
    // plan large, vu dans l'aperçu ; la lumière dorée balaie à 2,95 s
    return { ...base, rotation: 0.3 - (t - D2.editeur) * 0.12, balayage: interpolate(t, [D2.balayage, D2.balayage + 0.9], [2.2, -1.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) };
  }
  if (t < D2.goutte) {
    // « Every reflection » : gros plan sur les facettes du bouchon
    const q = k(t, D2.pub, D2.goutte);
    return { ...base, pos: mix3(q, [1.6, 1.9, 2.7], [1.0, 1.7, 2.9]), cible: [0, 0.85, 0], rotation: 0.1 + q * 0.6, balayage: 2.4 - q * 2.4 };
  }
  if (t < D2.code) {
    // « every drop of gold » : la goutte glisse sur le verre
    const q = k(t, D2.goutte, D2.code + 0.1);
    const gy = 0.45 - q * 0.95;
    return { ...base, pos: [0.8, gy + 0.25, 1.9], cible: [0.32, gy, 0.27], rotation: 0, goutte: q, spirale: 1 };
  }
  // « is code » : le flacon se décompose en fil de fer puis redevient du verre
  const fil = k(t, 7.45, 7.75) * (1 - k(t, 8.35, 8.85));
  return { ...base, pos: [0.9, 0.45, 3.4], cible: [0, 0.2, 0], rotation: -0.2 + (t - D2.code) * 0.35, fil, goutte: 1 };
};

/* ---------- petits éléments ---------- */
const Monogramme: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [s(D2.moitie) - 8, s(D2.moitie)], [0.65, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  return <Img src={staticFile("promo/monogramme.png")} style={{ position: "absolute", top: 150, right: 50, width: 86, height: 86, objectFit: "contain", opacity: o }} />;
};

/* lignes de code fictives (or et ivoire), défilent dans l'éditeur */
const CODE = [
  ["const", " bottle = ", "glass", "({ tint: ", "'obsidian'", " })"],
  ["bottle.", "cap", " = ", "facets", "(8, ", "gold", ")"],
  ["const", " ribbon = ", "liquidGold", "({ turns: ", "2.3", " })"],
  ["scene.", "light", "(", "'sweep'", ", { from: ", "'top'", " })"],
  ["drop.", "slide", "({ on: ", "'front'", ", ease: ", "'slow'", " })"],
  ["dust.", "rise", "({ count: ", "70", " })"],
  ["camera.", "macro", "(", "'cap'", ", ", "0.8s", ")"],
  ["label.", "engrave", "(", "'OBSIDIAN No 9'", ")"],
  ["render", "(", "1080", ", ", "1920", ", ", "30", ")"],
  ["export", " default ", "ad", ";"],
];
const LigneCode: React.FC<{ l: string[]; n: number }> = ({ l, n }) => (
  <div style={{ display: "flex", gap: 0, fontFamily: "monospace", fontSize: 25, lineHeight: "44px", whiteSpace: "pre" }}>
    <span style={{ color: "rgba(242,236,224,0.25)", width: 44 }}>{n}</span>
    {l.map((x, i) => (
      <span key={i} style={{ color: i % 2 === 0 ? OR : "rgba(242,236,224,0.82)" }}>
        {x}
      </span>
    ))}
  </div>
);

/* ================= 1-3. La pub 3D, puis l'éditeur (0 → 8,9 s) ================= */
const FEN = { x: 470, y: 250, l: 550, h: 978 }; // fenêtre d'aperçu (9:16)

const PubEtEditeur: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // recul de caméra : plein écran → fenêtre d'aperçu → plein écran
  const aller = prog(f, s(D2.editeur), 12, EASE_IN_OUT);
  const retour = prog(f, s(D2.pub) - 10, 10, EASE_IN_OUT);
  const e = aller * (1 - retour);
  const sc = 1 - e * (1 - FEN.l / 1080);
  const x = e * FEN.x;
  const y = e * FEN.y;
  const editeur = e;
  const lignesVisibles = Math.floor(interpolate(t, [D2.editeur + 0.2, D2.pub - 0.4], [2, CODE.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#15110F" }}>
      {/* éditeur de code (générique, aucune marque) */}
      <AbsoluteFill style={{ opacity: editeur }}>
        <div style={{ position: "absolute", top: 150, left: MARGE_COTE, right: MARGE_COTE, height: 70, display: "flex", alignItems: "center", gap: 14 }}>
          {["#5A4A3A", "#5A4A3A", "#5A4A3A"].map((c, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />
          ))}
          <div style={{ marginLeft: 20, padding: "8px 22px", borderRadius: 10, background: "#221B17", fontFamily: "monospace", fontSize: 26, color: IVOIRE }}>{T.fichier}</div>
          <div style={{ marginLeft: "auto", marginRight: 120, fontFamily: INTER, fontWeight: 600, fontSize: 24, color: OR, letterSpacing: 3 }}>● PREVIEW</div>
        </div>
        <div style={{ position: "absolute", top: FEN.y, left: MARGE_COTE - 10, width: FEN.x - MARGE_COTE - 10, height: FEN.h, overflow: "hidden" }}>
          {CODE.slice(0, lignesVisibles).map((l, i) => (
            <LigneCode key={i} l={l} n={i + 1} />
          ))}
          <div style={{ width: 14, height: 30, marginLeft: 44, marginTop: 6, background: OR, opacity: Math.floor(t * 3) % 2 ? 1 : 0.2 }} />
        </div>
        {/* ce qui n'a pas servi, barré en or sur la voix */}
        <div style={{ position: "absolute", top: 1300, left: MARGE_COTE, right: MARGE_COTE, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 40, rowGap: 0 }}>
          {T.liste.map(({ mot, t: tm }, i) => {
            const a = prog(f, s(D2.editeur) + 4 + i * 3, 9);
            const b = prog(f, s(tm), 7);
            return (
              <div key={mot} style={{ position: "relative", opacity: a, transform: `translateY(${(1 - a) * 30}px)` }}>
                <span style={{ fontFamily: OSWALD, fontWeight: 600, fontSize: 132, letterSpacing: 2, textTransform: "uppercase", color: b > 0.5 ? "rgba(242,236,224,0.45)" : IVOIRE }}>
                  {mot}
                </span>
                <div style={{ position: "absolute", left: -8, top: "54%", height: 9, width: `calc(${b * 100}% + 16px)`, background: OR, borderRadius: 5, boxShadow: `0 0 18px ${OR}` }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {/* la pub elle-même */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 1920,
          transformOrigin: "0 0",
          transform: `translate(${x}px, ${y}px) scale(${sc})`,
          borderRadius: 40 * e / sc,
          overflow: "hidden",
          boxShadow: e > 0 ? `0 0 0 ${3 / sc}px rgba(200,161,90,${0.6 * e}), 0 40px 120px rgba(0,0,0,0.6)` : "none",
        }}
      >
        <Flacon3D vue={vueA(t)} largeur={1080} hauteur={1920} />
        {/* titre de la pub (dans l'aperçu) */}
        <div
          style={{
            position: "absolute",
            top: 1480,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: e,
            fontFamily: OSWALD,
            fontWeight: 500,
            fontSize: 84,
            letterSpacing: 10,
            color: IVOIRE,
          }}
        >
          OBSIDIAN No 9
          <div style={{ margin: "14px auto 0", width: 380, height: 4, background: OR }} />
          <div style={{ marginTop: 18, fontSize: 46, letterSpacing: 12, color: OR }}>THE NIGHT, BOTTLED</div>
        </div>
      </div>
      {/* hook : grand, serif fine ivoire */}
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: 1 - aller }}>
        <MotParMot taille={124} largeur={960} couleur={IVOIRE} mots={mots(T.hook, 0).map((m) => ({ ...m, serif: true }))} />
      </div>
      {/* pièce par pièce : sous-titres */}
      <Sequence from={s(D2.pub)} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "linear-gradient(rgba(14,11,10,0), rgba(14,11,10,0.82) 35%)" }} />
        <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <MotParMot
            taille={100}
            largeur={960}
            couleur={IVOIRE}
            mots={mots(
              [["Every", 5.2], ["reflection,", 5.42], ["every", 6.44], ["drop", 6.62], ["of", 6.86], ["gold", 7.04], ["is", 7.42], ["code.", 8.1]],
              D2.pub,
              [{ serif: true }, { serif: true }, { serif: true }, { serif: true }, { serif: true }, { serif: true, couleur: OR }, { serif: true }, { couleur: OR }],
            )}
          />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

/* ================= 4. Tout ce qu'il vous faut (8,9 → 12,2 s) ================= */
const IcFlacon: React.FC = () => (
  <svg width={90} height={90} viewBox="0 0 24 24" fill="none" stroke={OR} strokeWidth={1.4} strokeLinejoin="round">
    <rect x="5" y="9" width="14" height="12" rx="2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <path d="M11 7v2M13 7v2" />
  </svg>
);
const IcParole: React.FC = () => (
  <svg width={90} height={90} viewBox="0 0 24 24" fill="none" stroke={OR} strokeWidth={1.4} strokeLinejoin="round">
    <path d="M4 5h16v10H10l-4 4v-4H4z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
);

const Besoin: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D2.besoin);
  return (
    <AbsoluteFill style={{ background: VELOURS, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <MotParMot taille={130} largeur={960} couleur={IVOIRE} mots={mots([["All", 9.16], ["you", 9.26], ["need:", 9.46]], D2.besoin).map((m) => ({ ...m, serif: true }))} />
      </div>
      <div style={{ position: "absolute", top: 760, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 48 }}>
        {T.cartes.map(({ mot, t }, i) => {
          const a = prog(f, r(t) - 3, 12);
          return (
            <div
              key={mot}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 40,
                padding: "52px 56px",
                borderRadius: 34,
                background: "#1A1411",
                border: `2px solid rgba(200,161,90,${0.25 + 0.5 * a})`,
                opacity: a,
                transform: `translateY(${(1 - a) * -70}px) rotate(${(1 - a) * (i ? 4 : -4)}deg)`,
              }}
            >
              {i === 0 ? <IcFlacon /> : <IcParole />}
              <span style={{ fontFamily: INTER, fontWeight: 700, fontSize: 70, color: IVOIRE, letterSpacing: -1.5 }}>{mot}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================= 5. Le prix (12,2 → 16,9 s) ================= */
const Prix: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D2.prix);
  const n = interpolate(f, [r(14.84), r(16.0)], [0, PRIX_PUB_MONTANT], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const montant = (Math.round(n / 50) * 50).toLocaleString("en-US");
  const pose = f >= r(16.0) ? 1 + 0.07 * Math.exp(-(f - r(16.0)) / 4) : 1;
  const trait = prog(f, r(16.0), 12);
  return (
    <AbsoluteFill style={{ background: VELOURS, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, marginTop: -60 }}>
        <div style={{ opacity: prog(f, r(12.32), 10), fontFamily: INTER, fontWeight: 600, fontSize: 40, letterSpacing: 14, color: OR, textTransform: "uppercase", marginRight: -14 }}>
          {MARQUE}
        </div>
        <MotParMot taille={150} largeur={960} couleur={IVOIRE} mots={mots([["Video", 13.86], ["ads", 14.14]], D2.prix).map((m) => ({ ...m, serif: true }))} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 26, opacity: prog(f, r(14.52), 8), transform: `scale(${pose})` }}>
          <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 96, color: IVOIRE }}>from</span>
          <span style={{ fontFamily: OSWALD, fontWeight: 600, fontSize: 230, color: OR, fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>{montant}</span>
        </div>
        <div style={{ fontFamily: OSWALD, fontWeight: 500, fontSize: 80, letterSpacing: 16, color: IVOIRE, opacity: prog(f, r(15.6), 8), marginTop: -30 }}>FCFA</div>
        <div style={{ width: 520 * trait, height: 4, background: OR, marginTop: 10 }} />
      </div>
    </AbsoluteFill>
  );
};

/* ================= 6. Fin ================= */
const Fin: React.FC = () => {
  const f = Math.min(useCurrentFrame(), FIN_FIGE - s(D2.fin));
  const a = prog(f, 4, 12);
  return (
    <AbsoluteFill>
      <FinGenesis fond={IVOIRE} texte={VELOURS} accent={OR} fixeA={FIN_FIGE - s(D2.fin)} />
      <div style={{ position: "absolute", top: 1580, left: 0, right: 0, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 72, color: "#8E6F36", opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
        Message us on WhatsApp
      </div>
    </AbsoluteFill>
  );
};

const Plan: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => (
  <Sequence from={s(de)} durationInFrames={s(a) - s(de)}>
    {children}
  </Sequence>
);

export const GenesisDec2: React.FC = () => (
  <AbsoluteFill style={{ background: VELOURS }}>
    <Plan de={0} a={D2.besoin}>
      <PubEtEditeur />
    </Plan>
    <Plan de={D2.besoin} a={D2.prix}>
      <Besoin />
    </Plan>
    <Plan de={D2.prix} a={D2.fin}>
      <Prix />
    </Plan>
    <Plan de={D2.fin} a={D2_DUREE / FPS}>
      <Fin />
    </Plan>
    <Monogramme />
    <SonsGenesisDec2 dureeTotale={D2_DUREE} />
  </AbsoluteFill>
);
