import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { FPS, MARGE_COTE, PRIX_PUB_MONTANT, MARQUE } from "../../../config";
import { FinGenesis } from "../../../ui/FinGenesis";
import { MotParMot } from "../../../ui/MotParMot";
import { INTER } from "../../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../../ui/temps";
import { SonsGenesisDec1 } from "./Sons";

/*
 * Genesis Déc. #1 — « C'est combien ? » (fiche decembre/fiches/1.md)
 * Interface plate (pas d'iPhone), palette papier / vert sauge / noir doux.
 * Plans calés sur la voix (videos/genesis-1/timing.json, whisper) ; le retour
 * des basses de minimal-tech tombe sur la transformation photo → vidéo (12,30 s).
 */

/* ---------- Palette (un seul accent : le vert sauge) ---------- */
const C = {
  papier: "#F7F5F0",
  sauge: "#7C9A82",
  saugeClair: "#E3EBE4",
  noir: "#1C1C1C",
  bulle: "#E9E6DF",
  gris: "#8A867F",
  ligne: "#DDD8CF",
  blanc: "#FFFFFF",
};

/* ---------- Textes et chiffres du client fictif (Bijoux Selah) ---------- */
const T = {
  boutique: "Bijoux Selah",
  initiales: "BS",
  lieu: "Douala · il y a 2 h",
  legende: "Nouvelle collection",
  produit: "Collier wax noué",
  prix: "15 000 FCFA",
  livraison: "Livraison partout · 1 000 FCFA",
  reponse: "15 000 FCFA, livraison 1 000",
  numeroBoutique: "Commande : +237 6XX XX XX XX", // numéro fictif masqué
  questions: [
    "C'est combien ?",
    "Prix svp",
    "Combien ma sœur ?",
    "How much?",
    "Prix ???",
    "C'est à combien ?",
    "Combien le collier ?",
    "Prix en inbox svp",
    "Dernier prix ?",
    "C'est combien ?",
  ],
  noms: ["Aïcha", "Mireille", "Kevin", "Ngo B.", "Prisca", "Junior", "Carine", "Steve", "Larissa", "Manu"],
  partis: ["Aïcha", "Prisca", "Larissa"],
  commandes: ["Je prends 2.", "Je veux celui-là, livrez à Bonamoussadi.", "Le même pour ma sœur !"],
};

/* ---------- Plans (secondes de vidéo) ---------- */
export const D1 = {
  hook: 0,
  chute: 3.0, // relance : les bulles tombent
  post: 3.25,
  pointQ: 5.95, // le « ? » se pose
  chat: 6.32,
  partis: 9.42,
  video: 12.3, // retour des basses
  inbox: 17.95,
  prix: 19.95,
  fin: 24.45,
  moitie: 14.8, // le monogramme disparaît à la moitié
};
export const D1_DUREE = s(29.6);
const FIN_FIGE = s(25.3); // tout est figé après (dernière image ≥ 0,5 s)

const mots = (liste: [string, number][], debut: number, opts: Partial<{ serif: boolean; couleur: string }>[] = []) =>
  liste.map(([t, a], i) => ({ t, a: s(a - debut), ...(opts[i] ?? {}) }));

/* ---------- Petits éléments ---------- */
const Avatar: React.FC<{ nom: string; taille?: number; fond?: string; texte?: string }> = ({ nom, taille = 64, fond = C.ligne, texte = C.noir }) => (
  <div
    style={{
      width: taille,
      height: taille,
      borderRadius: "50%",
      background: fond,
      color: texte,
      fontFamily: INTER,
      fontWeight: 700,
      fontSize: taille * 0.4,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {nom.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(" ").map((x) => x[0]).join("").slice(0, 2)}
  </div>
);

const Bulle: React.FC<{ nom?: string; texte: string; envoyee?: boolean; taille?: number; style?: React.CSSProperties }> = ({ nom, texte, envoyee, taille = 44, style }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 16, flexDirection: envoyee ? "row-reverse" : "row", ...style }}>
    {nom && !envoyee ? <Avatar nom={nom} taille={taille * 1.3} /> : null}
    <div
      style={{
        background: envoyee ? C.sauge : C.bulle,
        color: envoyee ? C.blanc : C.noir,
        fontFamily: INTER,
        fontWeight: 600,
        fontSize: taille,
        padding: `${taille * 0.42}px ${taille * 0.6}px`,
        borderRadius: taille * 0.75,
        borderBottomLeftRadius: envoyee ? taille * 0.75 : 8,
        borderBottomRightRadius: envoyee ? 8 : taille * 0.75,
        whiteSpace: "nowrap",
        boxShadow: "0 6px 18px rgba(28,28,28,0.06)",
      }}
    >
      {nom && !envoyee ? (
        <div style={{ fontSize: taille * 0.55, fontWeight: 700, color: C.gris, marginBottom: 4 }}>{nom}</div>
      ) : null}
      {texte}
    </div>
  </div>
);

/** Monogramme Genesis en petit, en haut à droite, de 0 s à la moitié. */
const Monogramme: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [s(D1.moitie) - 8, s(D1.moitie)], [0.65, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  return (
    <Img
      src={staticFile("promo/monogramme.png")}
      style={{ position: "absolute", top: 150, right: 50, width: 86, height: 86, objectFit: "contain", opacity: o }}
    />
  );
};

/** Titre haut d'écran (texte mot par mot, flou → net). */
const Titre: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 270 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>{children}</div>
);

/* ================= 1. HOOK : l'inbox qui déborde (0 → 3,6 s) ================= */
const NB = 36;
const BULLES = Array.from({ length: NB }, (_, i) => ({
  t0: -0.7 + 3.5 * Math.pow(i / NB, 0.72), // de plus en plus serrées
  x: MARGE_COTE + random(`x${i}`) * 400,
  q: T.questions[i % T.questions.length],
  n: T.noms[(i * 7) % T.noms.length],
  rot: (random(`r${i}`) - 0.5) * 50,
  vit: 820 + random(`v${i}`) * 260,
}));

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const chute = Math.max(0, t - D1.chute);
  // compteur 12 → 47 (accélère puis se pose)
  const pc = interpolate(t, [0, 0.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const n = Math.round(12 + 35 * pc);
  const rebond = n < 47 ? 1 + 0.06 * Math.abs(Math.sin(t * 40)) : 1 + 0.12 * Math.max(0, 1 - (t - 0.85) * 5);
  const panneau = prog(f, 2, 8);
  const sortie = prog(f, s(D1.chute), 8, EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ background: C.papier, overflow: "hidden" }}>
      {BULLES.map((b, i) => {
        const dt = t - b.t0;
        if (dt < 0) return null;
        const entree = Math.min(1, dt / 0.16);
        const y = 1960 - b.vit * dt + 2800 * chute * chute;
        if (y < -260 || y > 2000) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: y,
              transform: `scale(${0.6 + 0.4 * entree}) rotate(${b.rot * chute * 1.6}deg)`,
              transformOrigin: "left bottom",
              opacity: entree,
            }}
          >
            <Bulle nom={b.n} texte={b.q} taille={42} />
          </div>
        );
      })}
      {/* barre d'en-tête de la boîte de réception */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 270,
          background: C.papier,
          borderBottom: `2px solid ${C.ligne}`,
          display: "flex",
          alignItems: "flex-end",
          padding: `0 ${MARGE_COTE}px 34px`,
          gap: 24,
          transform: `translateY(${-300 * sortie}px)`,
        }}
      >
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 64, color: C.noir, letterSpacing: -2 }}>Messages</div>
        <div
          style={{
            background: C.sauge,
            color: C.blanc,
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 52,
            padding: "6px 26px",
            borderRadius: 999,
            transform: `scale(${rebond})`,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {n}
        </div>
      </div>
      {/* texte du hook, sur un panneau papier pour rester lisible */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: MARGE_COTE,
          right: MARGE_COTE,
          padding: "60px 30px 70px",
          borderRadius: 56,
          background: "rgba(247,245,240,0.93)",
          boxShadow: "0 30px 80px rgba(28,28,28,0.12)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
          opacity: panneau * (1 - sortie),
          transform: `scale(${0.96 + 0.04 * panneau}) translateY(${sortie * 900}px)`,
        }}
      >
        <MotParMot
          taille={168}
          largeur={940}
          couleur={C.noir}
          mots={mots([["47", 0.15], ["messages.", 0.4]], 0, [{ couleur: C.sauge }])}
        />
        <MotParMot taille={84} largeur={940} poids={600} couleur={C.gris} mots={mots([["Tous", 0.95], ["disent :", 1.05]], 0)} />
        <MotParMot
          taille={132}
          largeur={940}
          couleur={C.noir}
          mots={mots([["« C'est", 1.2], ["combien ? »", 1.32]], 0)}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ================= 2. La publication sans prix (3,0 → 6,32 s) ================= */
const IcEtincelle: React.FC<{ taille: number; couleur: string }> = ({ taille, couleur }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" fill={couleur} />
    <path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" fill={couleur} />
  </svg>
);

const Publication: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.chute);
  const a = prog(f, r(D1.post), 12);
  const q = prog(f, r(D1.pointQ) - 7, 7, (x) => x * x); // le « ? » tombe
  const rebondQ = f > r(D1.pointQ) ? Math.exp(-(f - r(D1.pointQ)) / 5) * Math.sin((f - r(D1.pointQ)) * 0.9) : 0;
  const secousse = f > r(D1.pointQ) ? Math.exp(-(f - r(D1.pointQ)) / 4) * Math.sin((f - r(D1.pointQ)) * 2.4) * 10 : 0;
  const pulse = f > r(D1.pointQ) ? 0.5 + 0.5 * Math.sin((f - r(D1.pointQ)) * 0.25) : 0;
  // pendant la chute des bulles (3,0 → 3,6 s) le fond reste transparent
  return (
    <AbsoluteFill style={{ background: f < s(0.6) ? "transparent" : C.papier }}>
      <Titre top={230}>
        <MotParMot
          taille={96}
          largeur={900}
          couleur={C.noir}
          mots={mots(
            [["Une", 4.26], ["belle", 4.4], ["photo.", 4.56], ["Sans", 4.88], ["le", 5.5], ["prix.", 5.62]],
            D1.chute,
            [{}, {}, {}, { couleur: C.sauge }, { couleur: C.sauge }, { couleur: C.sauge }],
          )}
        />
      </Titre>
      <div
        style={{
          position: "absolute",
          top: 500,
          left: 140,
          width: 800,
          background: C.blanc,
          borderRadius: 40,
          overflow: "hidden",
          boxShadow: "0 40px 90px rgba(28,28,28,0.14)",
          opacity: a,
          transform: `translateY(${(1 - a) * 160 + 0}px) translateX(${secousse}px) scale(${0.9 + 0.1 * a})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "26px 30px" }}>
          <Avatar nom={T.initiales} taille={74} fond={C.saugeClair} texte={C.sauge} />
          <div style={{ fontFamily: INTER }}>
            <div style={{ fontWeight: 800, fontSize: 38, color: C.noir }}>{T.boutique}</div>
            <div style={{ fontWeight: 500, fontSize: 28, color: C.gris }}>{T.lieu}</div>
          </div>
        </div>
        <Img src={staticFile("genesis-1/collier.jpg")} style={{ width: 800, height: 820, objectFit: "cover", display: "block" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "24px 30px 6px", fontFamily: INTER, fontWeight: 600, fontSize: 38, color: C.noir }}>
          {T.legende} <IcEtincelle taille={36} couleur={C.sauge} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 30px 30px", fontFamily: INTER, fontWeight: 700, fontSize: 38, color: C.gris }}>
          Prix :
          <div
            style={{
              position: "relative",
              width: 300,
              height: 72,
              borderRadius: 18,
              border: `4px dashed ${f > r(D1.pointQ) ? C.sauge : C.ligne}`,
              background: `rgba(124,154,130,${0.12 * pulse})`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 113,
                top: -12,
                width: 92,
                height: 92,
                borderRadius: "50%",
                background: C.sauge,
                color: C.blanc,
                fontFamily: INTER,
                fontWeight: 900,
                fontSize: 64,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: q,
                transform: `translateY(${(1 - q) * -520 - rebondQ * 26}px) scale(${1 + rebondQ * 0.15})`,
              }}
            >
              ?
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================= 3. Copier, coller ×5 (6,32 → 9,42 s) ================= */
const FRAPPES = [6.9, 7.45, 7.85, 8.25, 8.62];
const H_LIGNE = 236;

const Pouce: React.FC<{ appui: number }> = ({ appui }) => (
  <svg width={300} height={360} viewBox="0 0 150 180" style={{ transform: `translateY(${appui * 26}px) rotate(${-8 + appui * 3}deg)` }}>
    {/* pouce au trait, illustration simple */}
    <path
      d="M48 178 L48 92 C48 60 56 28 78 16 C98 6 118 18 120 44 L122 96 C122 120 116 150 106 178"
      fill={C.papier}
      stroke={C.noir}
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M70 52 C70 36 80 26 94 26 C106 26 112 36 112 50 L112 64 C100 70 82 70 70 64 Z" fill="none" stroke={C.noir} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M58 120 C70 126 92 126 108 120" fill="none" stroke={C.noir} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const Repetition: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.chat);
  const tSec = f / FPS + D1.chat;
  const nb = FRAPPES.filter((x) => tSec >= x - 0.12).length;
  // défilement : chaque nouvelle ligne pousse les autres vers le haut
  const decal = FRAPPES.reduce((acc, x, i) => acc + (i >= 3 ? prog(f, r(x) - 4, 8) * H_LIGNE : 0), 0);
  const appui = FRAPPES.reduce((m, x) => Math.max(m, interpolate(f, [r(x) - 4, r(x), r(x) + 5], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })), 0);
  return (
    <AbsoluteFill style={{ background: C.papier }}>
      <Titre top={220}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <MotParMot taille={92} largeur={900} couleur={C.noir} mots={mots([["Alors", 6.46], ["vous", 6.7], ["répondez.", 6.88]], D1.chat)} />
          <MotParMot
            taille={92}
            largeur={900}
            couleur={C.noir}
            mots={mots([["Encore.", 7.62], ["Et", 8.0], ["encore.", 8.48]], D1.chat, [{}, { couleur: C.sauge }, { couleur: C.sauge }])}
          />
        </div>
      </Titre>
      {/* liste des conversations, même réponse collée partout */}
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, height: 1000, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${-decal}px)` }}>
          {FRAPPES.map((x, i) => {
            const a = prog(f, r(x) - 8, 8);
            const b = prog(f, r(x), 7);
            if (a <= 0) return null;
            return (
              <div
                key={i}
                style={{
                  height: H_LIGNE,
                  padding: `0 ${MARGE_COTE}px`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  borderBottom: `2px solid ${C.ligne}`,
                  opacity: a,
                }}
              >
                <Bulle nom={T.noms[(i * 3 + 1) % T.noms.length]} texte={T.questions[i % 5]} taille={36} />
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 18, opacity: b, transform: `translateX(${(1 - b) * 60}px)` }}>
                  {i > 0 ? (
                    <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 26, color: C.gris, border: `2px solid ${C.ligne}`, padding: "6px 16px", borderRadius: 12 }}>
                      collé ×{i + 1}
                    </div>
                  ) : null}
                  <Bulle envoyee texte={T.reponse} taille={38} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 700, top: 1470, opacity: nb > 0 || f > 4 ? 1 : 0 }}>
        <Pouce appui={appui} />
      </div>
    </AbsoluteFill>
  );
};

/* ================= 4. Les clientes partent (9,42 → 12,3 s) ================= */
const ETEINT = [10.6, 10.95, 11.3];

const Partis: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.partis);
  return (
    <AbsoluteFill style={{ background: C.papier }}>
      <Titre top={300}>
        <MotParMot
          taille={92}
          largeur={940}
          couleur={C.noir}
          mots={mots([["Et", 9.55], ["pendant", 9.7], ["ce", 9.9], ["temps…", 10.0]], D1.partis)}
        />
      </Titre>
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 46 }}>
        {T.partis.map((nom, i) => {
          const a = prog(f, r(9.62 + i * 0.1), 10);
          const g = prog(f, r(ETEINT[i]), 4);
          const d = prog(f, r(ETEINT[i]) + 9, 10, EASE_IN_OUT);
          return (
            <div
              key={nom}
              style={{
                width: 720,
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "26px 34px",
                borderRadius: 999,
                background: C.blanc,
                boxShadow: "0 18px 40px rgba(28,28,28,0.08)",
                opacity: a * (1 - d),
                transform: `translateY(${(1 - a) * 40}px) translateX(${d * -180}px)`,
                filter: `grayscale(${g})`,
              }}
            >
              <Avatar nom={nom} taille={86} fond={g > 0.5 ? C.ligne : C.saugeClair} texte={g > 0.5 ? C.gris : C.sauge} />
              <div style={{ fontFamily: INTER, flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 44, color: g > 0.5 ? C.gris : C.noir }}>{nom}</div>
                <div style={{ fontWeight: 600, fontSize: 32, color: g > 0.5 ? C.gris : C.sauge }}>{g > 0.5 ? "Hors ligne" : "Cliente en ligne"}</div>
              </div>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: g > 0.5 ? C.ligne : C.sauge, boxShadow: g > 0.5 ? "none" : `0 0 0 8px ${C.saugeClair}` }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <MotParMot
          taille={104}
          largeur={940}
          couleur={C.noir}
          mots={mots([["Trois", 10.56], ["clients", 10.72], ["sont", 10.96], ["partis.", 11.14]], D1.partis, [{ couleur: C.sauge }])}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ================= 5. La même photo devient une vidéo (12,3 → 17,95 s) ================= */
const L_STORY = 760;
const H_STORY = 1351;

const Story: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.video);
  const t = f / FPS;
  const entree = prog(f, 0, 14);
  const flash = interpolate(f, [0, 8], [0.9, 0], { extrapolateRight: "clamp" });
  const barre = interpolate(f, [0, s(D1.inbox - D1.video)], [0, 1], { extrapolateRight: "clamp" });
  const rotY = Math.sin(t * 1.1) * 22 * entree + (1 - entree) * -70;
  const rotX = Math.sin(t * 0.7) * 4;
  const zoom = 1 + t * 0.012;
  const ligne = (x: number) => prog(f, r(x), 10);
  const pPrix = ligne(15.0);
  return (
    <AbsoluteFill style={{ background: C.papier }}>
      <Titre top={190}>
        <MotParMot
          taille={62}
          largeur={820}
          poids={700}
          couleur={C.noir}
          mots={mots([["Une", 12.3], ["vidéo", 12.42], ["de", 12.74], ["15", 12.88], ["secondes.", 13.14]], D1.video, [{}, {}, {}, { couleur: C.sauge }, { couleur: C.sauge }])}
        />
      </Titre>
      <div
        style={{
          position: "absolute",
          top: 320,
          left: (1080 - L_STORY) / 2,
          width: L_STORY,
          height: H_STORY,
          borderRadius: 44,
          overflow: "hidden",
          background: C.noir,
          boxShadow: "0 50px 110px rgba(28,28,28,0.25)",
          transform: `scale(${0.82 + 0.18 * entree})`,
          perspective: 1400,
        }}
      >
        {/* fond : la photo, floue et agrandie */}
        <Img
          src={staticFile("genesis-1/collier.jpg")}
          style={{ position: "absolute", inset: -80, width: L_STORY + 160, height: H_STORY + 160, objectFit: "cover", filter: "blur(36px) brightness(0.92)" }}
        />
        {/* le collier qui tourne lentement (rotation 3D) */}
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 90,
            width: 580,
            height: 775,
            borderRadius: 30,
            overflow: "hidden",
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${zoom})`,
            boxShadow: `${-rotY * 1.2}px 40px 70px rgba(28,28,28,0.35)`,
          }}
        >
          <Img src={staticFile("genesis-1/collier.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(${100 + rotY * 2}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 70%)`,
            }}
          />
        </div>
        {/* barre de progression 15 s, façon story */}
        <div style={{ position: "absolute", top: 34, left: 34, right: 34, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.45)" }}>
          <div style={{ width: `${barre * 100}%`, height: "100%", borderRadius: 4, background: C.blanc }} />
        </div>
        <div style={{ position: "absolute", top: 62, left: 34, display: "flex", alignItems: "center", gap: 14 }}>
          <Avatar nom={T.initiales} taille={52} fond={C.blanc} texte={C.sauge} />
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: C.blanc, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{T.boutique}</div>
        </div>
        {/* infos : bijou, prix, livraison, numéro */}
        <div style={{ position: "absolute", left: 34, right: 34, bottom: 40, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18, fontFamily: INTER }}>
          <div
            style={{
              opacity: ligne(14.16),
              transform: `translateY(${(1 - ligne(14.16)) * 30}px)`,
              fontWeight: 800,
              fontSize: 50,
              color: C.blanc,
              textShadow: "0 3px 16px rgba(0,0,0,0.35)",
            }}
          >
            {T.produit}
          </div>
          <div
            style={{
              opacity: pPrix,
              transform: `scale(${0.6 + 0.4 * pPrix}) translateY(${(1 - pPrix) * 30}px)`,
              transformOrigin: "left center",
              background: C.sauge,
              color: C.blanc,
              fontWeight: 900,
              fontSize: 104,
              letterSpacing: -3,
              padding: "6px 30px",
              borderRadius: 26,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {T.prix}
          </div>
          <div
            style={{
              opacity: ligne(15.94),
              transform: `translateY(${(1 - ligne(15.94)) * 30}px)`,
              background: "rgba(247,245,240,0.94)",
              color: C.noir,
              fontWeight: 700,
              fontSize: 36,
              padding: "14px 24px",
              borderRadius: 18,
            }}
          >
            {T.livraison}
          </div>
          <div
            style={{
              opacity: ligne(16.94),
              transform: `translateY(${(1 - ligne(16.94)) * 30}px)`,
              background: C.noir,
              color: C.papier,
              fontWeight: 700,
              fontSize: 36,
              padding: "14px 24px",
              borderRadius: 18,
            }}
          >
            {T.numeroBoutique}
          </div>
        </div>
      </div>
      <AbsoluteFill style={{ background: C.blanc, opacity: flash, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

/* ================= 6. Plus besoin de répéter (17,95 → 19,95 s) ================= */
const ARRIVEES = [18.25, 18.6, 18.9];

const Commandes: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.inbox);
  return (
    <AbsoluteFill style={{ background: C.papier }}>
      <Titre top={290}>
        <MotParMot
          taille={112}
          largeur={940}
          couleur={C.noir}
          mots={mots([["Plus", 18.1], ["besoin", 18.4], ["de", 18.72], ["répéter.", 18.84]], D1.inbox, [{}, {}, {}, { couleur: C.sauge }])}
        />
      </Titre>
      <div style={{ position: "absolute", top: 760, left: MARGE_COTE, right: MARGE_COTE, display: "flex", flexDirection: "column", gap: 48 }}>
        {T.commandes.map((c, i) => {
          const a = prog(f, r(ARRIVEES[i]), 9);
          return (
            <div key={c} style={{ opacity: a, transform: `translateY(${(1 - a) * 50}px) scale(${0.9 + 0.1 * a})`, transformOrigin: "left center", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
              <Bulle nom={T.noms[(i * 4 + 2) % T.noms.length]} texte={c} taille={42} />
              <div
                style={{
                  fontFamily: INTER,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.sauge,
                  background: C.saugeClair,
                  padding: "8px 18px",
                  borderRadius: 999,
                  marginLeft: 76,
                  opacity: prog(f, r(ARRIVEES[i]) + 5, 8),
                }}
              >
                Commande
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================= 7. Le prix (19,95 → 24,45 s) ================= */
const formater = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, " ");

const Prix: React.FC = () => {
  const f = useCurrentFrame();
  const r = (x: number) => s(x - D1.prix);
  const carte = prog(f, 0, 14);
  const compte = interpolate(f, [r(21.6), r(23.3)], [0, PRIX_PUB_MONTANT], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const pose = f >= r(23.3) ? 1 + 0.08 * Math.exp(-(f - r(23.3)) / 4) : 1;
  const montant = Math.round(compte / 50) * 50;
  return (
    <AbsoluteFill style={{ background: C.sauge, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: 900,
          padding: "90px 40px 100px",
          borderRadius: 60,
          background: C.papier,
          boxShadow: "0 50px 120px rgba(28,28,28,0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          opacity: carte,
          transform: `translateY(${(1 - carte) * 120}px) scale(${0.92 + 0.08 * carte})`,
        }}
      >
        <MotParMot taille={50} largeur={820} poids={700} couleur={C.gris} mots={mots([[MARQUE, 20.04]], D1.prix)} />
        <MotParMot taille={96} largeur={820} couleur={C.noir} mots={mots([["Votre", 21.36], ["vidéo", 21.5], ["pub", 21.64]], D1.prix)} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, opacity: prog(f, r(21.6), 8), transform: `scale(${pose})` }}>
          <span style={{ fontFamily: INTER, fontWeight: 700, fontSize: 70, color: C.noir }}>dès</span>
          <span style={{ fontFamily: INTER, fontWeight: 900, fontSize: 176, color: C.sauge, letterSpacing: -6, fontVariantNumeric: "tabular-nums" }}>
            {formater(montant)}
          </span>
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 64, color: C.noir, opacity: prog(f, r(22.9), 8), marginTop: -20 }}>FCFA</div>
      </div>
    </AbsoluteFill>
  );
};

/* ================= 8. Fin : logo + WhatsApp ================= */
const Fin: React.FC = () => {
  const f = Math.min(useCurrentFrame(), FIN_FIGE - s(D1.fin));
  const a = prog(f, 4, 12);
  return (
    <AbsoluteFill>
      <FinGenesis fond={C.papier} texte={C.noir} accent={C.sauge} fixeA={FIN_FIGE - s(D1.fin)} />
      <div
        style={{
          position: "absolute",
          top: 1580,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 54,
          color: C.sauge,
          opacity: a,
          transform: `translateY(${(1 - a) * 20}px)`,
        }}
      >
        Écrivez-nous sur WhatsApp
      </div>
    </AbsoluteFill>
  );
};

/* ================= Montage ================= */
const Plan: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => (
  <Sequence from={s(de)} durationInFrames={s(a) - s(de)}>
    {children}
  </Sequence>
);

export const GenesisDec1: React.FC = () => (
  <AbsoluteFill style={{ background: C.papier }}>
    <Plan de={D1.hook} a={D1.chute + 0.6}>
      <Hook />
    </Plan>
    <Plan de={D1.chute} a={D1.chat}>
      <Publication />
    </Plan>
    <Plan de={D1.chat} a={D1.partis}>
      <Repetition />
    </Plan>
    <Plan de={D1.partis} a={D1.video}>
      <Partis />
    </Plan>
    <Plan de={D1.video} a={D1.inbox}>
      <Story />
    </Plan>
    <Plan de={D1.inbox} a={D1.prix}>
      <Commandes />
    </Plan>
    <Plan de={D1.prix} a={D1.fin}>
      <Prix />
    </Plan>
    <Plan de={D1.fin} a={D1_DUREE / FPS}>
      <Fin />
    </Plan>
    <Monogramme />
    <SonsGenesisDec1 dureeTotale={D1_DUREE} />
  </AbsoluteFill>
);
