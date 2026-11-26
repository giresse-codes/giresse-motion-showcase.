import React from "react";
import {
  AbsoluteFill,
  Audio,
  Freeze,
  Img,
  Sequence,
  getStaticFiles,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { WHATSAPP } from "../../config";
import { Logo } from "../../ui/Logo";
import { IconeMessage } from "../../ui/FinGenesis";
import { IPhone } from "../../ui/IPhone";
import {
  IcBulle,
  IcCheck,
  IcCloche,
  IcCoeur,
  IcEclair,
  IcGraph,
  IcLecture,
  IcLoupe,
  IcMobile,
  IcNavigateur,
  IcPanier,
  IcSac,
} from "../../ui/Icones";
import { MotParMot } from "../../ui/MotParMot";
import { matrice3dVersQuad } from "../../ui/perspective";
import { INTER, SERIF } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import { Fond } from "../../styles/G03/Fond";
import { Interrupteur } from "../../styles/G03/Interrupteur";
import { MotGeant } from "../../styles/G03/MotGeant";
import { SphereOrbite } from "../../styles/G03/Sphere";
import { G03 } from "../../styles/G03/theme";
import {
  CarteMarque,
  CartePhoto,
  EcranCommandes,
  MaqAppli,
  MaqAuto,
  MaqMotion,
  MaqSite,
} from "./Maquettes";

/* Découpage calé sur la voix (secondes, mesurées avec whisper : videos/genesis-2/timing.json) */
const T = {
  s1: 0,
  s2: 2.1,
  s3: 3.25,
  s4: 5.95,
  s5: 8.62,
  s6: 10.45,
  s7: 14.25,
  s8: 17.55,
  s9: 19.45,
  s10: 23.22,
  s11: 24.86,
  s12: 26.45,
  finVoix: 31.32,
};
export const G2_FIGE = s(31.45); // tout est figé à partir d'ici (image fixe de fin)
export const G2_DUREE = s(31.95);

const Centre: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", ...style }}>{children}</AbsoluteFill>
);

/* ---------------- 1. Vous avez construit quelque chose ---------------- */
const Plan1: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s1);
  const bande = prog(f, r(0.2), 10);
  const pill = prog(f, r(1.1), 12);
  return (
    <Centre>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 46, marginTop: -60 }}>
        <MotGeant texte="Vous" taille={320} debut={0} ecart={1.6} />
        <div
          style={{
            width: 1080,
            padding: "26px 0",
            display: "flex",
            justifyContent: "center",
            background: "rgba(255,255,255,0.38)",
            backdropFilter: "blur(18px)",
            borderTop: "1px solid rgba(255,255,255,0.7)",
            borderBottom: "1px solid rgba(140,131,119,0.25)",
            opacity: bande,
            transform: `scaleY(${0.6 + bande * 0.4})`,
          }}
        >
          <MotGeant texte="avez construit" taille={118} debut={r(0.24)} ecart={0.9} />
        </div>
        <div
          style={{
            background: G03.taupe,
            borderRadius: 999,
            padding: "18px 56px 26px",
            opacity: pill,
            transform: `scale(${0.7 + 0.3 * pill})`,
            filter: `blur(${(1 - pill) * 10}px)`,
          }}
        >
          <MotGeant texte="quelque chose" taille={112} debut={r(1.12)} ecart={0.8} couleur="#F4F3F1" />
        </div>
      </div>
    </Centre>
  );
};

/* ---------------- 2. Un business ---------------- */
const Tuile3D: React.FC<{ children: React.ReactNode; taille: number }> = ({ children, taille }) => (
  <div
    style={{
      width: taille,
      height: taille,
      borderRadius: taille * 0.28,
      background: "linear-gradient(150deg,#E9E6E1 0%,#BDB8B0 55%,#9B958C 100%)",
      boxShadow: `inset 0 ${taille * 0.04}px ${taille * 0.06}px rgba(255,255,255,0.9), inset 0 -${taille * 0.06}px ${taille * 0.1}px rgba(0,0,0,0.18), 0 ${taille * 0.2}px ${taille * 0.3}px rgba(40,34,26,0.22)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s2);
  const monte = prog(f, 0, 22);
  const icones = [
    { el: <IcSac taille={70} couleur="#4A443D" epaisseur={2.2} />, x: 90, y: 860, t: 150 },
    { el: <IcBulle taille={64} couleur="#4A443D" epaisseur={2.2} />, x: 830, y: 920, t: 140 },
    { el: <IcGraph taille={66} couleur="#4A443D" epaisseur={2.2} />, x: 60, y: 1290, t: 130 },
    { el: <IcCoeur taille={60} couleur="#4A443D" epaisseur={2.2} />, x: 860, y: 1330, t: 128 },
    { el: <IcCloche taille={52} couleur="#4A443D" epaisseur={2.2} />, x: 220, y: 1620, t: 108 },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 210, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <MotGeant texte="Un" taille={150} debut={r(2.18)} ecart={1.2} couleur={G03.taupe} />
        <MotGeant texte="business" taille={212} debut={r(2.34)} ecart={1.1} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 540 - 250,
          top: interpolate(monte, [0, 1], [1950, 760]),
          transform: `rotate(${interpolate(monte, [0, 1], [8, -3])}deg)`,
        }}
      >
        <IPhone largeur={500} ecranFond="#FBFAF8">
          <EcranCommandes f={f} />
        </IPhone>
      </div>
      {icones.map((ic, i) => {
        const a = prog(f, 4 + i * 2, 14);
        const fl = Math.sin((f + i * 17) / 9) * 14;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: ic.x,
              top: ic.y + fl + (1 - a) * 120,
              opacity: a,
              transform: `rotate(${Math.sin((f + i * 11) / 14) * 8 - 6 + i * 4}deg) scale(${0.6 + 0.4 * a})`,
            }}
          >
            <Tuile3D taille={ic.t}>{ic.el}</Tuile3D>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- 3. Une idée qui mérite d'être connue ---------------- */
const Plan3: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s3);
  const cartes: { el: React.ReactNode; x: number; y: number; prof: number; rot: number }[] = [
    { el: <CartePhoto src="genesis-2/biz-epicerie.jpg" largeur={290} hauteur={380} pos="40% 30%" />, x: 70, y: 180, prof: 1, rot: -6 },
    { el: <CarteMarque nom="Le Mboa Grill" metier="Restaurant" ton="sombre" largeur={270} hauteur={330} />, x: 720, y: 150, prof: 0.7, rot: 5 },
    { el: <CarteMarque nom="Salon Nayah" metier="Coiffure" ton="taupe" largeur={230} hauteur={280} />, x: 420, y: 90, prof: 0.45, rot: -2 },
    { el: <CartePhoto src="genesis-2/telephone-cafe.jpg" largeur={300} hauteur={360} pos="55% 50%" />, x: 720, y: 1300, prof: 1, rot: 6 },
    { el: <CarteMarque nom="Boulangerie du Wouri" metier="Boulangerie" ton="clair" largeur={280} hauteur={330} />, x: 60, y: 1320, prof: 0.85, rot: -5 },
    { el: <CarteMarque nom="Karité d'Or" metier="Cosmétiques" ton="taupe" largeur={220} hauteur={270} />, x: 410, y: 1500, prof: 0.5, rot: 3 },
    { el: <CarteMarque nom="Atelier Bonabéri" metier="Couture" ton="sombre" largeur={200} hauteur={250} />, x: -40, y: 820, prof: 0.4, rot: -9 },
    { el: <CarteMarque nom="Café Akwa" metier="Café" ton="clair" largeur={200} hauteur={250} />, x: 900, y: 760, prof: 0.4, rot: 8 },
  ];
  const tri = [...cartes.keys()].sort((a, b) => cartes[a].prof - cartes[b].prof);
  const bascule = prog(f, r(3.78), 8);
  return (
    <AbsoluteFill>
      {tri.map((i) => {
        const c = cartes[i];
        const a = prog(f, 2 + i * 2.2, 16);
        const dy = -f * 2.2 * c.prof;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y + dy + (1 - a) * 160 + 40,
              opacity: a,
              filter: c.prof < 0.6 ? `blur(${(0.6 - c.prof) * 8}px)` : undefined,
              transform: `rotate(${c.rot + Math.sin((f + i * 9) / 18) * 2}deg) scale(${0.85 + 0.15 * a})`,
            }}
          >
            {c.el}
          </div>
        );
      })}
      <Centre style={{ flexDirection: "column", gap: 30 }}>
        <div style={{ transform: `translateY(${-bascule * 70}px) scale(${1 - bascule * 0.18})` }}>
          <MotGeant texte="Une idée" taille={196} debut={r(3.3)} ecart={1.1} />
        </div>
        <div style={{ position: "absolute", top: 1000 }}>
          <MotParMot
            taille={92}
            largeur={900}
            mots={[
              { t: "qui", a: r(3.8) },
              { t: "mérite", a: r(4.44) },
              { t: "d'être", a: r(4.88) },
              { t: "connue.", a: r(5.14), serif: true, bloc: true },
            ]}
          />
        </div>
      </Centre>
    </AbsoluteFill>
  );
};

/* ---------------- 4. Maintenant, il est temps que le monde la voie ---------------- */
const Plan4: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s4);
  const passe = prog(f, 0, s(1.5), EASE_IN_OUT);
  const sphere = prog(f, r(6.3), 22);
  return (
    <AbsoluteFill>
      <Centre style={{ top: -120 }}>
        <SphereOrbite taille={720} etiquettes={["Douala", "Clients", "Yaoundé", "Ventes", "Bafoussam", "Commandes"]} apparition={sphere} />
      </Centre>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: interpolate(passe, [0, 1], [1080, -1900]),
          filter: `blur(${Math.sin(passe * Math.PI) * 3}px)`,
        }}
      >
        <MotGeant texte="Maintenant" taille={300} debut={0} ecart={0.6} />
      </div>
      <div style={{ position: "absolute", top: 1350, width: "100%", display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={88}
          largeur={940}
          mots={[
            { t: "il", a: r(6.88) },
            { t: "est", a: r(7.04) },
            { t: "temps", a: r(7.14) },
            { t: "que", a: r(7.38) },
            { t: "le", a: r(7.56) },
            { t: "monde", a: r(7.66), serif: true },
            { t: "la", a: r(7.82) },
            { t: "voie.", a: r(8.0) },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 5. Voici Genesis Studio ---------------- */
const Plan5: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s5);
  const coupe = r(9.14);
  if (f < coupe) {
    return (
      <Centre>
        <MotGeant texte="Voici" taille={300} debut={r(8.7)} ecart={1.4} />
      </Centre>
    );
  }
  const g = f - coupe;
  const logo = prog(g, 0, 16);
  const barre = prog(g, 6, 12);
  const txt = "genesis-studio";
  const n = Math.max(0, Math.min(txt.length, Math.floor((g - 10) / 1.3)));
  const curseur = Math.floor(g / 8) % 2 === 0;
  return (
    <Centre style={{ flexDirection: "column" }}>
      <div style={{ opacity: logo, transform: `scale(${0.9 + 0.1 * logo})`, filter: `blur(${(1 - logo) * 16}px)` }}>
        <Logo largeur={600} />
      </div>
      <div
        style={{
          marginTop: 120,
          width: 880,
          height: 128,
          borderRadius: 999,
          background: "#fff",
          boxShadow: "0 30px 70px rgba(40,34,26,0.14)",
          display: "flex",
          alignItems: "center",
          gap: 26,
          padding: "0 44px",
          opacity: barre,
          transform: `translateY(${(1 - barre) * 40}px)`,
          fontFamily: INTER,
          fontSize: 54,
          fontWeight: 600,
          color: G03.encre,
        }}
      >
        <IcLoupe taille={52} couleur={G03.taupe} epaisseur={2.4} />
        <span>
          {txt.slice(0, n)}
          <span style={{ display: "inline-block", width: 4, height: 60, marginLeft: 4, verticalAlign: "middle", background: G03.encre, opacity: curseur ? 1 : 0 }} />
        </span>
      </div>
    </Centre>
  );
};

/* ---------------- 6. Motion design. Sites web. Applications. Automatisation. ---------------- */
const SERVICES = [
  { nom: "Motion design", a: 10.58, Maq: MaqMotion },
  { nom: "Sites web", a: 11.66, Maq: MaqSite },
  { nom: "Applications", a: 12.42, Maq: MaqAppli },
  { nom: "Automatisation", a: 13.32, Maq: MaqAuto },
];
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s6);
  let actif = -1;
  SERVICES.forEach((sv, i) => {
    if (f >= r(sv.a) - 2) actif = i;
  });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 210, left: 90 }}>
        {SERVICES.map((sv, i) => {
          const app = prog(f, i * 2, 10);
          const on = prog(f, r(sv.a) - 2, 6);
          const passe = actif > i;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                height: 132,
                opacity: app,
                transform: `translateX(${(1 - app) * -40 + on * 24 - (passe ? 24 * prog(f, r(SERVICES[i + 1].a) - 2, 6) : 0)}px)`,
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: G03.taupe,
                  marginRight: 30,
                  transform: `scale(${actif === i ? on : 0})`,
                }}
              />
              <span
                style={{
                  fontFamily: INTER,
                  fontWeight: 800,
                  fontSize: 104,
                  letterSpacing: -5,
                  color: actif === i ? G03.encre : "#C9C4BC",
                }}
              >
                {sv.nom}
              </span>
            </div>
          );
        })}
      </div>
      {SERVICES.map((sv, i) => {
        if (i !== actif) return null;
        const loc = f - (r(sv.a) - 2);
        const a = prog(loc, 0, 12);
        const Maq = sv.Maq;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 830,
              left: 0,
              right: 0,
              height: 940,
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              opacity: a,
              transform: `translateY(${(1 - a) * 90}px) scale(${0.94 + 0.06 * a})`,
              filter: `blur(${(1 - a) * 10}px)`,
            }}
          >
            <Maq f={loc} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- 7. Tout ce qu'il faut… au même endroit ---------------- */
const Plan7: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s7);
  const reunit = prog(f, r(16.26), 16, EASE_IN_OUT);
  const carte = prog(f, r(16.7), 14);
  const tuiles = [
    { ic: <IcLecture taille={64} couleur={G03.encre} />, l: "Motion" },
    { ic: <IcNavigateur taille={64} couleur={G03.encre} />, l: "Sites" },
    { ic: <IcMobile taille={64} couleur={G03.encre} />, l: "Applis" },
    { ic: <IcEclair taille={64} couleur={G03.encre} />, l: "Automatisation" },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, width: "100%", display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={104}
          largeur={960}
          mots={[
            { t: "Tout", a: r(14.32) },
            { t: "ce", a: r(14.44) },
            { t: "qu'il", a: r(14.58) },
            { t: "faut", a: r(14.7) },
            { t: "pour", a: r(14.9) },
            { t: "faire", a: r(15.08) },
            { t: "grandir", a: r(15.26), serif: true },
            { t: "votre", a: r(15.68) },
            { t: "marque", a: r(15.82), bloc: true },
          ]}
        />
      </div>
      {tuiles.map((t, i) => {
        const a = prog(f, 4 + i * 3, 12);
        const gx = i % 2 === 0 ? 300 : 780;
        const gy = i < 2 ? 1010 : 1330;
        const x = interpolate(reunit, [0, 1], [gx, 540]);
        const y = interpolate(reunit, [0, 1], [gy, 1200]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 200,
              top: y - 140,
              width: 400,
              height: 280,
              borderRadius: 36,
              background: "#fff",
              boxShadow: "0 30px 60px rgba(40,34,26,0.12)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              opacity: a * (1 - carte),
              transform: `scale(${(0.8 + 0.2 * a) * (1 - reunit * 0.3)}) rotate(${(1 - reunit) * (i - 1.5) * 3}deg)`,
              fontFamily: INTER,
              fontWeight: 700,
              fontSize: 40,
              color: G03.encre,
            }}
          >
            {t.ic}
            {t.l}
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 540 - 380,
          top: 1200 - 300,
          width: 760,
          height: 600,
          borderRadius: 48,
          background: "#fff",
          boxShadow: "0 50px 100px rgba(40,34,26,0.18)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 34,
          opacity: carte,
          transform: `scale(${0.8 + 0.2 * carte})`,
        }}
      >
        <Logo largeur={380} />
        <div style={{ display: "flex", gap: 18 }}>
          {[IcLecture, IcNavigateur, IcMobile, IcEclair].map((Ic, i) => (
            <div key={i} style={{ width: 74, height: 74, borderRadius: 22, background: G03.encre, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ic taille={38} couleur="#fff" />
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1590, width: "100%", display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={96}
          largeur={960}
          mots={[
            { t: "au", a: r(16.26) },
            { t: "même", a: r(16.62) },
            { t: "endroit.", a: r(16.84), serif: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 8. Le jour. La nuit. ---------------- */
// écran de l'ordinateur dans bureau.jpg (coordonnées dans le cadre 1080x1920)
const ECRAN: [number, number][] = [
  [179, 790],
  [320, 730],
  [407, 888],
  [288, 972],
];
const Plan8: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s8);
  const nuit = prog(f, r(18.48), 10, EASE_IN_OUT);
  const zoom = 1.04 + f * 0.0012;
  const ecranTxt = nuit < 0.5 ? "Le jour" : "La nuit";
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "35% 45%" }}>
        <Img
          src={staticFile("genesis-2/bureau.jpg")}
          style={{
            width: 1080,
            height: 1920,
            objectFit: "cover",
            filter: `brightness(${interpolate(nuit, [0, 1], [1.75, 0.55])}) saturate(${interpolate(nuit, [0, 1], [0.95, 0.6])}) sepia(${interpolate(nuit, [0, 1], [0.18, 0])})`,
          }}
        />
        {/* lumière du jour (fenêtre) */}
        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at 75% 20%, rgba(255,238,210,0.55), rgba(255,238,210,0) 60%)",
            opacity: 1 - nuit,
            mixBlendMode: "screen",
          }}
        />
        {/* nuit bleutée */}
        <AbsoluteFill style={{ background: "rgba(8,12,28,0.45)", opacity: nuit }} />
        {/* écran allumé */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 400,
            height: 260,
            transformOrigin: "0 0",
            transform: matrice3dVersQuad(400, 260, ECRAN),
            background: nuit < 0.5 ? "linear-gradient(160deg,#FFFFFF,#E9E4DC)" : "linear-gradient(160deg,#1E2230,#0E1018)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 88,
            letterSpacing: -3,
            color: nuit < 0.5 ? G03.encre : "#F4F3F1",
            boxShadow: `0 0 120px ${nuit < 0.5 ? "rgba(255,250,240,0.6)" : "rgba(150,170,255,0.55)"}`,
            opacity: prog(f, 0, 6),
          }}
        >
          {ecranTxt}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      <div style={{ position: "absolute", left: 80, bottom: 260 }}>
        {nuit < 0.5 ? (
          <MotGeant key="j" texte="Le jour." taille={230} debut={r(17.64)} ecart={1.1} couleur="#F4F3F1" />
        ) : (
          <MotGeant key="n" texte="La nuit." taille={230} debut={r(18.54)} ecart={1.1} couleur="#F4F3F1" serif />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 9. Vos visuels se créent… + pilote automatique + grille qui explose ---------------- */
const TACHES = [
  { t: "Créer une pub", a: 20.2 },
  { t: "Publier sur les réseaux", a: 20.55 },
  { t: "Répondre aux clients", a: 21.08 },
  { t: "Envoyer les factures", a: 21.5 },
  { t: "Relancer les paniers", a: 21.9 },
  { t: "Suivre les ventes", a: 22.3 },
];
const Plan9: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s9);
  const explose = r(22.42);
  if (f >= explose) return <GrilleExplose f={f - explose} />;
  const on = prog(f, r(19.62), 8);
  const carte = prog(f, 0, 10);
  const defil = interpolate(f, [r(21.0), r(22.4)], [0, 230], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 200, width: "100%", display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={80}
          largeur={960}
          mots={[
            { t: "Vos", a: r(19.54) },
            { t: "visuels", a: r(19.64) },
            { t: "se", a: r(20.02) },
            { t: "créent,", a: r(20.22), serif: true },
            { t: "vos", a: r(20.78) },
            { t: "messages", a: r(20.86) },
            { t: "partent,", a: r(21.08), serif: true },
            { t: "vos", a: r(21.9) },
            { t: "ventes", a: r(22.0) },
            { t: "avancent.", a: r(22.2), bloc: true },
          ]}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 90,
          width: 900,
          height: 170,
          borderRadius: 40,
          background: "#fff",
          boxShadow: "0 30px 70px rgba(40,34,26,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px",
          opacity: carte,
          transform: `translateY(${(1 - carte) * 40}px)`,
        }}
      >
        <div style={{ fontFamily: INTER }}>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2, color: G03.encre }}>Pilote automatique</div>
          <div style={{ fontSize: 30, fontWeight: 600, color: on > 0.5 ? G03.encre : "#9A948B", marginTop: 4 }}>
            {on > 0.5 ? "ON · actif 24 h/24" : "OFF"}
          </div>
        </div>
        <Interrupteur p={on} taille={104} />
      </div>
      <div style={{ position: "absolute", top: 790, left: 90, width: 900, height: 920, overflow: "hidden", borderRadius: 40 }}>
        <div style={{ transform: `translateY(${-defil}px)` }}>
          {TACHES.map((tk, i) => {
            const a = prog(f, r(19.8) + i * 3, 10);
            const ok = prog(f, r(tk.a), 7);
            return (
              <div
                key={i}
                style={{
                  height: 170,
                  marginBottom: 18,
                  borderRadius: 34,
                  background: ok > 0.5 ? "#fff" : "rgba(255,255,255,0.55)",
                  boxShadow: ok > 0.5 ? "0 20px 40px rgba(40,34,26,0.10)" : undefined,
                  display: "flex",
                  alignItems: "center",
                  gap: 34,
                  padding: "0 40px",
                  opacity: a,
                  transform: `translateX(${(1 - a) * 60}px)`,
                  fontFamily: INTER,
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    border: `4px solid ${ok > 0.5 ? G03.encre : "#C9C4BC"}`,
                    background: ok > 0.5 ? G03.encre : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ transform: `scale(${ok})` }}>
                    <IcCheck taille={42} couleur="#fff" epaisseur={3} />
                  </div>
                </div>
                <div style={{ flex: 1, fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: ok > 0.5 ? G03.encre : "#9A948B" }}>{tk.t}</div>
                <div style={{ fontSize: 28, fontWeight: 600, color: G03.taupe, opacity: ok }}>fait</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const GrilleExplose: React.FC<{ f: number }> = ({ f }) => {
  const e = prog(f, 4, 20, (t) => t * t);
  const items: React.ReactNode[] = [
    <CartePhoto key="a" src="genesis-2/biz-epicerie.jpg" largeur={300} hauteur={300} />,
    <CarteMarque key="b" nom="Le Mboa Grill" metier="Pub 24 h" ton="sombre" largeur={300} hauteur={300} />,
    <CarteMarque key="c" nom="Élégance" metier="Site web" ton="clair" largeur={300} hauteur={300} />,
    <CarteMarque key="d" nom="Karité d'Or" metier="Story" ton="taupe" largeur={300} hauteur={300} />,
    <CartePhoto key="e" src="genesis-2/telephone-cafe.jpg" largeur={300} hauteur={300} />,
    <CarteMarque key="f" nom="Café Akwa" metier="Menu" ton="sombre" largeur={300} hauteur={300} />,
    <CarteMarque key="g" nom="Salon Nayah" metier="Réservations" ton="clair" largeur={300} hauteur={300} />,
    <CartePhoto key="h" src="genesis-2/bureau.jpg" largeur={300} hauteur={300} pos="30% 45%" />,
    <CarteMarque key="i" nom="Wouri Market" metier="Promo" ton="taupe" largeur={300} hauteur={300} />,
    <CarteMarque key="j" nom="Atelier Bonabéri" metier="Catalogue" ton="clair" largeur={300} hauteur={300} />,
    <CarteMarque key="k" nom="Boulangerie du Wouri" metier="Affiche" ton="sombre" largeur={300} hauteur={300} />,
    <CarteMarque key="l" nom="Mode Akwa" metier="Reel" ton="taupe" largeur={300} hauteur={300} />,
  ];
  return (
    <AbsoluteFill>
      {items.map((it, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 60 + col * 330;
        const y = 300 + row * 330;
        const cx = x + 150 - 540;
        const cy = y + 150 - 960;
        const ang = Math.atan2(cy, cx);
        const d = 1400 * e;
        const app = prog(f, i * 0.4, 6);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.cos(ang) * d,
              top: y + Math.sin(ang) * d,
              transform: `rotate(${e * ((i * 37) % 60 - 30)}deg) scale(${(0.9 + 0.1 * app) * (1 + e * 0.5)})`,
              opacity: app,
              filter: `blur(${e * 10}px)`,
            }}
          >
            {it}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- 10. Vous gérez votre business + chiffre ---------------- */
const Plan10: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s10);
  const c = prog(f, 2, s(1.35), EASE_OUT);
  const val = Math.round(48750 * c);
  const txt = val.toLocaleString("fr-FR").replace(/ | /g, " ");
  const barres = [0.32, 0.45, 0.38, 0.55, 0.5, 0.62, 0.58, 0.72, 0.68, 0.84, 0.8, 1];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 210, width: "100%", display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={96}
          largeur={960}
          mots={[
            { t: "Vous", a: r(23.28) },
            { t: "gérez", a: r(23.5) },
            { t: "votre", a: r(23.82) },
            { t: "business.", a: r(24.0), bloc: true },
          ]}
        />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 330, height: 900, display: "flex", alignItems: "flex-end", gap: 18 }}>
        {barres.map((h, i) => {
          const a = prog(f, 2 + i * 1.5, 16);
          return <div key={i} style={{ flex: 1, height: `${h * 100 * a}%`, borderRadius: 18, background: i === barres.length - 1 ? "#BDB8B0" : "#DCD8D2" }} />;
        })}
      </div>
      <Centre style={{ flexDirection: "column", top: 120 }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 210, letterSpacing: -10, color: G03.encre, fontVariantNumeric: "tabular-nums" }}>
          {txt} $
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 32, color: "#7A746B", marginTop: 10 }}>
          exemple de ventes suivies dans un tableau de bord
        </div>
      </Centre>
    </AbsoluteFill>
  );
};

/* ---------------- 11. Nous, on le fait briller ---------------- */
const Plan11: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s11);
  const brille = prog(f, r(25.95), 20, EASE_IN_OUT);
  const etoiles = [
    [180, 1130, 1],
    [880, 1010, 0.8],
    [820, 1330, 0.6],
    [250, 1400, 0.7],
  ];
  return (
    <AbsoluteFill>
      <Centre style={{ flexDirection: "column", gap: 10 }}>
        <MotGeant texte="Nous," taille={300} debut={r(24.92)} ecart={1.4} />
        <MotParMot
          taille={130}
          largeur={960}
          mots={[
            { t: "on", a: r(25.4) },
            { t: "le", a: r(25.5) },
            { t: "fait", a: r(25.64) },
          ]}
        />
        <div style={{ position: "relative" }}>
          <MotGeant texte="briller." taille={300} debut={r(25.74)} ecart={1.1} serif />
          <div
            style={{
              position: "absolute",
              inset: 0,
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 300,
              lineHeight: 1,
              color: "transparent",
              backgroundImage: `linear-gradient(105deg, rgba(255,255,255,0) ${brille * 140 - 40}%, rgba(255,255,255,0.95) ${brille * 140 - 20}%, rgba(255,255,255,0) ${brille * 140}%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            briller.
          </div>
        </div>
      </Centre>
      {etoiles.map(([x, y, k], i) => {
        const a = prog(f, r(25.9) + i * 3, 10);
        const sc = a * (1 - prog(f, r(25.9) + i * 3 + 14, 12) * 0.6) * k;
        return (
          <svg key={i} width="90" height="90" viewBox="0 0 24 24" style={{ position: "absolute", left: x - 45, top: y - 45, transform: `scale(${sc}) rotate(${f * 2}deg)`, opacity: a }}>
            <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill={G03.taupe} />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- 12. Genesis Studio. Votre studio digital, à Douala. WhatsApp ---------------- */
const Plan12: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - T.s12);
  const logo = prog(f, r(26.5), 18);
  const wa = prog(f, r(30.0), 12);
  return (
    <Centre style={{ flexDirection: "column" }}>
      <div style={{ opacity: logo, transform: `scale(${0.88 + 0.12 * logo})`, filter: `blur(${(1 - logo) * 18}px)` }}>
        <Logo largeur={600} />
      </div>
      <div style={{ marginTop: 80 }}>
        <MotParMot
          taille={72}
          largeur={960}
          poids={700}
          mots={[
            { t: "Votre", a: r(27.8) },
            { t: "studio", a: r(28.04) },
            { t: "digital,", a: r(28.34), serif: true },
            { t: "à", a: r(28.88) },
            { t: "Douala.", a: r(29.32) },
          ]}
        />
      </div>
      <div
        style={{
          marginTop: 80,
          opacity: wa,
          transform: `translateY(${(1 - wa) * 30}px) scale(${0.92 + 0.08 * wa})`,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "28px 48px",
          borderRadius: 999,
          background: G03.encre,
          color: "#F4F3F1",
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 52,
          boxShadow: "0 30px 60px rgba(20,20,20,0.25)",
        }}
      >
        <IconeMessage taille={54} couleur="#F4F3F1" />
        WhatsApp {WHATSAPP}
      </div>
    </Centre>
  );
};

/* ---------------- Sons ---------------- */
const MUSIQUE = "sons/musiques/minimal-premium.mp3";
const Effet: React.FC<{ a: number; f: string; v?: number }> = ({ a, f, v = 0.5 }) => (
  <Sequence from={s(a)} durationInFrames={s(1.5)} layout="none">
    <Audio src={staticFile(`sons/effets/${f}.mp3`)} volume={v} />
  </Sequence>
);

const PLANS: [number, number, React.FC][] = [
  [T.s1, T.s2, Plan1],
  [T.s2, T.s3, Plan2],
  [T.s3, T.s4, Plan3],
  [T.s4, T.s5, Plan4],
  [T.s5, T.s6, Plan5],
  [T.s6, T.s7, Plan6],
  [T.s7, T.s8, Plan7],
  [T.s8, T.s9, Plan8],
  [T.s9, T.s10, Plan9],
  [T.s10, T.s11, Plan10],
  [T.s11, T.s12, Plan11],
];

export const Genesis2: React.FC = () => {
  const f = useCurrentFrame();
  const musique = getStaticFiles().some((x) => x.name === MUSIQUE);
  return (
    <AbsoluteFill style={{ background: G03.fond }}>
      {f < G2_FIGE ? <Fond /> : <Freeze frame={G2_FIGE}><Fond /></Freeze>}
      {PLANS.map(([a, b, P], i) => (
        <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
          <P />
        </Sequence>
      ))}
      <Sequence from={s(T.s12)}>
        {f < G2_FIGE ? <Plan12 /> : <Freeze frame={G2_FIGE - s(T.s12)}><Plan12 /></Freeze>}
      </Sequence>

      <Audio src={staticFile("videos/genesis-2/voix.mp3")} volume={1} />
      {musique && (
        <Audio
          src={staticFile(MUSIQUE)}
          volume={(fr) => (fr / 30 < T.finVoix ? 0.15 : 0.25)}
        />
      )}
      <Effet a={1.1} f="pop" v={0.45} />
      <Effet a={5.98} f="whoosh" v={0.55} />
      <Effet a={9.12} f="impact-grave" v={0.5} />
      <Effet a={10.56} f="clic" v={0.4} />
      <Effet a={11.64} f="clic" v={0.4} />
      <Effet a={12.4} f="clic" v={0.4} />
      <Effet a={13.3} f="clic" v={0.4} />
      <Effet a={16.7} f="pop" v={0.45} />
      <Effet a={18.48} f="whoosh" v={0.4} />
      <Effet a={19.62} f="clic" v={0.55} />
      <Effet a={22.45} f="whoosh" v={0.55} />
      <Effet a={26.48} f="ding" v={0.4} />
      <Effet a={30.0} f="pop" v={0.45} />
    </AbsoluteFill>
  );
};
