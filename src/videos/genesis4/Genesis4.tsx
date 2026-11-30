import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { WHATSAPP } from "../../config";
import { IconeMessage } from "../../ui/FinGenesis";
import { IcSac } from "../../ui/Icones";
import { Logo } from "../../ui/Logo";
import { Mot, MotParMot } from "../../ui/MotParMot";
import { INTER } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import { Coeurs } from "../../styles/G04/Coeurs";
import { FondG04 } from "../../styles/G04/Fond";
import { Telephone } from "../../styles/G04/Telephone";
import { G04 } from "../../styles/G04/theme";
import { EcranMessages, EcranNuit, EcranProduit, EcranProfil, EcranRecherche } from "./Ecrans";
import { SonsGenesis4 } from "./Sons";

/*
 * Coupes calées sur la voix ET sur le beat de trap-sombre (152 BPM),
 * grille ancrée sur le drop (21,40 s = logo Genesis Studio).
 */
export const T4 = {
  p1: 0,
  p2: 2.85,
  p3: 6.4,
  p4: 10.74,
  p5: 13.9,
  p6: 16.66,
  p7: 19.43,
  logo: 21.4,
};
export const G4_FIGE = s(24.7);
export const G4_DUREE = s(25.2);

const r0 = (debut: number) => (x: number) => s(x - debut);

/** Légende en haut (une phrase = un plan), mot clé en rouge. */
const Legende: React.FC<{ mots: Mot[]; top?: number }> = ({ mots, top = 170 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <MotParMot mots={mots} taille={66} largeur={940} couleur={G04.texte} blocFond={G04.accent} blocTexte="#fff" />
  </div>
);

/* Entrée en 3D du téléphone à chaque plan (il s'incline entre les écrans). */
const useInclinaison = (sens = 1) => {
  const f = useCurrentFrame();
  const a = prog(f, 0, 14, EASE_OUT);
  return {
    rotY: interpolate(a, [0, 1], [32 * sens, -6 * sens]) + Math.sin(f / 30) * 2,
    rotX: interpolate(a, [0, 1], [10, 4]),
    y: interpolate(a, [0, 1], [120, 70]) + Math.sin(f / 22) * 6,
    echelle: interpolate(a, [0, 1], [1.52, 1.68]),
  };
};

/* ---------- 1. Votre boutique… dans la poche de vos clientes ---------- */
const Plan1: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p1);
  const g = prog(f, 0, s(2.6), EASE_IN_OUT);
  const taille = interpolate(g, [0, 1], [120, 300]);
  return (
    <AbsoluteFill>
      <FondG04 y={1050} force={g} />
      <div style={{ position: "absolute", left: 540, top: 1050, transform: "translate(-50%,-50%)" }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: taille * 2.6, height: taille * 2.6, transform: "translate(-50%,-50%)", borderRadius: "50%", background: `radial-gradient(circle, rgba(255,45,85,0.45) 0%, rgba(255,45,85,0) 65%)`, filter: "blur(10px)" }} />
        <div
          style={{
            position: "relative",
            width: taille,
            height: taille,
            borderRadius: taille * 0.23,
            background: `linear-gradient(150deg, #ff5577 0%, ${G04.accent} 45%, #b3001f 100%)`,
            boxShadow: `0 ${taille * 0.12}px ${taille * 0.35}px rgba(255,45,85,0.45), inset 0 2px 6px rgba(255,255,255,0.4)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(${interpolate(g, [0, 1], [-8, 0])}deg)`,
          }}
        >
          <IcSac taille={taille * 0.46} couleur="#fff" epaisseur={1.8} />
          <div style={{ fontFamily: INTER, fontWeight: 800, color: "#fff", fontSize: taille * 0.1, letterSpacing: taille * 0.025, marginTop: taille * 0.02 }}>ÉLÉGANCE</div>
        </div>
      </div>
      <Legende
        top={300}
        mots={[
          { t: "Votre", a: r(0.0) },
          { t: "boutique…", a: r(0.3) },
          { t: "dans", a: r(0.86) },
          { t: "la", a: r(1.32) },
          { t: "poche", a: r(1.44), bloc: true },
          { t: "de", a: r(1.72) },
          { t: "vos", a: r(1.88) },
          { t: "clientes.", a: r(1.96) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 2. Elles cherchent une robe. Elles la trouvent en deux secondes. ---------- */
const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p2);
  const inc = useInclinaison(1);
  return (
    <AbsoluteFill>
      <FondG04 />
      <Telephone {...inc}>
        <EcranRecherche f={f} tape={r(3.3)} resultats={r(4.6)} />
      </Telephone>
      <Legende
        mots={[
          { t: "Elles", a: r(3.04) },
          { t: "cherchent", a: r(3.32) },
          { t: "une", a: r(3.58) },
          { t: "robe.", a: r(3.82) },
          { t: "Elles", a: r(4.62) },
          { t: "la", a: r(4.72) },
          { t: "trouvent", a: r(4.86) },
          { t: "en", a: r(5.1) },
          { t: "deux secondes.", a: r(5.28), bloc: true },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 3. Votre catalogue, vos nouveautés, vos prix. Tout est là. ---------- */
const Plan3: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p3);
  const inc = useInclinaison(-1);
  // « Tout est là » : le téléphone pivote encore
  const tour = prog(f, r(9.9), 16, EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <FondG04 />
      <Telephone {...inc} rotY={inc.rotY + interpolate(tour, [0, 0.5, 1], [0, -16, 6])} rotX={inc.rotX + tour * 2}>
        <EcranProfil f={f} onglets={[0, r(7.82), r(8.86)]} prix={r(8.86)} />
      </Telephone>
      <Legende
        mots={[
          { t: "Votre", a: r(6.44) },
          { t: "catalogue,", a: r(6.88) },
          { t: "vos", a: r(7.82) },
          { t: "nouveautés,", a: r(7.94) },
          { t: "vos", a: r(8.86) },
          { t: "prix.", a: r(8.98) },
          { t: "Tout est là.", a: r(9.98), bloc: true },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 4. Elles aiment. Elles partagent à leurs copines. ---------- */
const Plan4: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p4);
  const inc = useInclinaison(1);
  const like = r(11.06);
  return (
    <AbsoluteFill>
      <FondG04 />
      <Telephone {...inc}>
        <EcranProduit f={f} like={like} partage={r(12.1)} envoye={r(12.95)} />
      </Telephone>
      {/* cœurs qui s'envolent hors de l'écran */}
      <Coeurs f={f} debut={like} x={790} y={1120} n={11} taille={58} />
      <Legende
        mots={[
          { t: "Elles", a: r(11.06) },
          { t: "aiment.", a: r(11.36), bloc: true },
          { t: "Elles", a: r(12.1) },
          { t: "partagent", a: r(12.24) },
          { t: "à", a: r(12.72) },
          { t: "leurs", a: r(12.82) },
          { t: "copines.", a: r(12.92) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 5. Et elles commandent… sans même vous appeler. ---------- */
const Plan5: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p5);
  const inc = useInclinaison(-1);
  return (
    <AbsoluteFill>
      <FondG04 />
      <Telephone {...inc}>
        <EcranMessages f={f} client={r(14.2)} reponse={r(15.3)} />
      </Telephone>
      <Legende
        mots={[
          { t: "Et", a: r(13.95) },
          { t: "elles", a: r(14.2) },
          { t: "commandent…", a: r(14.32), bloc: true },
          { t: "sans", a: r(15.06) },
          { t: "même", a: r(15.32) },
          { t: "vous", a: r(15.56) },
          { t: "appeler.", a: r(15.76) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 6. Votre boutique ne ferme plus jamais. ---------- */
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p6);
  const inc = useInclinaison(1);
  return (
    <AbsoluteFill>
      <FondG04 />
      <Telephone {...inc} heure="03:02">
        <EcranNuit f={f} notifs={[r(17.18), r(17.82), r(18.38)]} />
      </Telephone>
      <Legende
        mots={[
          { t: "Votre", a: r(16.9) },
          { t: "boutique", a: r(17.18) },
          { t: "ne", a: r(17.58) },
          { t: "ferme", a: r(17.82) },
          { t: "plus", a: r(18.22) },
          { t: "jamais.", a: r(18.38), bloc: true },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 7. Une appli comme celle-ci ? (traînées de lumière + néon) ---------- */
const Plan7: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T4.p7);
  const t1 = prog(f, 0, 14, EASE_IN_OUT);
  const t2 = prog(f, 3, 14, EASE_IN_OUT);
  const neon = prog(f, 13, 10);
  const scint = neon > 0 ? 0.85 + 0.15 * Math.abs(Math.sin(f * 1.7)) * (f < 26 ? 1 : 0) + (f >= 26 ? 0.15 : 0) : 0;
  const trainee = (t: number, angle: number, sens: number) => (
    <div
      style={{
        position: "absolute",
        left: 540,
        top: 960,
        width: 2400,
        height: 10,
        transform: `translate(-50%,-50%) rotate(${angle}deg) translateX(${interpolate(t, [0, 1], [-1800, 1800]) * sens}px)`,
        background: `linear-gradient(90deg, rgba(255,45,85,0) 0%, rgba(255,45,85,0.9) 70%, #fff 100%)`,
        boxShadow: `0 0 30px 8px rgba(255,45,85,0.7)`,
        borderRadius: 10,
        opacity: t > 0 && t < 1 ? 1 : 0,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ background: "#050507" }}>
      {trainee(t1, -28, 1)}
      {trainee(t2, 28, -1)}
      {/* éclat au croisement */}
      <div style={{ position: "absolute", left: 540, top: 960, width: 900, height: 900, transform: "translate(-50%,-50%)", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,45,85,0.55) 0%, rgba(255,45,85,0) 60%)", opacity: interpolate(f, [12, 16, 40], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 124,
            letterSpacing: 16,
            marginRight: -16,
            color: "#FFE6EC",
            opacity: neon * scint,
            textShadow: `0 0 8px #fff, 0 0 22px ${G04.accent}, 0 0 50px ${G04.accent}, 0 0 100px ${G04.accent}`,
            transform: `scale(${0.92 + 0.08 * neon})`,
          }}
        >
          ÉLÉGANCE
        </div>
      </AbsoluteFill>
      <Legende
        top={1250}
        mots={[
          { t: "Une", a: r(19.62) },
          { t: "appli", a: r(19.84) },
          { t: "comme", a: r(20.0) },
          { t: "celle-ci ?", a: r(20.24) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 8. Genesis Studio la crée pour vous. WhatsApp (sur le drop) ---------- */
const PlanFin: React.FC = () => {
  const f = Math.min(useCurrentFrame(), G4_FIGE - s(T4.logo));
  const r = r0(T4.logo);
  const logo = prog(f, 0, 14);
  const flash = interpolate(f, [0, 5], [1, 0], { extrapolateRight: "clamp" });
  const wa = prog(f, r(23.5), 12);
  return (
    <AbsoluteFill style={{ background: "#F4F3F1", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ opacity: logo, transform: `scale(${0.85 + 0.15 * logo})`, filter: `blur(${(1 - logo) * 14}px)` }}>
        <Logo largeur={600} />
      </div>
      <div style={{ marginTop: 50 }}>
        <MotParMot
          taille={60}
          largeur={940}
          poids={700}
          couleur="#141414"
          mots={[
            { t: "la", a: r(22.22) },
            { t: "crée", a: r(22.38) },
            { t: "pour", a: r(22.62) },
            { t: "vous.", a: r(22.74) },
          ]}
        />
      </div>
      <div
        style={{
          marginTop: 70,
          opacity: wa,
          transform: `translateY(${(1 - wa) * 30}px) scale(${0.92 + 0.08 * wa})`,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "28px 48px",
          borderRadius: 999,
          background: "#141414",
          color: "#F4F3F1",
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 52,
          boxShadow: `0 20px 50px rgba(255,45,85,0.25)`,
          border: `3px solid ${G04.accent}`,
        }}
      >
        <IconeMessage taille={54} couleur="#F4F3F1" />
        WhatsApp {WHATSAPP}
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

const PLANS: [number, number, React.FC][] = [
  [T4.p1, T4.p2, Plan1],
  [T4.p2, T4.p3, Plan2],
  [T4.p3, T4.p4, Plan3],
  [T4.p4, T4.p5, Plan4],
  [T4.p5, T4.p6, Plan5],
  [T4.p6, T4.p7, Plan6],
  [T4.p7, T4.logo, Plan7],
];

export const Genesis4: React.FC = () => (
  <AbsoluteFill style={{ background: G04.fond }}>
    {PLANS.map(([a, b, P], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
        <P />
      </Sequence>
    ))}
    <Sequence from={s(T4.logo)}>
      <PlanFin />
    </Sequence>
    <SonsGenesis4 dureeTotale={G4_DUREE} />
  </AbsoluteFill>
);
