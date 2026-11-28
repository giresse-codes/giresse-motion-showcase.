import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DELAI_PUB, PRIX_PUB } from "../../config";
import { FinGenesis } from "../../ui/FinGenesis";
import { Logo } from "../../ui/Logo";
import { matrice3dVersQuad } from "../../ui/perspective";
import { INTER, OSWALD } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import { Clavier3D } from "../../styles/G11/Clavier3D";
import { Produit3D } from "../../styles/G11/Produit3D";
import { TexteBas } from "../../styles/G11/TexteBas";
import { TunnelCode } from "../../styles/G11/TunnelCode";
import { G11 } from "../../styles/G11/theme";
import { SonsGenesis3 } from "./Sons";

/*
 * Coupes calées sur la voix ET sur le beat de trap-sombre (152 BPM),
 * grille ancrée sur le drop (16,40 s = révélation du logo).
 * Voix mesurée avec whisper + énergie : videos/genesis-3/timing.json
 */
export const T3 = {
  p1: 0,
  p2: 3.37,
  tunnel: 3.85,
  p3: 5.74,
  p4: 7.32,
  p5: 10.87,
  p6: 13.24,
  p7: 16.4,
  offre: 17.58,
  fin: 20.74,
};
export const G3_DUREE = s(23.2);

const r0 = (debut: number) => (x: number) => s(x - debut);

/* ---------- 1. Pas de caméra. Pas de studio. Juste du code. ---------- */
const Plan1: React.FC = () => {
  const r = r0(T3.p1);
  return (
    <AbsoluteFill style={{ background: G11.fond }}>
      <Clavier3D />
      <Vignette />
      <TexteBas
        lignes={[
          { t: "Pas de caméra.", a: r(0.0) },
          { t: "Pas de studio.", a: r(1.0) },
          { t: "Juste du code.", a: r(2.14), accent: true },
        ]}
      />
    </AbsoluteFill>
  );
};

const Vignette: React.FC<{ force?: number }> = ({ force = 1 }) => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)",
      opacity: force,
      pointerEvents: "none",
    }}
  />
);

/* ---------- 2. Je dirige. La machine écrit. ---------- */
const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T3.p2);
  const coupe = r(T3.tunnel);
  const textes = (
    <TexteBas
      lignes={[
        { t: "Je dirige.", a: r(3.68) },
        { t: "La machine écrit.", a: r(4.52), accent: true },
      ]}
    />
  );
  if (f < coupe) {
    const allume = prog(f, 0, 5);
    const plonge = prog(f, 3, coupe - 3, EASE_IN_OUT);
    return (
      <AbsoluteFill style={{ background: G11.fond }}>
        <Clavier3D allume={allume} plonge={plonge} />
        <AbsoluteFill style={{ background: G11.accent, opacity: interpolate(plonge, [0.7, 1], [0, 0.85], { extrapolateLeft: "clamp" }), mixBlendMode: "screen" }} />
        <Vignette />
        {textes}
      </AbsoluteFill>
    );
  }
  const flash = prog(f, r(5.3), r(5.74) - r(5.3), (t) => t * t);
  return (
    <AbsoluteFill>
      <TunnelCode flash={flash} />
      <AbsoluteFill style={{ background: G11.accent, opacity: interpolate(f - coupe, [0, 6], [0.8, 0], { extrapolateRight: "clamp" }), mixBlendMode: "screen" }} />
      <Vignette force={0.8} />
      {textes}
    </AbsoluteFill>
  );
};

/* ---------- 3 à 5. Le code devient la forme → matière, lumière, mouvement → anneaux ---------- */
type Cam = { pos: [number, number, number]; cible: [number, number, number] };
const lerpCam = (a: Cam, b: Cam, t: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * t) as [number, number, number],
  cible: a.cible.map((v, i) => v + (b.cible[i] - v) * t) as [number, number, number],
});
const CAM_FIL: Cam = { pos: [3.2, 2.3, 5.6], cible: [0, 1.15, 0] };
const CAM_ETIQ: Cam = { pos: [0.35, 0.95, 1.85], cible: [0, 0.85, 0] };
const CAM_LUM: Cam = { pos: [-1.4, 1.5, 4.0], cible: [0, 1.15, 0] };
const CAM_MVT: Cam = { pos: [0, 1.25, 4.6], cible: [0, 1.15, 0] };
const CAM_ANN: Cam = { pos: [0, 2.1, 7.4], cible: [0, 1.2, 0] };

const Cotes: React.FC<{ p: number }> = ({ p }) => {
  const ligne = (styleExtra: React.CSSProperties) => ({
    position: "absolute" as const,
    background: G11.accent,
    boxShadow: `0 0 10px ${G11.accent}`,
    ...styleExtra,
  });
  const lbl: React.CSSProperties = {
    position: "absolute",
    fontFamily: INTER,
    fontWeight: 600,
    fontSize: 30,
    color: G11.accent,
    letterSpacing: 2,
  };
  return (
    <AbsoluteFill style={{ opacity: p }}>
      {/* hauteur */}
      <div style={ligne({ left: 800, top: 520, width: 3, height: 760 * p })} />
      <div style={ligne({ left: 785, top: 520, width: 33, height: 3 })} />
      <div style={ligne({ left: 785, top: 520 + 760 * p, width: 33, height: 3 })} />
      <div style={{ ...lbl, left: 830, top: 880 }}>24 cm</div>
      {/* diamètre */}
      <div style={ligne({ left: 420, top: 1360, width: 240 * p, height: 3 })} />
      <div style={ligne({ left: 420, top: 1345, width: 3, height: 33 })} />
      <div style={ligne({ left: 420 + 240 * p, top: 1345, width: 3, height: 33 })} />
      <div style={{ ...lbl, left: 480, top: 1385 }}>Ø 7 cm</div>
      <div style={{ ...lbl, left: 90, top: 190, fontSize: 26, color: "rgba(198,255,61,0.75)" }}>
        wouri_fresh.obj · 12 480 sommets
      </div>
    </AbsoluteFill>
  );
};

const PlansProduit: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T3.p3);
  const t = (x: number) => r(x); // images depuis le début du plan 3
  const fil = prog(f, t(5.8), t(6.95) - t(5.8), EASE_IN_OUT);
  const matiere = prog(f, t(7.32), t(7.95) - t(7.32), EASE_IN_OUT);
  // caméra
  let cam = CAM_FIL;
  cam = lerpCam(cam, CAM_ETIQ, prog(f, t(7.6), 16, EASE_IN_OUT));
  cam = lerpCam(cam, CAM_LUM, prog(f, t(8.82), 14, EASE_IN_OUT));
  cam = lerpCam(cam, CAM_MVT, prog(f, t(9.9), 12, EASE_IN_OUT));
  cam = lerpCam(cam, CAM_ANN, prog(f, t(10.87), 30, EASE_OUT));
  // rotation : lente, puis un tour complet sur « le mouvement »
  const tour = prog(f, t(9.98), 26, EASE_IN_OUT) * Math.PI * 2;
  const rotation = 0.35 * Math.sin(f / 45) + tour;
  const balayage = interpolate(f, [t(8.94), t(9.75)], [-1, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const anneaux = prog(f, t(10.95), 22);
  const grille = 1 - prog(f, t(7.6), 12) * 0.6;
  const flashEntree = interpolate(f, [0, 8], [1, 0], { extrapolateRight: "clamp" });
  const scan = matiere > 0 && matiere < 1;
  const lumiere = f >= t(8.94) && f < t(9.98);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #0d1208 0%, #050607 60%)" }}>
      <Produit3D
        f={f}
        fil={fil}
        matiere={matiere}
        rotation={rotation}
        pos={cam.pos}
        cible={cam.cible}
        balayage={lumiere ? balayage : -2}
        anneaux={anneaux}
        grille={grille}
      />
      {f < t(7.32) && <Cotes p={prog(f, t(6.4), 14)} />}
      {/* ligne de scan pendant le remplissage */}
      {scan && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: interpolate(matiere, [0, 1], [1420, 430]),
            height: 4,
            background: G11.accent,
            boxShadow: `0 0 40px 10px ${G11.accent}`,
            opacity: 0.8,
          }}
        />
      )}
      {/* balayage de lumière (reflet) */}
      {lumiere && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(105deg, rgba(255,255,255,0) ${balayage * 50 - 10}%, rgba(255,255,255,0.22) ${balayage * 50}%, rgba(255,255,255,0) ${balayage * 50 + 10}%)`,
            mixBlendMode: "screen",
          }}
        />
      )}
      {/* flou de mouvement pendant le tour */}
      <Vignette />
      <AbsoluteFill style={{ background: "#fff", opacity: flashEntree }} />
      <TexteBas
        taille={112}
        lignes={[
          { t: "Le code devient la forme.", a: t(6.18) },
          { t: "La matière.", a: t(7.74) },
          { t: "La lumière.", a: t(8.94) },
          { t: "Le mouvement.", a: t(9.98) },
          { t: "Et à la fin…", a: t(11.15) },
          { t: "Votre pub.", a: t(12.26), accent: true },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 6. Livrée en 24 h. Sans tournage. ---------- */
const ECRAN: [number, number][] = [
  [179, 790],
  [320, 730],
  [407, 888],
  [288, 972],
];
const ContenuEcran: React.FC = () => (
  <div style={{ width: 400, height: 260, background: "radial-gradient(ellipse at 50% 60%, #1a2410 0%, #050607 70%)", position: "relative", overflow: "hidden" }}>
    <Img src={staticFile("genesis-3/rendu-pub.png")} style={{ position: "absolute", left: 90, top: -60, width: 230, height: 409, objectFit: "cover" }} />
    <div style={{ position: "absolute", left: 18, bottom: 22, fontFamily: OSWALD, fontWeight: 700, fontSize: 34, color: G11.texte, lineHeight: 1 }}>
      WOURI
      <br />
      <span style={{ color: G11.accent }}>FRESH</span>
    </div>
    <div style={{ position: "absolute", right: 14, top: 12, fontFamily: INTER, fontSize: 13, fontWeight: 700, color: "#050607", background: G11.accent, padding: "3px 8px", borderRadius: 4 }}>
      ▶ 00:15
    </div>
  </div>
);
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T3.p6);
  const zoom = interpolate(f, [0, r(16.4)], [1.05, 1.55], { easing: EASE_IN_OUT });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "27% 45%" }}>
        <Img
          src={staticFile("genesis-3/laptop-nuit.jpg")}
          style={{ width: 1080, height: 1920, objectFit: "cover", filter: "brightness(0.72) saturate(0.7) contrast(1.05)" }}
        />
        <AbsoluteFill style={{ background: "rgba(5,10,4,0.35)" }} />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "0 0",
            transform: matrice3dVersQuad(400, 260, ECRAN),
            boxShadow: `0 0 140px rgba(198,255,61,0.45)`,
            opacity: prog(f, 0, 6),
          }}
        >
          <ContenuEcran />
        </div>
        {/* lueur verte de l'écran sur le bureau */}
        <div style={{ position: "absolute", left: 120, top: 760, width: 420, height: 380, borderRadius: "50%", background: G11.accent, filter: "blur(120px)", opacity: 0.18 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)" }} />
      <TexteBas
        lignes={[
          { t: `Livrée en ${DELAI_PUB}`, a: r(13.42), accent: true },
          { t: "Sans tournage.", a: r(14.7) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 7a. Genesis Studio (drop) ---------- */
const PlanLogo: React.FC = () => {
  const f = useCurrentFrame();
  const a = prog(f, 0, 14);
  const flash = interpolate(f, [0, 5], [1, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#F4F3F1", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: `4px solid ${G11.accent}`,
          transform: `scale(${0.3 + a * 0.9})`,
          opacity: 1 - a * 0.7,
          boxShadow: `0 0 60px ${G11.accent}`,
        }}
      />
      <div style={{ opacity: a, transform: `scale(${0.85 + 0.15 * a})`, filter: `blur(${(1 - a) * 14}px)` }}>
        <Logo largeur={620} />
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ---------- 7b. Je crée votre pub animée, dès 7 500 F ---------- */
const PlanOffre: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T3.offre);
  const titre = prog(f, r(17.72), 10);
  const prix = prog(f, r(18.96), 10);
  const sous = prog(f, r(20.0), 10);
  const bouteille = prog(f, 0, 16);
  const ligne = (p: number): React.CSSProperties => ({
    opacity: p,
    filter: `blur(${(1 - p) * 12}px)`,
    transform: `translateY(${(1 - p) * 40}px)`,
  });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #121a0b 0%, #050607 65%)" }}>
      <Img
        src={staticFile("genesis-3/rendu-pub.png")}
        style={{
          position: "absolute",
          left: 540 - 480,
          top: -60,
          width: 960,
          height: 1707,
          objectFit: "cover",
          opacity: bouteille,
          transform: `scale(${0.92 + 0.08 * bouteille}) translateY(${Math.sin(f / 20) * 8}px)`,
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,7,0) 35%, rgba(5,6,7,0.95) 62%)" }} />
      <div style={{ position: "absolute", left: 80, right: 60, bottom: 230 }}>
        <div style={{ ...ligne(titre), fontFamily: OSWALD, fontWeight: 700, fontSize: 112, lineHeight: 1, color: G11.texte, textTransform: "uppercase" }}>
          Je crée votre pub
        </div>
        <div style={{ ...ligne(prix), marginTop: 18, fontFamily: OSWALD, fontWeight: 700, fontSize: 132, lineHeight: 1, color: G11.accent, whiteSpace: "nowrap", textTransform: "uppercase", textShadow: `0 0 50px rgba(198,255,61,0.45)` }}>
          {PRIX_PUB}
        </div>
        <div style={{ ...ligne(prix), marginTop: 22, height: 8, width: `${prix * 70}%`, background: G11.accent, boxShadow: `0 0 24px ${G11.accent}` }} />
        <div style={{ ...ligne(sous), marginTop: 30, fontFamily: INTER, fontWeight: 600, fontSize: 42, color: G11.texte }}>
          Envoyez votre idée · livrée en {DELAI_PUB}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PLANS: [number, number, React.FC][] = [
  [T3.p1, T3.p2, Plan1],
  [T3.p2, T3.p3, Plan2],
  [T3.p3, T3.p6, PlansProduit],
  [T3.p6, T3.p7, Plan6],
  [T3.p7, T3.offre, PlanLogo],
  [T3.offre, T3.fin, PlanOffre],
];

export const Genesis3: React.FC = () => (
  <AbsoluteFill style={{ background: G11.fond }}>
    {PLANS.map(([a, b, P], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
        <P />
      </Sequence>
    ))}
    <Sequence from={s(T3.fin)}>
      <FinGenesis fond="#F4F3F1" fixeA={20} />
    </Sequence>
    <SonsGenesis3 dureeTotale={G3_DUREE} />
  </AbsoluteFill>
);

/** Image fixe du produit (sert à fabriquer public/genesis-3/rendu-pub.png). */
export const Genesis3Produit: React.FC = () => (
  <AbsoluteFill>
    <Produit3D f={20} fil={1} matiere={1} rotation={0} pos={[0, 1.3, 7.2]} cible={[0, 1.2, 0]} anneaux={1} grille={0} sol={false} />
  </AbsoluteFill>
);
