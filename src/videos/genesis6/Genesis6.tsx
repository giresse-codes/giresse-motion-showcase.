import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { WHATSAPP } from "../../config";
import { IconeMessage } from "../../ui/FinGenesis";
import { IcCheck } from "../../ui/Icones";
import { Logo } from "../../ui/Logo";
import { MotParMot } from "../../ui/MotParMot";
import { INTER } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import { ECRAN_H, ECRAN_L, Telephone } from "../../styles/G04/Telephone";
import { CartePlate } from "../../styles/G09/CartePlate";
import { Rue3D } from "../../styles/G09/Rue3D";
import { G09, Ville3D, pointIti } from "../../styles/G09/Ville3D";
import { SonsGenesis6 } from "./Sons";

/*
 * Coupes calées sur la voix ET sur le beat de chaleureux (117,5 BPM),
 * grille ancrée sur le retour de l'orchestre (19,70 s = logo).
 */
export const T6 = {
  p1: 0,
  p2: 3.35,
  p3: 7.44,
  p4: 11.02,
  p5: 13.06,
  p6: 17.15,
  logo: 19.7,
};
export const G6_FIGE = s(22.4);
export const G6_DUREE = s(22.9);

const r0 = (debut: number) => (x: number) => s(x - debut);

/* progression du livreur sur l'itinéraire, en secondes de vidéo */
const progLivreur = (t: number) =>
  interpolate(t, [3.74, 7.3, 11.0, 13.0], [0, 0.7, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

const Pastille: React.FC<{ p: number; couleur?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ p, couleur = G09.vert, children, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: "18px 32px",
      borderRadius: 999,
      background: "#fff",
      boxShadow: "0 18px 40px rgba(20,40,70,0.18)",
      fontFamily: INTER,
      fontWeight: 700,
      fontSize: 44,
      color: "#0F172A",
      opacity: p,
      transform: `translateY(${(1 - p) * 24}px) scale(${0.85 + 0.15 * p})`,
      ...style,
    }}
  >
    <span style={{ width: 22, height: 22, borderRadius: "50%", background: couleur, boxShadow: `0 0 0 6px ${couleur}33` }} />
    {children}
  </div>
);

const Legende: React.FC<{ mots: { t: string; a: number; bloc?: boolean; serif?: boolean }[]; top?: number; bottom?: number; couleur?: string; taille?: number }> = ({ mots, top, bottom, couleur = "#0F172A", taille = 70 }) => (
  <div style={{ position: "absolute", top, bottom, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <MotParMot mots={mots} taille={taille} largeur={940} couleur={couleur} blocFond={G09.bleu} blocTexte="#fff" />
  </div>
);

/* ---------- 1. « Il est où, mon colis ? » ---------- */
const Plan1: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p1);
  // chute avec rebond
  const t = f / 14;
  const y = t < 1 ? -700 * (1 - t * t) : -Math.abs(Math.sin((t - 1) * Math.PI * 1.6)) * 90 * Math.exp(-(t - 1) * 2.6);
  const ecrase = t >= 1 && t < 1.25 ? 1 - Math.sin(((t - 1) / 0.25) * Math.PI) * 0.12 : 1;
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <div style={{ position: "absolute", left: 540, top: 1180, width: 260, height: 50, transform: `translate(-50%,-50%) scale(${t < 1 ? 0.4 + 0.6 * t : 1})`, borderRadius: "50%", background: "rgba(15,23,42,0.12)", filter: "blur(10px)" }} />
      <svg width="240" height="320" viewBox="0 0 24 32" style={{ position: "absolute", left: 540 - 120, top: 1180 - 320 + y, transformOrigin: "50% 100%", transform: `scaleY(${ecrase}) scaleX(${2 - ecrase})` }}>
        <defs>
          <linearGradient id="pin-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9CA3AF" />
            <stop offset="1" stopColor="#4B5563" />
          </linearGradient>
        </defs>
        <path d="M12 1C6 1 1.5 5.4 1.5 11.2 1.5 19 12 31 12 31s10.5-12 10.5-19.8C22.5 5.4 18 1 12 1z" fill="url(#pin-g)" />
        <circle cx="12" cy="11.2" r="5" fill={G09.vert} />
        <circle cx="12" cy="11.2" r="2.1" fill="#fff" />
      </svg>
      <Legende
        top={330}
        taille={86}
        mots={[
          { t: "« Il", a: r(0.0) },
          { t: "est", a: r(0.14) },
          { t: "où,", a: r(0.24) },
          { t: "mon", a: r(0.4) },
          { t: "colis ? »", a: r(0.54), bloc: true },
        ]}
      />
      <Legende
        top={1330}
        taille={58}
        mots={[
          { t: "Vos", a: r(1.48) },
          { t: "clients", a: r(1.58) },
          { t: "ne", a: r(1.78) },
          { t: "poseront", a: r(1.96) },
          { t: "plus", a: r(2.26) },
          { t: "jamais", a: r(2.42) },
          { t: "la", a: r(2.64) },
          { t: "question.", a: r(2.82) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 2. Akwa → Deïdo → pont sur le Wouri (vol 3D) ---------- */
const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p2);
  const t = T6.p2 + f / 30;
  const p = progLivreur(t);
  const [x, y, z] = pointIti(p);
  const intro = prog(f, 0, 26, EASE_OUT);
  const pos: [number, number, number] = [x + 6 + (1 - intro) * 6, y + 11 + (1 - intro) * 9, z + 11 + (1 - intro) * 4];
  const pills = [
    { t: "Départ · Akwa", a: r(3.74), c: G09.vert },
    { t: "Deïdo", a: r(5.0), c: G09.bleu },
    { t: "Pont du Wouri", a: r(6.04), c: G09.bleu },
    { t: "Bonabéri", a: r(7.05), c: G09.bleu },
  ];
  const actif = pills.reduce((acc, pl, i) => (f >= pl.a ? i : acc), -1);
  return (
    <AbsoluteFill>
      <Ville3D f={f} p={p} pos={pos} cible={[x, y, z]} />
      {actif >= 0 && (
        <div key={actif} style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <Pastille p={prog(f, pills[actif].a, 9)} couleur={pills[actif].c}>
            {pills[actif].t}
          </Pastille>
        </div>
      )}
      <Legende
        bottom={230}
        taille={64}
        mots={[
          { t: "Le", a: r(3.74) },
          { t: "colis", a: r(3.88) },
          { t: "quitte", a: r(4.16) },
          { t: "Akwa.", a: r(4.38), bloc: true },
          { t: "Il", a: r(5.0) },
          { t: "traverse", a: r(5.14) },
          { t: "Deïdo…", a: r(5.56) },
          { t: "passe", a: r(6.04) },
          { t: "le", a: r(6.58) },
          { t: "pont", a: r(6.68) },
          { t: "sur", a: r(6.86) },
          { t: "le", a: r(7.02) },
          { t: "Wouri…", a: r(7.12) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 3. Et votre client le voit avancer, en direct, sur son téléphone ---------- */
const EcranSuivi: React.FC<{ f: number; p: number }> = ({ f, p }) => {
  const [x, , z] = pointIti(p);
  return (
    <div style={{ width: ECRAN_L, height: ECRAN_H, background: "#fff", fontFamily: INTER, color: "#0F172A", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <CartePlate largeur={ECRAN_L} hauteur={ECRAN_H} p={p} centre={[x * 0.7, z * 0.7 + 3]} echelle={16} f={f} />
      </div>
      <div style={{ position: "absolute", top: 54, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderRadius: 16, background: "rgba(255,255,255,0.92)", boxShadow: "0 6px 20px rgba(15,23,42,0.12)" }}>
        <div style={{ fontWeight: 800, fontSize: 15 }}>Wouri Express</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: G09.rouge }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: G09.rouge, opacity: Math.floor(f / 10) % 2 ? 1 : 0.35 }} /> EN DIRECT
        </div>
      </div>
      <div style={{ position: "absolute", left: 12, right: 12, bottom: 24, padding: 16, borderRadius: 22, background: "#fff", boxShadow: "0 -6px 30px rgba(15,23,42,0.15)" }}>
        <div style={{ fontSize: 12, color: "#64748B", fontWeight: 600 }}>Commande n° 2291 · colis</div>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
          Arrivée dans <span style={{ color: G09.bleu }}>{Math.max(1, Math.round(20 - (p - 0.7) * 10))} min</span>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: "#E2E8F0", marginTop: 12 }}>
          <div style={{ width: `${p * 100}%`, height: 6, borderRadius: 3, background: G09.bleu }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: G09.bleu }}>S</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Serge · livreur</div>
            <div style={{ fontSize: 12, color: "#64748B" }}>Moto · ★ 4,9</div>
          </div>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: G09.vert, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
const Plan3: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p3);
  const p = progLivreur(T6.p3 + f / 30);
  const a = prog(f, 0, 16, EASE_OUT);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EAF1F8 0%, #DCE7F3 100%)" }}>
      <Telephone echelle={interpolate(a, [0, 1], [1.5, 1.66])} rotY={interpolate(a, [0, 1], [-22, -4]) + Math.sin(f / 30) * 2} rotX={interpolate(a, [0, 1], [12, 4])} y={110} ecranFond="#fff">
        <EcranSuivi f={f} p={p} />
      </Telephone>
      <Legende
        top={170}
        taille={64}
        mots={[
          { t: "Et", a: r(7.86) },
          { t: "votre", a: r(7.86) },
          { t: "client", a: r(8.02) },
          { t: "le", a: r(8.38) },
          { t: "voit", a: r(8.52) },
          { t: "avancer,", a: r(8.64) },
          { t: "en direct,", a: r(9.04), bloc: true },
          { t: "sur", a: r(9.74) },
          { t: "son", a: r(10.0) },
          { t: "téléphone.", a: r(10.16) },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 4. Arrivée prévue : dix-huit minutes ---------- */
const Plan4: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p4);
  const p = progLivreur(T6.p4 + f / 30);
  const [x, y, z] = pointIti(p);
  const carte = prog(f, r(11.1), 12);
  return (
    <AbsoluteFill>
      <Ville3D f={f + 220} p={p} pos={[x + 5 - f * 0.01, y + 8.5, z + 9]} cible={[x, y, z]} pinArrivee={prog(f, 0, 12)} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            marginTop: -380,
            width: 860,
            padding: "40px 48px",
            borderRadius: 44,
            background: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(24px)",
            border: "2px solid rgba(255,255,255,0.9)",
            boxShadow: "0 30px 80px rgba(20,40,70,0.25)",
            fontFamily: INTER,
            color: "#0F172A",
            opacity: carte,
            transform: `translateY(${(1 - carte) * 40}px) scale(${0.92 + 0.08 * carte})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 32, color: G09.bleu }}>S</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 34, fontWeight: 700 }}>Serge · livreur</div>
              <div style={{ fontSize: 28, color: "#64748B" }}>Moto · ★ 4,9</div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#fff", background: G09.vert, padding: "10px 18px", borderRadius: 99 }}>En route</div>
          </div>
          <div style={{ fontSize: 30, color: "#64748B", fontWeight: 600, marginTop: 30 }}>Arrivée prévue</div>
          <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            18 <span style={{ color: G09.bleu }}>min</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 5. Livré. Photo de remise, signature, tout est enregistré. ---------- */
const Plan5: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p5);
  const pinT = (f - r(13.2)) / 10;
  const pin = pinT <= 0 ? 0 : pinT >= 1 ? 1 : pinT * pinT;
  const livre = prog(f, r(13.32), 9);
  const photo = prog(f, r(14.2), 10);
  const sign = prog(f, r(15.32), 16, EASE_IN_OUT);
  const tout = prog(f, r(16.2), 9);
  const descente = prog(f, 0, 30, EASE_OUT);
  const pos: [number, number, number] = [interpolate(descente, [0, 1], [3, 1.6]), interpolate(descente, [0, 1], [7, 2.0]), interpolate(descente, [0, 1], [12, 8.6])];
  const carte: React.CSSProperties = { borderRadius: 30, background: "rgba(255,255,255,0.86)", backdropFilter: "blur(18px)", boxShadow: "0 20px 50px rgba(20,40,70,0.2)", fontFamily: INTER, color: "#0F172A" };
  return (
    <AbsoluteFill>
      <Rue3D pos={pos} cible={[0, 1.6, 0]} pin={pin} />
      {/* Livré ✓ */}
      <div style={{ position: "absolute", top: 220, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 44px", borderRadius: 999, background: G09.vert, color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 64, boxShadow: "0 20px 50px rgba(34,197,94,0.45)", opacity: livre, transform: `scale(${0.6 + 0.4 * livre})` }}>
          <IcCheck taille={60} couleur="#fff" epaisseur={3} /> Livré
        </div>
      </div>
      {/* preuves */}
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 220, display: "flex", gap: 24 }}>
        <div style={{ ...carte, flex: 1, padding: 22, opacity: photo, transform: `translateY(${(1 - photo) * 40}px)` }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#64748B" }}>Photo de remise</div>
          <div style={{ marginTop: 14, height: 230, borderRadius: 18, background: "linear-gradient(180deg,#f3f4f6 0%,#e5e7eb 60%,#d1d5db 60%)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 120, top: 30, width: 120, height: 170, background: "#6b7280", borderRadius: 4 }} />
            <div style={{ position: "absolute", left: 220, top: 150, width: 80, height: 62, background: "#C89B6D", borderRadius: 6, boxShadow: "0 8px 10px rgba(0,0,0,0.15)" }} />
            <div style={{ position: "absolute", right: 12, bottom: 10, fontSize: 18, fontWeight: 700, color: "#fff", background: "rgba(15,23,42,0.7)", padding: "4px 10px", borderRadius: 8 }}>14:32</div>
          </div>
        </div>
        <div style={{ ...carte, flex: 1, padding: 22, opacity: prog(f, r(15.25), 8), transform: `translateY(${(1 - prog(f, r(15.25), 8)) * 40}px)` }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#64748B" }}>Signature</div>
          <svg width="380" height="230" viewBox="0 0 380 230" style={{ marginTop: 14 }}>
            <line x1="20" y1="190" x2="360" y2="190" stroke="#CBD5E1" strokeWidth="3" />
            <path d="M30 150 C 50 80, 70 60, 80 120 S 100 180, 120 110 S 150 40, 160 120 C 165 160, 185 150, 200 110 C 215 70, 230 140, 250 120 S 290 80, 300 130 C 310 160, 330 120, 350 100" fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - sign)} />
          </svg>
        </div>
      </div>
      {/* tout est enregistré */}
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 160, display: "flex", justifyContent: "space-between", opacity: tout }}>
        {["Heure", "GPS", "Photo", "Signature"].map((l, i) => {
          const a = prog(f, r(16.2) + i * 3, 7);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: INTER, fontWeight: 700, fontSize: 30, color: "#0F172A", background: "#fff", padding: "10px 18px", borderRadius: 999, boxShadow: "0 8px 20px rgba(20,40,70,0.15)", transform: `scale(${0.7 + 0.3 * a})`, opacity: a }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: G09.vert, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IcCheck taille={20} couleur="#fff" epaisseur={3} />
              </span>
              {l}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Une appli de livraison à votre nom ? (la carte se replie dans l'iPhone) ---------- */
const IconeAppli: React.FC<{ taille: number; lum: number }> = ({ taille, lum }) => (
  <div
    style={{
      width: taille,
      height: taille,
      borderRadius: taille * 0.23,
      background: `linear-gradient(150deg, #5B9BFF 0%, ${G09.bleu} 55%, #1747B5 100%)`,
      boxShadow: `0 0 ${lum * taille * 0.6}px rgba(47,123,255,${0.3 + lum * 0.5})`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      filter: `brightness(${0.55 + 0.45 * lum})`,
    }}
  >
    <svg width={taille * 0.5} height={taille * 0.5} viewBox="0 0 24 32">
      <path d="M12 1C6 1 1.5 5.4 1.5 11.2 1.5 19 12 31 12 31s10.5-12 10.5-19.8C22.5 5.4 18 1 12 1z" fill="#fff" />
      <circle cx="12" cy="11.2" r="4.4" fill={G09.vert} />
    </svg>
  </div>
);
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T6.p6);
  const pli = prog(f, 0, 16, EASE_IN_OUT);
  const tel = prog(f, 8, 14, EASE_OUT);
  const lum = prog(f, r(17.7), 10);
  const icones = ["#334155", "#475569", "#1E293B", "#3F4A5C", "#2B3445", "#3A4456", "#273142", "#465266"];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #13245A 0%, ${G09.nuit} 65%)` }}>
      {/* la carte plein écran qui se replie */}
      {pli < 1 && (
        <div style={{ position: "absolute", left: 540, top: 1000, transform: `translate(-50%,-50%) scale(${interpolate(pli, [0, 1], [1, 0.34])}) rotateX(${pli * 25}deg)`, opacity: 1 - pli * 0.9, borderRadius: 60 * pli, overflow: "hidden" }}>
          <CartePlate largeur={1080} hauteur={1920} p={1} centre={[2, -1]} echelle={46} f={f} />
        </div>
      )}
      <div style={{ opacity: tel }}>
        <Telephone echelle={interpolate(tel, [0, 1], [1.4, 1.6])} rotX={4} rotY={interpolate(tel, [0, 1], [10, -3])} y={120} ecranFond="#0b1226">
          <div style={{ width: ECRAN_L, height: ECRAN_H, background: "linear-gradient(170deg,#1b2a5c 0%,#0b1226 70%)", position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22, padding: "96px 22px 0" }}>
              {Array.from({ length: 12 }).map((_, i) =>
                i === 5 ? (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ transform: `scale(${1 + lum * 0.12})` }}>
                      <IconeAppli taille={62} lum={lum} />
                    </div>
                    <div style={{ fontFamily: INTER, fontSize: 10, color: "#fff", fontWeight: 600 }}>Wouri Express</div>
                  </div>
                ) : (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.85 - lum * 0.35 }}>
                    <div style={{ width: 62, height: 62, borderRadius: 14, background: icones[i % icones.length] }} />
                    <div style={{ width: 36, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.25)" }} />
                  </div>
                ),
              )}
            </div>
          </div>
        </Telephone>
      </div>
      <Legende
        top={190}
        taille={70}
        couleur="#fff"
        mots={[
          { t: "Une", a: r(17.6) },
          { t: "appli", a: r(17.82) },
          { t: "de", a: r(18.02) },
          { t: "livraison", a: r(18.18) },
          { t: "à votre nom ?", a: r(18.56), bloc: true },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 7. Genesis Studio (le logo s'allume) + WhatsApp ---------- */
const PlanFin: React.FC = () => {
  const f = Math.min(useCurrentFrame(), G6_FIGE - s(T6.logo));
  const r = r0(T6.logo);
  const carte = prog(f, 0, 14, EASE_OUT);
  const allume = prog(f, 3, 12);
  const wa = prog(f, r(21.0), 12);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #13245A 0%, ${G09.nuit} 65%)`, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ padding: "70px 90px", borderRadius: 60, background: "#fff", boxShadow: `0 0 ${allume * 140}px rgba(91,155,255,${allume * 0.65}), 0 30px 80px rgba(0,0,0,0.4)`, opacity: carte, transform: `scale(${0.85 + 0.15 * carte})` }}>
        <div style={{ opacity: allume, filter: `blur(${(1 - allume) * 12}px)` }}>
          <Logo largeur={520} />
        </div>
      </div>
      <div style={{ marginTop: 80, opacity: wa, transform: `translateY(${(1 - wa) * 30}px) scale(${0.92 + 0.08 * wa})`, display: "flex", alignItems: "center", gap: 22, padding: "28px 48px", borderRadius: 999, background: G09.bleu, color: "#fff", fontFamily: INTER, fontWeight: 700, fontSize: 52, boxShadow: "0 20px 50px rgba(47,123,255,0.4)" }}>
        <IconeMessage taille={54} couleur="#fff" />
        WhatsApp {WHATSAPP}
      </div>
    </AbsoluteFill>
  );
};

const PLANS: [number, number, React.FC][] = [
  [T6.p1, T6.p2, Plan1],
  [T6.p2, T6.p3, Plan2],
  [T6.p3, T6.p4, Plan3],
  [T6.p4, T6.p5, Plan4],
  [T6.p5, T6.p6, Plan5],
  [T6.p6, T6.logo, Plan6],
];

export const Genesis6: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff" }}>
    {PLANS.map(([a, b, P], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
        <P />
      </Sequence>
    ))}
    <Sequence from={s(T6.logo)}>
      <PlanFin />
    </Sequence>
    <SonsGenesis6 dureeTotale={G6_DUREE} />
  </AbsoluteFill>
);
