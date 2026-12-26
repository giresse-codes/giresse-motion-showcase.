import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, Img, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Effet } from "../../../audio/Sfx";
import { FPS, WHATSAPP } from "../../../config";
import { IconeMessage } from "../../../ui/FinGenesis";
import { Logo } from "../../../ui/Logo";
import { INTER, OSWALD } from "../../../ui/polices";
import { Carres } from "./Carres";
import { borne, Calque, Coeur, ENCRE, Geant, image, Plateau, Pouce, rebond, SousTitres, va } from "./Elements";
import { COUPS } from "./sons";
import { G2701_DUREE, PAIN, T } from "./temps";

const im = (s: number) => Math.round(s * FPS);
const PHOTO = staticFile("banque-veo/I003-burger-photo-ratee.png");
const BELLE = staticFile("banque-veo/I001-burger-jaune.png");
const ECLATE = 111; // image du clip où les couches flottent (celle des carrés)

/** V001 vertical, lu 1 image pour 1 image. `de` : image du clip à l'instant t0. */
const V001: React.FC<{ t0: number; de: number; min?: number; max?: number; style?: React.CSSProperties }> = ({ t0, de, min = 0, max = 239, style }) => {
  const f = useCurrentFrame() - im(t0) + de;
  return <Clip src="V001-vertical.mp4" n={Math.max(min, Math.min(max, f))} style={{ width: 1440, height: 2560, ...style }} />;
};
const V002: React.FC<{ n: number; style?: React.CSSProperties }> = ({ n, style }) => (
  <Clip src="V002-vertical.mp4" n={Math.max(0, Math.min(238, n))} style={{ width: 1080, height: 1920, ...style }} />
);
const Clip: React.FC<{ src: string; n: number; style: React.CSSProperties }> = ({ src, n, style }) => (
  <Freeze frame={Math.round(n)}>
    <OffthreadVideo muted src={image(src)} style={{ position: "absolute", left: 0, top: 0, ...style }} />
  </Freeze>
);

const Plan: React.FC<{ de: number; a: number; children: React.ReactNode }> = ({ de, a, children }) => {
  const f = useCurrentFrame();
  return f >= im(de) && f < im(a) ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

/* 1 à 3 : jaune */
const Jaune: React.FC<{ t: number }> = ({ t }) => {
  const clip = Math.min(ECLATE, Math.round(t * FPS) + 24);
  const zoom = interpolate(t, [0, 0.9, T.nexiste], [1.09, 1.03, 1], { ...borne, easing: Easing.out(Easing.quad) }) + rebond(t, T.nexiste, 0.03);
  const reforme = T.personne + 0.1;
  const dureeR = T.filme + 0.5 - reforme;
  const repart = T.bouche - 31 / FPS; // les couches se posent pile sur « votre bouche »
  const z2 = interpolate(t, [T.personne, T.filme], [1, 1.05], borne) + interpolate(t, [T.bouche, T.alors], [0, 0.12], borne) + rebond(t, T.bouche, 0.035);
  if (t < T.nexiste)
    return (
      <AbsoluteFill>
        <Plateau zoom={zoom} y={200}>
          <V001 t0={0} de={24} max={ECLATE} />
        </Plateau>
        <Geant t={t} fin={T.dommage + 0.45} couleur={ENCRE} lignes={[{ m: "VOUS AVEZ", a: 0, taille: 158 }, { m: "FAIM ?", a: 0, taille: 235 }]} />
        <Geant t={t} haut={165} couleur={ENCRE} taille={200} lignes={[{ m: "CE BURGER", a: T.ceBurger }]} />
        {/* le pain passe devant le texte */}
        <Plateau zoom={zoom} y={200}>
          <Calque src="pain-haut.png" style={{ transform: `translateY(${PAIN[clip]}px)` }} />
        </Plateau>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <Plateau zoom={t < T.personne ? 1 + rebond(t, T.nexiste, 0.03) : z2} y={200 * (1 - va(t, T.personne + 0.1, 1.6, Easing.inOut(Easing.quad)))}>
        {t < reforme + dureeR ? (
          <>
            <Calque src="socle-jaune.jpg" />
            {t < T.personne + 0.1 ? <Carres sens={1} t={t - T.nexiste} /> : <Carres sens={-1} t={t - reforme} duree={dureeR} />}
          </>
        ) : (
          <V001 t0={repart} de={ECLATE} min={ECLATE} max={205} />
        )}
      </Plateau>
      {t < T.personne + 0.12 && (
        <Geant
          t={t}
          fin={T.personne + 0.12}
          couleur={ENCRE}
          taille={200}
          lignes={[
            { m: "CE BURGER", a: 0 },
            { m: "N’EXISTE", a: T.nexiste },
            { m: "PAS.", a: T.nexiste + 0.18 },
          ]}
        />
      )}
    </AbsoluteFill>
  );
};

/* 4 : cobalt */
const Cobalt: React.FC<{ t: number }> = ({ t }) => {
  const terne = t >= T.leVrai;
  const pix = t >= T.siFaux + 0.22 && t < T.faim2;
  const gros = va(t, T.faim2, 0.18) * (terne ? 0 : 1);
  const recule = va(t, T.reagir, 0.35);
  const zoom = 1 + rebond(t, T.truc, 0.05) + gros * 0.16 + rebond(t, T.faim2 + 0.1, 0.05) + rebond(t, T.leVrai, 0.025) + 0.05 * va(t, T.clients, 1.4, Easing.linear);
  const cobalt = va(t, T.alors, 0.45, Easing.inOut(Easing.quad));
  const fin = va(t, T.page, 0.4);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${cobalt * 1660}px at 540px 1500px)` }}>
      <Plateau zoom={zoom}>
        <Calque src="socle-bleu.jpg" style={terne ? { filter: "brightness(.86)" } : {}} />
        <div style={{ position: "absolute", left: 270, top: 1640, width: 900, height: 130, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(4,14,70,.75), rgba(4,14,70,0))" }} />
        {pix ? (
          <Mosaique t={t} />
        ) : (
          <Calque src={terne ? "burger-terne.png" : "burger.png"} style={terne && t < T.leVrai + 0.07 ? { filter: "brightness(2.2)" } : {}} />
        )}
      </Plateau>
      <Geant
        t={t}
        fin={T.reagir}
        haut={185}
        taille={170}
        lignes={[{ m: "ET LE VÔTRE ?", a: T.alors + 0.32 }]}
      />
      {/* les cœurs montent, puis retombent */}
      {Array.from({ length: 11 }, (_, i) => {
        const d = T.clients + 0.05 + i * 0.1;
        const m = va(t, d, 0.75);
        if (m <= 0) return null;
        const chute = Math.max(0, t - T.reagir - random(`d${i}`) * 0.25);
        const x = 90 + ((i * 293) % 850);
        const y = 1350 - m * (420 + random(`y${i}`) * 520) + 2600 * chute * chute;
        return y > 2000 ? null : (
          <Coeur key={i} taille={90 + 60 * random(`t${i}`)} plein="#FF4F3F" style={{ position: "absolute", left: x, top: y, transform: `rotate(${(random(`r${i}`) - 0.5) * 50 + chute * 200}deg) scale(${Math.min(1, m * 1.6)})` }} />
        );
      })}
      {recule > 0 && (
        <div style={{ position: "absolute", top: 175, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              background: "#fff",
              borderRadius: 60,
              padding: "18px 64px 24px",
              transform: `scale(${recule + rebond(t, T.reagir + 0.2, 0.06) + 0.12 * Math.sin(fin * Math.PI)}) rotate(${-3 * fin}deg)`,
            }}
          >
            <Coeur taille={190} trait={ENCRE} />
            <span style={{ fontFamily: OSWALD, fontWeight: 700, fontSize: 250, lineHeight: 1.1, color: ENCRE }}>0</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Le burger réduit à de gros carrés, une fraction de seconde. */
const Mosaique: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.floor((t - T.siFaux) / 0.13) % 3;
  const c = [36, 60, 90][n];
  return (
    <>
      <svg width={0} height={0}>
        <filter id="pixel" x="0" y="0" width="1440" height="2560" filterUnits="userSpaceOnUse">
          <feFlood x={c / 2 - 2} y={c / 2 - 2} width={4} height={4} floodColor="#000" />
          <feComposite width={c} height={c} />
          <feTile result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
          <feMorphology operator="dilate" radius={c / 2 - 1} />
        </filter>
      </svg>
      <Calque src="burger.png" style={{ filter: "url(#pixel)" }} />
    </>
  );
};

/* 5 : le fil */
const Post: React.FC<{ y: number; children: React.ReactNode; teinte?: string }> = ({ y, children, teinte = "#D9DBE0" }) => (
  <div style={{ position: "absolute", left: 60, top: y, width: 960, height: 1330, background: "#fff", borderRadius: 34, overflow: "hidden", boxShadow: "0 6px 24px rgba(20,24,40,.10)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24, height: 120, padding: "0 34px" }}>
      <div style={{ width: 72, height: 72, borderRadius: 99, background: teinte }} />
      <div>
        <div style={{ width: 250, height: 20, borderRadius: 9, background: "#C9CCD3" }} />
        <div style={{ width: 150, height: 15, borderRadius: 9, background: "#E3E5E9", marginTop: 13 }} />
      </div>
    </div>
    <div style={{ position: "relative", height: 1080, overflow: "hidden", background: teinte }}>{children}</div>
    <div style={{ display: "flex", alignItems: "center", gap: 36, height: 130, padding: "0 34px" }}>
      <Coeur taille={62} trait="#23262D" />
      <svg width={58} height={58} viewBox="0 0 24 24"><path d="M4 4.5h16v12h-8.500l-4.500 4v-4H4z" fill="none" stroke="#23262D" strokeWidth="1.9" strokeLinejoin="round" /></svg>
      <svg width={58} height={58} viewBox="0 0 24 24"><path d="M12 15.500V3.500M7.500 8L12 3.500 16.500 8M4.500 13v7.500h15V13" fill="none" stroke="#23262D" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" /></svg>
    </div>
  </div>
);
const Fil: React.FC<{ t: number }> = ({ t }) => {
  const arrive = va(t, T.regardez - 0.2, 0.5);
  const s0 = T.scroller + 0.06;
  const part = va(t, s0, 0.85, Easing.bezier(0.2, 0.75, 0.3, 1));
  const y = 165 + (1 - arrive) * 1500 - part * 1400 * 4;
  const flash = t >= T.photo ? Math.max(0, 1 - (t - T.photo) / 0.28) : 0;
  const secoue = t >= T.photo && t < T.photo + 0.5 ? Math.sin((t - T.photo) * 60) * 10 * (1 - (t - T.photo) * 2) : 0;
  const neon = t >= T.neon && t < T.neon + 0.65 ? [1, 0, 1, 1, 0, 1, 0, 1, 1, 1][Math.floor((t - T.neon) * 15) % 10] : 1;
  const zoom = va(t, T.assiette, 0.3) - va(t, T.alliez, 0.3);
  const avance = va(t, T.regardez + 0.4, 5, Easing.linear) * 0.06;
  const cadre = va(t, T.assiette + 0.15, 0.3);
  const vit = Math.abs(part - va(t - 1 / 30, s0, 0.85, Easing.bezier(0.2, 0.75, 0.3, 1)));
  // le pouce entre, se pose, chasse, sort
  const entre = va(t, T.alliez - 0.05, 0.4);
  const chasse = va(t, s0 - 0.02, 0.22, Easing.in(Easing.quad));
  const sort = va(t, s0 + 0.3, 0.35, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: "#EEF0F3" }}>
      <AbsoluteFill style={{ filter: vit > 0.01 ? `blur(${Math.min(9, vit * 60)}px)` : undefined }}>
        <AbsoluteFill style={{ transform: `scale(${1 + 0.38 * zoom})`, transformOrigin: "60px 900px" }}>
          <Post y={y} teinte="#C9CCD3">
            <Img
              src={PHOTO}
              style={{
                position: "absolute",
                width: 960,
                left: 0,
                top: -300,
                transform: `rotate(${secoue * 0.12}deg) translate(${secoue}px, 0) scale(${1.02 + avance + Math.abs(secoue) * 0.002})`,
                filter: neon ? undefined : "brightness(.5) saturate(.6)",
              }}
            />
            {cadre > 0 && zoom > 0.02 && (
              <div style={{ position: "absolute", left: 10, top: 215, width: 250, height: 800, border: "13px solid #FF4F3F", borderRadius: 26, opacity: zoom, clipPath: `inset(0 0 ${(1 - cadre) * 100}% 0)` }} />
            )}
            <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
          </Post>
        {["#FFC21A", "#2B55E6", "#22B455", "#FF6A55", "#FFC21A"].map((c, i) => (
          <Post key={i} y={y + 1400 * (i + 1)} teinte={c}>
            <div style={{ position: "absolute", left: 230, top: 290, width: 500, height: 500, borderRadius: i % 2 ? 70 : 999, background: "rgba(255,255,255,.32)" }} />
          </Post>
        ))}
        </AbsoluteFill>
      </AbsoluteFill>
      {entre > 0 && sort < 1 && (
        <Pouce
          style={{
            left: 690 - 380 + (1 - entre) * 620 + sort * 700,
            top: 1010 + (1 - entre) * 700 - chasse * 620 + sort * 500,
            transformOrigin: "380px 700px",
            transform: `rotate(${-27 + chasse * 9}deg) scale(${1.02 - 0.03 * va(t, s0 - 0.15, 0.1)})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* 6 : lumière */
const Lumiere: React.FC<{ t: number }> = ({ t }) => {
  const b = va(t, T.lumiere - 0.05, 0.85, Easing.inOut(Easing.quad));
  const x = -330 + b * 1750;
  const pres = t >= T.chaud ? 1 : 0;
  const zoom = 1 + 0.05 * va(t, T.la, 1.2) + pres * (0.42 + 0.08 * va(t, T.chaud, 1.3, Easing.linear));
  return (
    <AbsoluteFill style={{ background: "#EEF0F3" }}>
      <Plateau zoom={zoom}>
        <Img src={PHOTO} style={{ position: "absolute", width: 1440, height: 2560 }} />
      </Plateau>
      {b > 0 && (
        <AbsoluteFill style={{ clipPath: `polygon(0 0, ${x + 160}px 0, ${x - 160}px 1920px, 0 1920px)` }}>
          <Plateau zoom={zoom} y={pres * -40}>
            <V001 t0={T.lumiere} de={156} max={205} />
          </Plateau>
          <Geant t={t} fin={T.chaud} couleur={ENCRE} taille={250} haut={185} lignes={[{ m: "LUMIÈRE.", a: 0 }]} />
        </AbsoluteFill>
      )}
      {b > 0 && b < 1 && (
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(255,250,225,0) 0%, rgba(255,248,215,.75) 40%, #fff 50%, rgba(255,248,215,.55) 58%, rgba(255,250,225,0) 100%)", width: 460, left: x - 230, height: 2100, top: -90, transform: "skewX(-9.500deg)" }} />
      )}
    </AbsoluteFill>
  );
};

/* 7 : mouvement */
const Mouvement: React.FC<{ t: number }> = ({ t }) => {
  const f = (t - T.bouger) * FPS;
  let n = f;
  let z = 1.12 - 0.06 * va(t, T.bouger, 0.9);
  let y = 0;
  if (t >= T.fromage) {
    z = 1.75 + 0.12 * va(t, T.fromage, 1.1, Easing.linear);
    y = -600;
  }
  if (t >= T.vapeur) {
    n = 78 + (t - T.vapeur) * FPS;
    z = 1.04 + 0.05 * va(t, T.vapeur, 1.1, Easing.linear);
    y = 0;
  }
  if (t >= T.attendez) {
    z = 1.4 + 0.3 * va(t, T.attendez, 1.8, Easing.linear);
    y = -230;
  }
  const e = va(t, T.bouger - 0.03, 0.22);
  return (
    <AbsoluteFill style={{ transform: `translateX(${(1 - e) * 1080}px)`, background: "#FF5140", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateY(${y}px) scale(${z})`, transformOrigin: "600px 960px" }}>
        <V002 n={n} />
      </AbsoluteFill>
      {t < T.fromage && (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(120,20,8,.55), rgba(120,20,8,0) 28%)" }} />
          <Geant t={t} taille={192} haut={180} lignes={[{ m: "MOUVEMENT.", a: T.bouger + 0.22 }]} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* 9 : trois bandes */
const Bandes: React.FC<{ t: number }> = ({ t }) => {
  const e = va(t, T.envie, 0.45);
  const c = va(t, T.change, 0.4);
  const plein = va(t, T.etCa, 0.42);
  const l1 = (360 - 220 * e - 50 * c) * (1 - plein);
  const l3 = (360 + 80 * e - 60 * c) * (1 - plein);
  const l2 = 1080 - l1 - l3;
  const g = [0, 1, 2].map((i) => (1 - va(t, T.recette, 0.13 + i * 0.05)) * (i % 2 ? 260 : -260) + rebond(t, T.depuis + i * 0.06, 1) * 46);
  const z = 0.98 + 0.05 * va(t, T.recette, 3.8, Easing.linear);
  const bord = 10 * (1 - plein);
  const f = useCurrentFrame() - im(T.recette);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: Math.max(0, l1 - bord), height: 1920, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 1080, height: 1920, left: (l1 - 1080) / 2, top: g[0] * 0.6, transform: "scale(1.12)" }}>
          <Img src={PHOTO} style={{ position: "absolute", width: 1080, height: 1920 }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: l1, top: 0, width: l2, height: 1920, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 1080, height: 1920, left: (l2 - 1080) / 2, transform: `translateY(${g[1] * 0.4}px) scale(1.02)` }}>
          <Plateau zoom={interpolate(plein, [0, 1], [z * 0.86, 1])}>
            {t < T.etCa ? <V001 t0={T.recette} de={24} max={239} /> : <V001 t0={T.imaginaire} de={ECLATE} max={ECLATE} />}
          </Plateau>
        </div>
      </div>
      <div style={{ position: "absolute", right: 0, top: 0, width: Math.max(0, l3 - bord), height: 1920, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 1080, height: 1920, left: (l3 - 1080) / 2 - 90, transform: `translateY(${g[2] * 0.4}px) scale(1.06)` }}>
          <V002 n={60 + f} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
const Imaginaire: React.FC<{ t: number }> = ({ t }) => (
  <Plateau zoom={1 + rebond(t, T.imaginaire, 0.03)}>
    <Calque src="socle-jaune.jpg" />
    <Carres sens={1} t={t - T.imaginaire} />
  </Plateau>
);

/* 10 et 11 : vert */
const Vert: React.FC<{ t: number }> = ({ t }) => {
  const entree = va(t, T.imaginez - 0.06, 0.4, Easing.inOut(Easing.quad));
  const clign = t < T.produit ? 0 : t < T.produit + 0.07 ? 1 : t < T.produit + 0.13 ? 0.25 : 1;
  const fort = va(t, T.existe, 0.5);
  const l = clign * (0.78 + 0.22 * fort);
  const zoom = 1 + 0.05 * va(t, T.imaginez, 1.2) + 0.07 * va(t, T.existe, 0.6) - 0.12 * va(t, T.envoyez, 0.5) + rebond(t, T.leVotre + 0.06, 0.02);
  const pose = va(t, T.envoyez, 0.42, Easing.in(Easing.quad));
  const net = va(t, T.reste, 0.55, Easing.inOut(Easing.quad));
  const r = t - T.ratee;
  const tremble = r > 0 && r < 0.7 ? Math.sin(r * 38) * 4 * (1 - r / 0.7) : 0;
  const pil = va(t, T.whatsapp - 0.05, 0.3);
  const logo = va(t, T.reste + 0.2, 0.42);
  const choc = rebond(t, T.envoyez + 0.42, 0.05);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${entree * 1660}px at 540px 1500px)` }}>
      <Plateau zoom={zoom}>
        <Calque src="socle-vert.jpg" style={{ filter: `brightness(${0.88 + 0.12 * l})` }} />
        {l > 0 && (
          <svg width={1440} height={2560} style={{ position: "absolute", opacity: l }}>
            <defs>
              <linearGradient id="fx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FFE8" stopOpacity=".62" /><stop offset="1" stopColor="#F4FFE8" stopOpacity=".12" /></linearGradient>
              <radialGradient id="fs"><stop offset="0" stopColor="#FBFFF0" stopOpacity=".85" /><stop offset=".7" stopColor="#E9FFD9" stopOpacity=".42" /><stop offset="1" stopColor="#E9FFD9" stopOpacity="0" /></radialGradient>
              <filter id="fl"><feGaussianBlur stdDeviation="16" /></filter>
            </defs>
            <polygon points="610,0 830,0 1230,1700 210,1700" fill="url(#fx)" filter="url(#fl)" />
            <ellipse cx={720} cy={1706} rx={560} ry={98} fill="url(#fs)" />
          </svg>
        )}
      </Plateau>
      {/* poussières dans la lumière */}
      {t > T.existe && t < T.envoyez + 0.4 && Array.from({ length: 16 }, (_, i) => {
        const d = (t - T.existe) * (30 + 50 * random(`v${i}`));
        return <div key={i} style={{ position: "absolute", left: 300 + 480 * random(`px${i}`), top: 1250 - 620 * random(`py${i}`) - d, width: 9, height: 9, borderRadius: 9, background: "#fff", opacity: 0.8 * va(t, T.existe, 0.3) }} />;
      })}
      <Geant t={t} fin={T.envoyez + 0.1} taille={245} haut={180} lignes={[{ m: "LE VÔTRE.", a: T.leVotre }]} />
      {pose > 0 && (
        <div
          style={{
            position: "absolute",
            left: 540 - 215,
            top: 1445 - 590,
            width: 430,
            height: 590,
            background: "#fff",
            borderRadius: 26,
            padding: 18,
            boxSizing: "border-box",
            boxShadow: "0 26px 50px rgba(3,50,18,.42)",
            transformOrigin: "50% 100%",
            transform: `translateY(${(1 - pose) * -1500}px) rotate(${(1 - pose) * 14 - 3 + 3 * net + tremble}deg) scale(${1 + choc * 0.6 + 0.04 * Math.sin(net * Math.PI)}, ${1 - choc})`,
          }}
        >
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 14 }}>
            <Img src={PHOTO} style={{ position: "absolute", width: 484, left: -45, top: -140, filter: `blur(${15 * (1 - net)}px)` }} />
            <Img src={BELLE} style={{ position: "absolute", width: 484, left: -45, top: -140, filter: `blur(${15 * (1 - net)}px)`, opacity: va(t, T.reste + 0.12, 0.35, Easing.linear) }} />
            {net > 0 && net < 1 && <div style={{ position: "absolute", top: -50, height: 800, width: 170, left: -200 + net * 800, background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.9), rgba(255,255,255,0))", transform: "skewX(-12deg)" }} />}
          </div>
        </div>
      )}
      {logo > 0 && (
        <div style={{ position: "absolute", left: 540 - 225, top: 160, width: 450, height: 545, background: "#fff", borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - logo) * -760}px)`, boxShadow: "0 18px 40px rgba(3,50,18,.28)" }}>
          <Logo largeur={374} />
        </div>
      )}
      {pil > 0 && (
        <div style={{ position: "absolute", top: 732, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, background: ENCRE, color: "#fff", borderRadius: 99, padding: "20px 42px", fontFamily: INTER, fontWeight: 800, fontSize: 50, whiteSpace: "nowrap", transform: `scale(${pil + rebond(t, T.whatsapp + 0.2, 0.05)})` }}>
            <IconeMessage taille={52} couleur="#fff" />
            WhatsApp {WHATSAPP}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Musique: React.FC = () => {
  const bloc = (de: number, a: number, depuis: number, entree: number, sortie: number) => {
    const n = im(a) - im(de);
    return (
      <Sequence from={im(de)} durationInFrames={n} layout="none">
        <Audio
          src={staticFile("sons/banque/musiques/ludique.mp3")}
          startFrom={im(depuis)}
          volume={(f) => 0.105 * interpolate(f, [0, entree * FPS, n - sortie * FPS, n], [0, 1, 1, 0], borne)}
        />
      </Sequence>
    );
  };
  return (
    <>
      {bloc(T.onChange, T.fermez, 0, 0.2, 0.06)}
      {bloc(T.recette, G2701_DUREE / FPS, T.recette - T.onChange, 0.04, 0.8)}
    </>
  );
};

/** Grésillement de V002 : discret au plan 7, seul au plan 8. */
const Gresillement: React.FC = () => {
  const n = im(T.recette) - im(T.bouger);
  const k = (T.fermez - T.bouger) * FPS;
  return (
    <Sequence from={im(T.bouger)} durationInFrames={n} layout="none">
      <Audio src={staticFile("g27-01/gresillement.wav")} volume={(f) => interpolate(f, [0, 10, k, k + 45, n - 2, n], [0, 0.13, 0.17, 0.6, 0.72, 0], borne)} />
    </Sequence>
  );
};

export const G2701: React.FC<{ musique: boolean }> = ({ musique }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#F5B93A" }}>
      <Plan de={0} a={T.alors + 0.5}><Jaune t={t} /></Plan>
      <Plan de={T.alors} a={T.regardez + 0.2}><Cobalt t={t} /></Plan>
      <Plan de={T.regardez - 0.2} a={T.onChange + 0.25}>
        <AbsoluteFill style={{ transform: `translateY(${(1 - va(t, T.regardez - 0.2, 0.36)) * 1920}px)` }}><Fil t={t} /></AbsoluteFill>
      </Plan>
      <Plan de={T.onChange - 0.06} a={T.bouger + 0.25}>
        <AbsoluteFill style={{ transform: `translateY(${(1 - va(t, T.onChange - 0.06, 0.28)) * -1920}px)` }}><Lumiere t={t} /></AbsoluteFill>
      </Plan>
      <Plan de={T.bouger - 0.03} a={T.fermez}><Mouvement t={t} /></Plan>
      <Plan de={T.fermez} a={T.recette}>
        <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 40, letterSpacing: 7, color: "#fff", opacity: va(t, T.fermez + 0.35, 0.3) }}>MONTEZ LE SON</div>
        </AbsoluteFill>
      </Plan>
      <Plan de={T.recette} a={T.imaginaire}><Bandes t={t} /></Plan>
      <Plan de={T.imaginaire} a={T.imaginez + 0.45}><Imaginaire t={t} /></Plan>
      <Plan de={T.imaginez - 0.06} a={99}><Vert t={t} /></Plan>

      <SousTitres
        sauf={[
          [0, T.dommage - 0.1],
          [T.ceBurger, T.personne - 0.1],
          [T.fermez - 0.3, T.recette],
          [T.leVotre, T.envoyez - 0.1],
        ]}
      />

      <Audio src={image("voix-mix.wav")} />
      {COUPS.map((c, i) => <Effet key={i} c={c} />)}
      <Gresillement />
      {musique && <Musique />}
    </AbsoluteFill>
  );
};
export { G2701_DUREE };
