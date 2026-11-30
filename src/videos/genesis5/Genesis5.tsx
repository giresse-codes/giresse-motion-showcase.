import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WHATSAPP } from "../../config";
import { IconeMessage } from "../../ui/FinGenesis";
import { IcCheck, IcPanier } from "../../ui/Icones";
import { Logo } from "../../ui/Logo";
import { INTER, SERIF } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import { ECRAN_H, ECRAN_L, Telephone } from "../../styles/G04/Telephone";
import { CarteVille, pointItineraire } from "../../styles/G06/CarteVille";
import { FondDore, Slogan, TexteTrace } from "../../styles/G06/Dore";
import { Sac3D } from "../../styles/G06/Sac3D";
import { G06 } from "../../styles/G06/theme";
import { SonsGenesis5 } from "./Sons";

/*
 * Coupes calées sur la voix ET sur le beat de chaleureux (117,5 BPM),
 * grille ancrée sur le retour de l'orchestre (24,05 s = logo).
 */
export const T5 = {
  p1: 0,
  p2: 2.59,
  p3: 6.17,
  p4: 9.75,
  p5: 12.3,
  p6: 16.39,
  p7: 18.94,
  p7b: 22.52,
  logo: 24.05,
};
export const G5_FIGE = s(25.9);
export const G5_DUREE = s(26.4);

const r0 = (debut: number) => (x: number) => s(x - debut);

export const PLATS = [
  { nom: "Poulet DG", prix: "6 500", src: "genesis-5/plat-1.jpg", desc: "Plantain mûr, poivrons, carottes" },
  { nom: "Ndolé", prix: "4 500", src: "genesis-5/plat-2.jpg", desc: "Arachides, crevettes, miondo" },
  { nom: "Poisson braisé", prix: "5 000", src: "genesis-5/plat-3.jpg", desc: "Bar entier, riz, sauce maison" },
];

const ecran: React.CSSProperties = {
  width: ECRAN_L,
  height: ECRAN_H,
  background: "#0D0B09",
  fontFamily: INTER,
  color: "#F6EFE4",
  position: "relative",
  overflow: "hidden",
};

const Lueur: React.FC = () => (
  <div style={{ position: "absolute", left: 540 - 480, top: 1010 - 760, width: 960, height: 1520, borderRadius: 200, background: "radial-gradient(ellipse, rgba(245,165,36,0.35) 0%, rgba(245,165,36,0) 65%)", filter: "blur(30px)" }} />
);

/* ---------- Écran : site du restaurant + menu qui s'illumine ---------- */
const EcranSite: React.FC<{ f: number; illumine: number }> = ({ f, illumine }) => (
  <div style={ecran}>
    <div style={{ position: "relative", height: 300 }}>
      <Img src={staticFile(PLATS[0].src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.05 + f * 0.0012})` }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(13,11,9,0.55) 0%, rgba(13,11,9,0) 30%, rgba(13,11,9,0.2) 60%, #0D0B09 100%)" }} />
      <div style={{ position: "absolute", left: 18, top: 58, fontFamily: SERIF, fontStyle: "italic", fontSize: 18, color: G06.orClair }}>lemboagrill.cm</div>
      <div style={{ position: "absolute", left: 18, bottom: 14 }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>LE MBOA GRILL</div>
        <div style={{ fontSize: 12, color: "rgba(246,239,228,0.7)", marginTop: 2 }}>● Ouvert jusqu'à 23 h · Livraison 30 min</div>
      </div>
    </div>
    <div style={{ padding: "8px 18px" }}>
      <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
        {["Plats", "Grillades", "Boissons"].map((c, i) => (
          <div key={i} style={{ fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 99, background: i === 0 ? G06.or : "#1E1A15", color: i === 0 ? "#1a1208" : "#F6EFE4" }}>{c}</div>
        ))}
      </div>
      {PLATS.map((p, i) => {
        const a = prog(f, illumine + i * 5, 10);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              marginTop: 12,
              padding: 10,
              borderRadius: 16,
              background: "#16130F",
              border: `1px solid rgba(245,165,36,${0.08 + a * 0.6})`,
              boxShadow: `0 0 ${a * 22}px rgba(245,165,36,${a * 0.45})`,
            }}
          >
            <Img src={staticFile(p.src)} style={{ width: 70, height: 70, borderRadius: 12, objectFit: "cover", filter: `brightness(${0.6 + 0.4 * a})` }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{p.nom}</div>
              <div style={{ fontSize: 11, color: G06.gris, marginTop: 2 }}>{p.desc}</div>
              <div style={{ fontWeight: 800, fontSize: 14, color: G06.or, marginTop: 4 }}>{p.prix} FCFA</div>
            </div>
            <div style={{ width: 30, height: 30, borderRadius: 10, background: a > 0.5 ? G06.or : "#2a241c", color: "#1a1208", fontSize: 20, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>+</div>
          </div>
        );
      })}
      <div style={{ marginTop: 16, background: G06.or, color: "#1a1208", borderRadius: 16, padding: "14px 0", textAlign: "center", fontWeight: 800, fontSize: 16 }}>Commander</div>
    </div>
  </div>
);

/* ---------- Écran : panier → commander → envoyée en cuisine ---------- */
const EcranCommande: React.FC<{ f: number; ajout: number; commande: number; envoyee: number }> = ({ f, ajout, commande, envoyee }) => {
  const ajoute = f >= ajout;
  const appui = (a: number) => (f >= a && f < a + 5 ? 0.94 : 1);
  const ok = prog(f, envoyee, 9);
  return (
    <div style={ecran}>
      <div style={{ position: "relative", height: 360 }}>
        <Img src={staticFile(PLATS[0].src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(13,11,9,0.4) 0%, rgba(13,11,9,0) 25%, #0D0B09 100%)" }} />
      </div>
      <div style={{ padding: "0 18px" }}>
        <div style={{ fontSize: 26, fontWeight: 800 }}>Poulet DG</div>
        <div style={{ fontSize: 13, color: G06.gris, marginTop: 4 }}>Plantain mûr, poivrons, carottes · pour 1 personne</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: G06.or }}>6 500 FCFA</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#1E1A15", borderRadius: 99, padding: "6px 12px", fontWeight: 800 }}>
            <span style={{ color: G06.gris }}>−</span>1<span style={{ color: G06.or }}>+</span>
          </div>
        </div>
        <div style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Piment à part", "Bien cuit", "Plantain en plus"].map((o, i) => (
            <div key={i} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 99, border: "1px solid #3a3226", color: "#d9cdb8" }}>{o}</div>
          ))}
        </div>
        <div
          style={{
            marginTop: 26,
            background: ajoute ? "#1E1A15" : G06.or,
            color: ajoute ? G06.orClair : "#1a1208",
            border: ajoute ? `1px solid ${G06.or}` : "none",
            borderRadius: 16,
            padding: "15px 0",
            textAlign: "center",
            fontWeight: 800,
            fontSize: 16,
            transform: `scale(${appui(ajout)})`,
            display: "flex",
            justifyContent: "center",
            gap: 8,
            alignItems: "center",
          }}
        >
          {ajoute ? <IcCheck taille={18} couleur={G06.orClair} epaisseur={3} /> : <IcPanier taille={18} couleur="#1a1208" />}
          {ajoute ? "Ajouté au panier" : "Ajouter au panier"}
        </div>
        <div
          style={{
            marginTop: 10,
            background: G06.or,
            color: "#1a1208",
            borderRadius: 16,
            padding: "15px 0",
            textAlign: "center",
            fontWeight: 800,
            fontSize: 16,
            opacity: ajoute ? 1 : 0.35,
            transform: `scale(${appui(commande)})`,
            boxShadow: ajoute ? `0 0 24px rgba(245,165,36,0.5)` : undefined,
          }}
        >
          Commander · 6 500 FCFA
        </div>
      </div>
      {ok > 0 && (
        <div style={{ position: "absolute", left: 18, right: 18, top: 70, padding: "14px 16px", borderRadius: 18, background: G06.or, color: "#1a1208", fontWeight: 800, fontSize: 15, display: "flex", alignItems: "center", gap: 10, opacity: ok, transform: `translateY(${(1 - ok) * -24}px)`, boxShadow: `0 10px 40px rgba(245,165,36,0.55)` }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1a1208", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IcCheck taille={16} couleur={G06.or} epaisseur={3} />
          </div>
          Commande envoyée en cuisine
        </div>
      )}
    </div>
  );
};

/* ---------- 1. Il est vingt heures. Vos clients ont faim. ---------- */
const Plan1: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p1);
  return (
    <AbsoluteFill>
      <FondDore force={prog(f, 0, 30)} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
        <TexteTrace texte="20:00" p={prog(f, 0, s(1.1), EASE_IN_OUT)} taille={300} poids={200} />
        <Slogan
          taille={92}
          mots={[
            { t: "Vos", a: r(1.42) },
            { t: "clients", a: r(1.5) },
            { t: "ont", a: r(1.76) },
            { t: "faim.", a: r(2.06), serif: true, souligne: true },
          ]}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 2. Ils ouvrent votre site. Le menu s'illumine. ---------- */
const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p2);
  const a = prog(f, 0, 16, EASE_OUT);
  return (
    <AbsoluteFill>
      <FondDore y={1060} />
      <Lueur />
      <Telephone echelle={interpolate(a, [0, 1], [1.45, 1.62])} rotX={interpolate(a, [0, 1], [18, 4])} rotY={interpolate(a, [0, 1], [-14, -3]) + Math.sin(f / 30) * 2} y={interpolate(a, [0, 1], [260, 90])} ecranFond="#0D0B09">
        <EcranSite f={f} illumine={r(4.64)} />
      </Telephone>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Slogan
          taille={72}
          mots={[
            { t: "Ils", a: r(2.74) },
            { t: "ouvrent", a: r(3.0) },
            { t: "votre", a: r(3.36) },
            { t: "site.", a: r(3.54) },
            { t: "Le", a: r(4.64) },
            { t: "menu", a: r(4.78) },
            { t: "s'illumine.", a: r(5.06), serif: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 3. Poulet DG. Ndolé. Poisson braisé. (cartes qui flottent) ---------- */
const POS_CARTES = [
  { x: 70, y: 330, rot: -5 },
  { x: 470, y: 760, rot: 4 },
  { x: 90, y: 1190, rot: -3 },
];
const Plan3: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p3);
  const arrivees = [r(6.17), r(7.44), r(8.48)];
  return (
    <AbsoluteFill>
      <FondDore y={1000} />
      <div style={{ opacity: 0.35, filter: "blur(3px)" }}>
        <Telephone echelle={1.5} rotY={-8} rotX={6} y={60} ecranFond="#0D0B09">
          <EcranSite f={f + 100} illumine={-100} />
        </Telephone>
      </div>
      {PLATS.map((p, i) => {
        const a = prog(f, arrivees[i], 14, EASE_OUT);
        if (a <= 0) return null;
        const c = POS_CARTES[i];
        const actif = i === arrivees.reduce((acc, x, k) => (f >= x ? k : acc), 0);
        const fl = Math.sin((f + i * 20) / 18) * 10;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y + fl + (1 - a) * 120,
              width: 520,
              borderRadius: 34,
              overflow: "hidden",
              background: G06.carte,
              border: `2px solid rgba(245,165,36,${actif ? 0.9 : 0.25})`,
              boxShadow: actif ? `0 0 50px rgba(245,165,36,0.45), 0 30px 60px rgba(0,0,0,0.6)` : "0 30px 60px rgba(0,0,0,0.6)",
              opacity: a * (actif ? 1 : 0.75),
              transform: `rotate(${c.rot}deg) scale(${(0.85 + 0.15 * a) * (actif ? 1 : 0.92)})`,
              zIndex: actif ? 2 : 1,
            }}
          >
            <Img src={staticFile(p.src)} style={{ width: 520, height: 340, objectFit: "cover", display: "block" }} />
            <div style={{ padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 44, color: "#fff", letterSpacing: -1 }}>{p.nom}</div>
                <div style={{ fontFamily: INTER, fontSize: 24, color: G06.gris, marginTop: 4 }}>{p.desc}</div>
              </div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: G06.or, whiteSpace: "nowrap" }}>{p.prix} F</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- 4. Un clic… et la commande arrive en cuisine. ---------- */
const Plan4: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p4);
  const a = prog(f, 0, 14, EASE_OUT);
  return (
    <AbsoluteFill>
      <FondDore y={1060} />
      <Lueur />
      <Telephone echelle={interpolate(a, [0, 1], [1.5, 1.62])} rotY={interpolate(a, [0, 1], [16, 3])} rotX={4} y={90} ecranFond="#0D0B09">
        <EcranCommande f={f} ajout={r(9.88)} commande={r(10.62)} envoyee={r(11.62)} />
      </Telephone>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Slogan
          taille={72}
          mots={[
            { t: "Un", a: r(9.75) },
            { t: "clic…", a: r(9.88), serif: true },
            { t: "et", a: r(10.56) },
            { t: "la", a: r(10.7) },
            { t: "commande", a: r(10.82) },
            { t: "arrive", a: r(11.24) },
            { t: "en", a: r(11.44) },
            { t: "cuisine.", a: r(11.62), souligne: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 5. Le livreur part. Le client suit son plat, rue par rue. ---------- */
const Plan5: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p5);
  const p = prog(f, r(12.74), r(16.2) - r(12.74), EASE_IN_OUT);
  const [lx, lz] = pointItineraire(p);
  const intro = prog(f, 0, 20, EASE_OUT);
  const pos: [number, number, number] = [lx * 0.5 + 6 + (1 - intro) * 4, 15 + (1 - intro) * 6, lz * 0.5 + 13];
  const etiquette = prog(f, r(12.9), 10);
  const minutes = Math.max(2, Math.round(18 - p * 16));
  return (
    <AbsoluteFill>
      <CarteVille p={p} pos={pos} cible={[lx * 0.6, 0, lz * 0.6]} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.8) 100%)" }} />
      <div style={{ position: "absolute", top: 190, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: etiquette, transform: `translateY(${(1 - etiquette) * -20}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 34px", borderRadius: 30, background: "rgba(20,17,13,0.9)", border: `2px solid ${G06.or}`, boxShadow: `0 0 40px rgba(245,165,36,0.35)`, fontFamily: INTER }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: G06.or, boxShadow: `0 0 16px ${G06.or}` }} />
          <div>
            <div style={{ fontSize: 30, color: G06.gris, fontWeight: 600 }}>Livreur en route · Le Mboa Grill</div>
            <div style={{ fontSize: 52, color: "#fff", fontWeight: 800, letterSpacing: -1 }}>
              Arrivée dans <span style={{ color: G06.or }}>{minutes} min</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Slogan
          taille={74}
          mots={[
            { t: "Le", a: r(12.74) },
            { t: "livreur", a: r(12.88) },
            { t: "part.", a: r(13.22) },
            { t: "Le", a: r(14.02) },
            { t: "client", a: r(14.08) },
            { t: "suit", a: r(14.4) },
            { t: "son", a: r(14.7) },
            { t: "plat,", a: r(14.92) },
            { t: "rue par rue.", a: r(15.54), serif: true, souligne: true },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Et à la porte… c'est encore chaud. ---------- */
const Vapeur: React.FC<{ f: number }> = ({ f }) => (
  <>
    {Array.from({ length: 7 }).map((_, i) => {
      const t = ((f + i * 11) % 70) / 70;
      const x = 540 + Math.sin(t * 6 + i) * 50 + (i - 3) * 34;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x - 60,
            top: 760 - t * 520,
            width: 120,
            height: 220,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(255,240,220,0.32) 0%, rgba(255,240,220,0) 70%)",
            filter: "blur(18px)",
            opacity: Math.sin(t * Math.PI) * 0.9,
            transform: `scale(${0.7 + t * 1.2})`,
          }}
        />
      );
    })}
  </>
);
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p6);
  const z = f / s(2.6);
  return (
    <AbsoluteFill>
      <Sac3D pos={[2.4 - z * 0.8, 3.2 - z * 0.4, 6.4 - z * 1.2]} cible={[0, 1.15, 0]} rotation={-0.35} />
      <Vapeur f={f} />
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Slogan
          taille={96}
          mots={[
            { t: "Et", a: r(16.64) },
            { t: "à", a: r(16.74) },
            { t: "la", a: r(16.82) },
            { t: "porte…", a: r(16.9) },
            { t: "c'est", a: r(17.56) },
            { t: "encore", a: r(17.8), serif: true, souligne: true },
            { t: "chaud.", a: r(18.04) },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 7. Le Mboa Grill, de la cuisine à la porte. ---------- */
const Plan7: React.FC = () => {
  const f = useCurrentFrame();
  const r = r0(T5.p7);
  return (
    <AbsoluteFill>
      <FondDore />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 70 }}>
        <TexteTrace texte="LE MBOA GRILL" p={prog(f, r(18.96), 26, EASE_IN_OUT)} taille={120} poids={800} />
        <Slogan
          taille={100}
          mots={[
            { t: "De", a: r(20.14) },
            { t: "la", a: r(20.32) },
            { t: "cuisine", a: r(20.44) },
            { t: "à la porte.", a: r(20.72), serif: true, souligne: true },
          ]}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 7b. Votre restaurant aussi ? ---------- */
const Plan7b: React.FC = () => {
  const r = r0(T5.p7b);
  return (
    <AbsoluteFill>
      <FondDore />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <Slogan
          taille={120}
          mots={[
            { t: "Votre", a: r(22.52) },
            { t: "restaurant", a: r(22.82) },
            { t: "aussi ?", a: r(23.16), serif: true, souligne: true },
          ]}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 8. Halo doré → logo Genesis Studio + WhatsApp ---------- */
const PlanFin: React.FC = () => {
  const f = Math.min(useCurrentFrame(), G5_FIGE - s(T5.logo));
  const r = r0(T5.logo);
  const halo = prog(f, 0, 16, EASE_OUT);
  const logo = prog(f, 6, 14);
  const wa = prog(f, r(25.05), 12);
  return (
    <AbsoluteFill style={{ background: G06.fond, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ position: "absolute", left: 540, top: 960, width: 2600, height: 2600, borderRadius: "50%", transform: `translate(-50%,-50%) scale(${halo})`, background: "radial-gradient(circle, #FBF4E8 0%, #F6EBD8 38%, rgba(245,165,36,0.9) 48%, rgba(245,165,36,0) 56%)" }} />
      <div style={{ position: "relative", opacity: logo, transform: `scale(${0.85 + 0.15 * logo})`, filter: `blur(${(1 - logo) * 14}px)` }}>
        <Logo largeur={600} />
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 90,
          opacity: wa,
          transform: `translateY(${(1 - wa) * 30}px) scale(${0.92 + 0.08 * wa})`,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "28px 48px",
          borderRadius: 999,
          background: "#141210",
          color: "#FBF4E8",
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 52,
          border: `3px solid ${G06.or}`,
          boxShadow: `0 20px 50px rgba(245,165,36,0.35)`,
        }}
      >
        <IconeMessage taille={54} couleur="#FBF4E8" />
        WhatsApp {WHATSAPP}
      </div>
    </AbsoluteFill>
  );
};

const PLANS: [number, number, React.FC][] = [
  [T5.p1, T5.p2, Plan1],
  [T5.p2, T5.p3, Plan2],
  [T5.p3, T5.p4, Plan3],
  [T5.p4, T5.p5, Plan4],
  [T5.p5, T5.p6, Plan5],
  [T5.p6, T5.p7, Plan6],
  [T5.p7, T5.p7b, Plan7],
  [T5.p7b, T5.logo, Plan7b],
];

export const Genesis5: React.FC = () => (
  <AbsoluteFill style={{ background: G06.fond }}>
    {PLANS.map(([a, b, P], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
        <P />
      </Sequence>
    ))}
    <Sequence from={s(T5.logo)}>
      <PlanFin />
    </Sequence>
    <SonsGenesis5 dureeTotale={G5_DUREE} />
  </AbsoluteFill>
);
