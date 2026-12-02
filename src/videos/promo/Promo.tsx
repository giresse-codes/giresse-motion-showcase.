import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import timing from "../../../videos/genesis-studio-promo/timing.json";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import { CORMORANT, MONTSERRAT } from "../../ui/polices";
import { EASE_IN_OUT, EASE_OUT, prog, s } from "../../ui/temps";
import type { MotVoix } from "../../ui/temps";
import { Ombre, Portable, SiteQuiSeConstruit, Tablette, Telephone } from "./Appareils";
import { C } from "./theme";

/*
 * Vidéo de présentation « Genesis Studio » (anglais), 1080x1920 et 1920x1080.
 * Plans calés sur la voix (whisper + énergie) et sur le beat de minimal-tech
 * (117,5 BPM) ; le drop de la musique tombe sur le logo final (30,30 s).
 */
export const TP = {
  p1: 0,
  p2: 2.71,
  p3: 6.8,
  p4: 10.89,
  p5: 14.97,
  p6: 18.04,
  p7: 21.1,
  p8: 26.21,
  p9: 30.3,
};
export const PROMO_FIGE = s(39.0);
export const PROMO_DUREE = s(39.5);

const r0 = (d: number) => (x: number) => s(x - d);

/** Unité de mise en page commune aux deux formats. */
const useMise = () => {
  const { width: W, height: H } = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  return { W, H, u, pay: W > H };
};

const apparition = (f: number, a: number, d = 12) => {
  const p = prog(f, a, d, EASE_OUT);
  return { opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - p) * 24}px)` } as React.CSSProperties;
};

/** Titre serif, mot par mot. */
const Titre: React.FC<{ mots: { t: string; a: number; italique?: boolean }[]; taille: number; couleur?: string; largeur?: number; align?: "center" | "left" }> = ({ mots, taille, couleur = C.charbon, largeur, align = "center" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: largeur, display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: taille * 0.24, rowGap: 0, lineHeight: 1.08 }}>
      {mots.map((m, i) => {
        const p = prog(f, m.a, 14, EASE_OUT);
        return (
          <span
            key={i}
            style={{
              fontFamily: CORMORANT,
              fontWeight: m.italique ? 500 : 600,
              fontStyle: m.italique ? "italic" : "normal",
              fontSize: taille,
              color: m.italique ? C.taupe : couleur,
              opacity: p,
              filter: `blur(${(1 - p) * 8}px)`,
              transform: `translateY(${(1 - p) * taille * 0.25}px)`,
              display: "inline-block",
            }}
          >
            {m.t}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- 1. Your business deserves to be seen. ---------- */
const Plan1: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p1);
  const lum = prog(f, 0, s(1.9), EASE_IN_OUT);
  const x = interpolate(lum, [0, 1], [-10, 50]);
  const rayon = interpolate(lum, [0, 1], [18, 95]);
  const masque = `radial-gradient(ellipse ${rayon}% ${rayon * 1.6}% at ${x}% 50%, #000 40%, transparent 100%)`;
  return (
    <AbsoluteFill style={{ background: C.charbon, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 45% at ${x}% 50%, rgba(237,235,230,0.16) 0%, rgba(237,235,230,0) 70%)` }} />
      <div style={{ WebkitMaskImage: masque, maskImage: masque, textAlign: "center", width: pay ? 1300 * u : 900 * u }}>
        <div style={{ fontFamily: CORMORANT, fontWeight: 600, fontSize: (pay ? 110 : 112) * u, lineHeight: 1.05, color: C.fond }}>
          Your business deserves
          <br />
          <span style={{ fontStyle: "italic", fontWeight: 500, color: "#CFC8BC" }}>to be seen.</span>
        </div>
        <div style={{ margin: `${36 * u}px auto 0`, width: `${prog(f, r(1.74), 18, EASE_OUT) * 160 * u}px`, height: 2 * u, background: C.taupe }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. In a world full of noise, attention is everything. ---------- */
const FORMES = Array.from({ length: 64 }).map((_, i) => {
  let sd = i * 7919 + 13;
  const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  return { x: r(), y: r(), vx: (r() - 0.5) * 0.012, vy: (r() - 0.5) * 0.012, rot: r() * 360, vr: (r() - 0.5) * 9, t: Math.floor(r() * 4), taille: 18 + r() * 46, c: [C.taupe, "#B9B3A9", C.gris, "#CFCAC2"][Math.floor(r() * 4)], ph: r() * 6 };
});
const Plan2: React.FC = () => {
  const f = useCurrentFrame();
  const { W, H, u, pay } = useMise();
  const r = r0(TP.p2);
  const gel = r(4.4);
  const tf = Math.min(f, gel); // les formes se figent sur « attention »
  const disp = prog(f, r(5.0), 22, EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ background: C.fond, overflow: "hidden" }}>
      {FORMES.map((p, i) => {
        const jit = Math.sin(tf * 0.35 + p.ph) * 12 * u;
        const x = (((p.x + p.vx * tf) % 1) + 1) % 1;
        const y = (((p.y + p.vy * tf) % 1) + 1) % 1;
        const t = p.taille * u;
        const forme: React.CSSProperties =
          p.t === 0
            ? { width: t, height: t, borderRadius: "50%", background: p.c }
            : p.t === 1
              ? { width: t, height: t, borderRadius: t * 0.18, background: p.c }
              : p.t === 2
                ? { width: t * 1.6, height: 3 * u, background: p.c }
                : { width: t, height: t, borderRadius: "50%", border: `${3 * u}px solid ${p.c}` };
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x * W + jit,
              top: y * H + Math.cos(tf * 0.3 + p.ph) * 12 * u,
              transform: `rotate(${p.rot + p.vr * tf}deg) scale(${1 - disp * 0.6})`,
              opacity: (0.75 - (i % 3) * 0.15) * (1 - disp),
              ...forme,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30 * u }}>
        <div style={{ padding: `${20 * u}px ${40 * u}px`, borderRadius: 24 * u, background: `rgba(237,235,230,${0.85 * (1 - disp)})` }}>
          <Titre taille={(pay ? 78 : 76) * u} largeur={pay ? 1300 * u : 900 * u} mots={[{ t: "In", a: r(2.71) }, { t: "a", a: r(2.94) }, { t: "world", a: r(3.06) }, { t: "full", a: r(3.26) }, { t: "of", a: r(3.54) }, { t: "noise,", a: r(3.66), italique: true }]} />
        </div>
        <Titre taille={(pay ? 120 : 112) * u} largeur={pay ? 1500 * u : 940 * u} mots={[{ t: "attention", a: r(4.4) }, { t: "is", a: r(4.8) }, { t: "everything.", a: r(5.2), italique: true }]} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 3. At Genesis Studio, we turn your ideas into motion. (le logo se dessine) ---------- */
const LOGO_L = 1311;
const LOGO_H = 1750;
const Calque: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => (
  <Img src={staticFile(`promo/${n}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", ...style }} />
);
const Plan3: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p3);
  const hLogo = (pay ? 820 : 1060) * u;
  const lLogo = (hLogo * LOGO_L) / LOGO_H;
  const g = prog(f, r(6.9), 30, EASE_IN_OUT);
  const sP = prog(f, r(7.5), 30, EASE_IN_OUT);
  const fusion = prog(f, r(8.55), 10);
  const angle = (1 - g) * 360;
  const masqueG = `conic-gradient(from 50deg at 45% 26%, transparent 0deg, transparent ${angle}deg, #000 ${angle + 0.5}deg)`;
  const pS = sP * 112 - 8;
  const masqueS = `linear-gradient(170deg, #000 0%, #000 ${pS}%, transparent ${pS + 8}%)`;
  const glisse = 1 - prog(f, r(7.0), 40, EASE_OUT);
  const texte = prog(f, r(8.75), 18, EASE_OUT);
  const studio = prog(f, r(9.3), 14, EASE_OUT);
  const losange = prog(f, r(9.62), 12, EASE_OUT);
  const zoom = 1 + f * 0.0006;
  return (
    <AbsoluteFill style={{ background: C.fond, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 45% at 50% 45%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 70%)" }} />
      <div style={{ position: "relative", width: lLogo, height: hLogo, transform: `scale(${zoom})` }}>
        {fusion < 1 && (
          <>
            <Calque n="mono-G" style={{ WebkitMaskImage: masqueG, maskImage: masqueG, transform: `translateX(${-glisse * 50 * u}px)`, opacity: 1 - fusion }} />
            <Calque n="mono-S" style={{ WebkitMaskImage: masqueS, maskImage: masqueS, transform: `translateX(${glisse * 50 * u}px)`, opacity: 1 - fusion }} />
          </>
        )}
        <Calque n="monogramme" style={{ opacity: fusion }} />
        <Calque
          n="texte-genesis"
          style={{
            opacity: texte,
            WebkitMaskImage: `linear-gradient(90deg, #000 ${texte * 110 - 10}%, transparent ${texte * 110}%)`,
            maskImage: `linear-gradient(90deg, #000 ${texte * 110 - 10}%, transparent ${texte * 110}%)`,
            transform: `translateY(${(1 - texte) * 16 * u}px)`,
          }}
        />
        <Calque n="texte-studio" style={{ opacity: studio, transform: `translateY(${(1 - studio) * 12 * u}px)` }} />
        <Calque n="losange" style={{ opacity: losange, transform: `scale(${0.9 + 0.1 * losange})`, transformOrigin: "50% 94%" }} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. Eye-catching promo videos that make people stop scrolling. ---------- */
const Publication: React.FC<{ k: number; i: number }> = ({ k, i }) => (
  <div style={{ padding: `${12 * k}px ${12 * k}px ${18 * k}px` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 * k }}>
      <div style={{ width: 26 * k, height: 26 * k, borderRadius: "50%", background: ["#C9C2B6", "#B9B3A9", "#D6D0C6"][i % 3] }} />
      <div style={{ width: 90 * k, height: 7 * k, borderRadius: 4 * k, background: "#CFCAC2" }} />
    </div>
    <div style={{ marginTop: 10 * k, height: 230 * k, borderRadius: 12 * k, background: [`linear-gradient(150deg,#D9D4CB,#BDB6AA)`, `linear-gradient(150deg,#E2DED7,#C9C2B6)`, `linear-gradient(150deg,#CFC9BF,#A9A296)`][i % 3] }} />
    <div style={{ marginTop: 10 * k, width: "70%", height: 6 * k, borderRadius: 3 * k, background: "#DAD6CF" }} />
  </div>
);
const CarteVideo: React.FC<{ k: number; f: number; arret: number }> = ({ k, f, arret }) => {
  const t = Math.max(0, f - arret + 20);
  const coeur = prog(f, arret + 4, 10, EASE_OUT);
  return (
    <div style={{ padding: `${12 * k}px ${12 * k}px ${18 * k}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 * k, fontFamily: MONTSERRAT, fontSize: 11 * k, fontWeight: 600, color: C.charbon }}>
        <div style={{ width: 26 * k, height: 26 * k, borderRadius: "50%", background: C.charbon, color: C.fond, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: CORMORANT, fontSize: 15 * k }}>M</div>
        Maison Ama <span style={{ color: C.taupe, fontWeight: 500 }}>· Sponsored</span>
      </div>
      <div style={{ position: "relative", marginTop: 10 * k, height: 330 * k, borderRadius: 12 * k, background: `radial-gradient(ellipse at 50% 40%, #3a3a3e 0%, ${C.charbon} 70%)`, overflow: "hidden" }}>
        {[0, 1, 2].map((j) => (
          <div key={j} style={{ position: "absolute", left: "50%", top: "42%", width: (70 + j * 46) * k, height: (70 + j * 46) * k, border: `${1.5 * k}px solid rgba(158,151,140,${0.8 - j * 0.22})`, borderRadius: 18 * k, transform: `translate(-50%,-50%) rotate(${t * (1.4 - j * 0.4) + j * 15}deg)` }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 44 * k, textAlign: "center", fontFamily: CORMORANT, fontStyle: "italic", fontSize: 30 * k, color: C.fond }}>New collection</div>
        <div style={{ position: "absolute", left: 14 * k, right: 14 * k, bottom: 16 * k, height: 3 * k, borderRadius: 2 * k, background: "rgba(237,235,230,0.25)" }}>
          <div style={{ width: `${((t % 120) / 120) * 100}%`, height: "100%", borderRadius: 2 * k, background: C.fond }} />
        </div>
        <svg width={44 * k} height={44 * k} viewBox="0 0 24 24" style={{ position: "absolute", right: 14 * k, top: 14 * k, opacity: coeur, transform: `scale(${0.5 + 0.5 * coeur})` }}>
          <path d="M12 21s-7.5-4.7-9.5-9.6C1.1 7.9 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.8 3.4 4.4 6.9C19.5 16.3 12 21 12 21z" fill={C.fond} />
        </svg>
      </div>
    </div>
  );
};
const Plan4: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p4);
  const l = (pay ? 400 : 560) * u;
  const k = l / 400;
  const arret = r(13.42);
  // défilement rapide qui ralentit et s'arrête pile sur la carte vidéo
  const cible = 6 * 290 * k;
  const dy = interpolate(f, [r(11.0), arret], [0, cible], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const vitesse = Math.abs(interpolate(f + 1, [r(11.0), arret], [0, cible], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) }) - dy);
  const entree = prog(f, 0, 16, EASE_OUT);
  const tel = (
    <div style={{ transform: `translateY(${(1 - entree) * 60 * u}px)`, opacity: entree }}>
      <Telephone l={l}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44 * k, background: "#FAF9F7", zIndex: 2 }} />
        <div style={{ transform: `translateY(${-dy + 40 * k}px)`, filter: `blur(${Math.min(6, vitesse * 0.12)}px)` }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ height: 290 * k, overflow: "hidden" }}>
              <Publication k={k} i={i} />
            </div>
          ))}
          <CarteVideo k={k} f={f} arret={arret} />
          <Publication k={k} i={7} />
        </div>
      </Telephone>
    </div>
  );
  const titre = (
    <Titre
      taille={(pay ? 92 : 84) * u}
      largeur={pay ? 760 * u : 940 * u}
      align={pay ? "left" : "center"}
      mots={[
        { t: "Promo", a: r(11.72) },
        { t: "videos", a: r(12.06) },
        { t: "that", a: r(12.48) },
        { t: "stop", a: r(13.42), italique: true },
        { t: "the", a: r(13.6) },
        { t: "scroll.", a: r(13.82), italique: true },
      ]}
    />
  );
  return (
    <AbsoluteFill style={{ background: C.fond }}>
      {pay ? (
        <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 120 * u, paddingBottom: 90 * u }}>
          {titre}
          {tel}
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 170 * u, gap: 50 * u }}>
          {titre}
          {tel}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 5. Modern websites that look great on every screen. ---------- */
const Plan5: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p5);
  const d0 = r(15.15);
  const app = (i: number) => apparition(f, i * 4, 16);
  const titre = (
    <Titre
      taille={(pay ? 80 : 84) * u}
      largeur={pay ? 1500 * u : 940 * u}
      mots={[
        { t: "Modern", a: r(15.1) },
        { t: "websites,", a: r(15.38), italique: true },
        { t: "every", a: r(16.88) },
        { t: "screen.", a: r(17.22) },
      ]}
    />
  );
  if (pay) {
    return (
      <AbsoluteFill style={{ background: C.fond, alignItems: "center", paddingTop: 90 * u, gap: 60 * u }}>
        {titre}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 50 * u }}>
          <div style={app(1)}>
            <Tablette l={300 * u}>
              <SiteQuiSeConstruit f={f} d={d0 + 6} k={1.25 * u} colonnes={2} />
            </Tablette>
          </div>
          <div style={app(0)}>
            <Portable l={860 * u}>
              <SiteQuiSeConstruit f={f} d={d0} k={1.9 * u} />
            </Portable>
          </div>
          <div style={app(2)}>
            <Telephone l={180 * u}>
              <div style={{ position: "absolute", inset: 0, paddingTop: 22 * u }}>
                <SiteQuiSeConstruit f={f} d={d0 + 12} k={0.62 * u} compact />
              </div>
            </Telephone>
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: C.fond, alignItems: "center", paddingTop: 200 * u }}>
      {titre}
      <div style={{ position: "relative", width: 960 * u, height: 1200 * u, marginTop: 70 * u }}>
        <div style={{ position: "absolute", left: 30 * u, top: 0, ...app(0) }}>
          <Portable l={900 * u}>
            <SiteQuiSeConstruit f={f} d={d0} k={2.0 * u} />
          </Portable>
        </div>
        <div style={{ position: "absolute", left: 60 * u, top: 560 * u, ...app(1) }}>
          <Tablette l={380 * u}>
            <SiteQuiSeConstruit f={f} d={d0 + 6} k={1.55 * u} colonnes={2} />
          </Tablette>
        </div>
        <div style={{ position: "absolute", left: 560 * u, top: 640 * u, ...app(2) }}>
          <Telephone l={230 * u}>
            <div style={{ position: "absolute", inset: 0, paddingTop: 26 * u }}>
              <SiteQuiSeConstruit f={f} d={d0 + 12} k={0.8 * u} compact />
            </div>
          </Telephone>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Custom apps built around your business. ---------- */
const Icone: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  const st = { fill: "none", stroke: C.charbon, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const d = [
    <path key="a" d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2" {...st} />,
    <path key="b" d="M4 5h16v11H9l-5 4V5z" {...st} />,
    <path key="c" d="M3 10h18M7 3v4M17 3v4M4 6h16v14H4z" {...st} />,
    <path key="d" d="M4 20V4M4 20h16M7 15l4-4 3 3 5-6" {...st} />,
  ][n % 4];
  return (
    <svg width={24 * k} height={24 * k} viewBox="0 0 24 24">
      {d}
    </svg>
  );
};
const Plan6: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p6);
  const l = (pay ? 400 : 560) * u;
  const k = l / 400;
  const a = (x: number, d = 10) => prog(f, x, d, EASE_OUT);
  const entree = a(0, 16);
  const tel = (
    <div style={{ opacity: entree, transform: `translateY(${(1 - entree) * 60 * u}px)` }}>
      <Telephone l={l}>
        <div style={{ position: "absolute", inset: 0, padding: `${52 * k}px ${18 * k}px`, fontFamily: MONTSERRAT, color: C.charbon }}>
          <div style={{ opacity: a(4), transform: `translateY(${(1 - a(4)) * 12 * k}px)` }}>
            <div style={{ fontSize: 12 * k, color: C.taupe, fontWeight: 600 }}>Good morning</div>
            <div style={{ fontFamily: CORMORANT, fontWeight: 600, fontSize: 30 * k, lineHeight: 1.1 }}>Maison Ama</div>
          </div>
          <div style={{ marginTop: 14 * k, height: 38 * k, borderRadius: 12 * k, background: "#EFEDE9", opacity: a(8), transform: `scaleX(${0.6 + 0.4 * a(8)})`, transformOrigin: "left" }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 * k }}>
            {["Shop", "Chat", "Book", "Stats"].map((lb, i) => {
              const p = a(r(18.3) + i * 3, 9);
              return (
                <div key={i} style={{ textAlign: "center", transform: `scale(${0.4 + 0.6 * p})`, opacity: p }}>
                  <div style={{ width: 58 * k, height: 58 * k, borderRadius: 18 * k, background: "#F1EEE9", border: `1px solid #E2DED7`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icone n={i} k={k} />
                  </div>
                  <div style={{ fontSize: 10 * k, marginTop: 6 * k, fontWeight: 600 }}>{lb}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 10 * k, marginTop: 18 * k }}>
            {[0, 1].map((i) => {
              const p = a(r(18.7) + i * 4, 9);
              return (
                <div key={i} style={{ flex: 1, height: 40 * k, borderRadius: 20 * k, background: i === 0 ? C.charbon : "transparent", border: `1.5px solid ${C.charbon}`, color: i === 0 ? C.fond : C.charbon, fontSize: 12 * k, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * 14 * k}px)` }}>
                  {i === 0 ? "New order" : "Book a slot"}
                </div>
              );
            })}
          </div>
          {[0, 1, 2].map((i) => {
            const p = a(r(19.1) + i * 4, 12);
            return (
              <div key={i} style={{ marginTop: 12 * k, height: 74 * k, borderRadius: 16 * k, background: "#fff", boxShadow: "0 6px 16px rgba(44,44,47,0.08)", display: "flex", alignItems: "center", gap: 12 * k, padding: `0 ${12 * k}px`, transform: `translateX(${(1 - p) * 220 * k}px)`, opacity: p }}>
                <div style={{ width: 50 * k, height: 50 * k, borderRadius: 12 * k, background: [`linear-gradient(150deg,#D9D4CB,#BDB6AA)`, `linear-gradient(150deg,#CFC9BF,#A9A296)`, `linear-gradient(150deg,#E2DED7,#C9C2B6)`][i] }} />
                <div style={{ flex: 1 }}>
                  <div style={{ width: "70%", height: 8 * k, borderRadius: 4 * k, background: C.charbon }} />
                  <div style={{ width: "45%", height: 6 * k, borderRadius: 3 * k, background: "#CFCAC2", marginTop: 7 * k }} />
                </div>
                <div style={{ fontSize: 12 * k, fontWeight: 700, color: C.taupe }}>{["12:30", "Paid", "+18%"][i]}</div>
              </div>
            );
          })}
        </div>
      </Telephone>
    </div>
  );
  const titre = (
    <Titre
      taille={(pay ? 92 : 84) * u}
      largeur={pay ? 760 * u : 940 * u}
      align={pay ? "left" : "center"}
      mots={[
        { t: "Custom", a: r(18.08) },
        { t: "apps,", a: r(18.32), italique: true },
        { t: "built", a: r(18.7) },
        { t: "around", a: r(19.1) },
        { t: "you.", a: r(19.56) },
      ]}
    />
  );
  return (
    <AbsoluteFill style={{ background: C.fond }}>
      {pay ? (
        <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 120 * u, paddingBottom: 90 * u }}>
          {titre}
          {tel}
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 170 * u, gap: 50 * u }}>
          {titre}
          {tel}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 7. From concept to delivery, every detail is crafted with care. ---------- */
const IconeEtape: React.FC<{ n: number; t: number }> = ({ n, t }) => {
  const st = { fill: "none", stroke: C.fond, strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={t} height={t} viewBox="0 0 24 24">
      {n === 0 && <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" {...st} />}
      {n === 1 && <path d="M3 21l3.5-1 11-11-2.5-2.5-11 11L3 21zM14 6.5l2.5 2.5M17 4l3 3" {...st} />}
      {n === 2 && <path d="M4 4h16v16H4zM10 9l5 3-5 3V9z" {...st} />}
      {n === 3 && <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" {...st} />}
    </svg>
  );
};
const Plan7: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p7);
  const etapes = ["Idea", "Design", "Animation", "Delivery"];
  const t0 = [r(21.3), r(22.1), r(22.9), r(23.7)];
  const ligne = prog(f, r(21.2), r(24.0) - r(21.2), EASE_IN_OUT);
  const rond = 120 * u;
  const titre = (
    <Titre
      taille={(pay ? 76 : 80) * u}
      largeur={pay ? 1500 * u : 940 * u}
      mots={[
        { t: "Every", a: r(23.06) },
        { t: "detail,", a: r(23.36) },
        { t: "crafted", a: r(24.24), italique: true },
        { t: "with", a: r(24.64), italique: true },
        { t: "care.", a: r(25.06), italique: true },
      ]}
    />
  );
  const noeud = (i: number) => {
    const p = prog(f, t0[i], 12, EASE_OUT);
    return (
      <div key={i} style={{ display: "flex", flexDirection: pay ? "column" : "row", alignItems: "center", gap: 28 * u, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
        <div style={{ width: rond, height: rond, borderRadius: "50%", background: i === 3 ? C.charbon : C.taupe, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: Ombre }}>
          <IconeEtape n={i} t={54 * u} />
        </div>
        <div style={{ textAlign: pay ? "center" : "left" }}>
          <div style={{ fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 22 * u, letterSpacing: 4 * u, color: C.taupe }}>0{i + 1}</div>
          <div style={{ fontFamily: CORMORANT, fontWeight: 600, fontSize: 60 * u, color: C.charbon, lineHeight: 1 }}>{etapes[i]}</div>
        </div>
      </div>
    );
  };
  if (pay) {
    return (
      <AbsoluteFill style={{ background: C.fond, alignItems: "center", justifyContent: "center", gap: 90 * u }}>
        <div style={{ position: "relative", width: 1500 * u, display: "flex", justifyContent: "space-between" }}>
          <div style={{ position: "absolute", left: 120 * u, top: rond / 2, width: (1500 - 240) * u * ligne, height: 2 * u, background: C.taupe }} />
          {etapes.map((_, i) => (
            <div key={i} style={{ width: 300 * u, display: "flex", justifyContent: "center" }}>
              {noeud(i)}
            </div>
          ))}
        </div>
        {titre}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: C.fond, alignItems: "center", paddingTop: 260 * u, gap: 90 * u }}>
      <div style={{ position: "relative", height: 1000 * u, width: 640 * u, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ position: "absolute", left: rond / 2, top: rond / 2, width: 2 * u, height: (1000 * u - rond) * ligne, background: C.taupe }} />
        {etapes.map((_, i) => noeud(i))}
      </div>
      {titre}
    </AbsoluteFill>
  );
};

/* ---------- 8. Fast delivery. Clear communication. Real results. ---------- */
const IconeAtout: React.FC<{ n: number; t: number }> = ({ n, t }) => {
  const st = { fill: "none", stroke: C.taupe, strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={t} height={t} viewBox="0 0 24 24">
      {n === 0 && <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" {...st} />}
      {n === 1 && <path d="M4 5h16v11H9l-5 4V5zM8 9.5h8M8 12.5h5" {...st} />}
      {n === 2 && <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" {...st} />}
    </svg>
  );
};
const Plan8: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const r = r0(TP.p8);
  const items: [string, string, number][] = [
    ["Fast", "delivery.", r(26.3)],
    ["Clear", "communication.", r(27.45)],
    ["Real", "results.", r(28.88)],
  ];
  return (
    <AbsoluteFill style={{ background: C.fond, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: pay ? "row" : "column", gap: (pay ? 110 : 110) * u, alignItems: "center" }}>
        {items.map(([a, b, t], i) => {
          const p = prog(f, t, 14, EASE_OUT);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 * u, opacity: p, filter: `blur(${(1 - p) * 8}px)`, transform: `translateY(${(1 - p) * 30 * u}px)` }}>
              <div style={{ width: 150 * u, height: 150 * u, borderRadius: "50%", border: `${2 * u}px solid ${C.taupe}`, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.45)" }}>
                <IconeAtout n={i} t={70 * u} />
              </div>
              <div style={{ fontFamily: CORMORANT, fontSize: 84 * u, lineHeight: 1, color: C.charbon, textAlign: "center" }}>
                <span style={{ fontWeight: 600 }}>{a} </span>
                <span style={{ fontStyle: "italic", fontWeight: 500, color: C.gris }}>{b}</span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 9. Logo final + baseline ---------- */
const Plan9: React.FC = () => {
  const f = Math.min(useCurrentFrame(), PROMO_FIGE - s(TP.p9));
  const { u, pay } = useMise();
  const r = r0(TP.p9);
  const logo = prog(f, 0, 22, EASE_OUT);
  const ligne1 = prog(f, r(31.96), 16, EASE_OUT);
  const ligne2 = prog(f, r(35.2), 16, EASE_OUT);
  const hLogo = (pay ? 560 : 820) * u;
  return (
    <AbsoluteFill style={{ background: C.fond, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 45% at 50% 42%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 70%)" }} />
      <div style={{ position: "relative", width: (hLogo * LOGO_L) / LOGO_H, height: hLogo, opacity: logo, transform: `scale(${0.94 + 0.06 * logo})`, filter: `blur(${(1 - logo) * 10}px)` }}>
        <Img src={staticFile("promo/logo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "relative", marginTop: 60 * u, textAlign: "center" }}>
        <div style={{ ...apparition(f, r(31.96), 16), fontFamily: MONTSERRAT, fontWeight: 500, fontSize: (pay ? 30 : 31) * u, letterSpacing: 7 * u, color: C.gris, textTransform: "uppercase", opacity: ligne1 }}>
          Motion design · Web & app development
        </div>
        <div style={{ ...apparition(f, r(35.2), 16), marginTop: 26 * u, fontFamily: CORMORANT, fontStyle: "italic", fontWeight: 500, fontSize: (pay ? 64 : 66) * u, color: C.charbon, opacity: ligne2 }}>
          Let's bring your project to life.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Sous-titres (anglais, sans-serif) ---------- */
const SOUS_TITRES: [number, number, string][] = [
  [0.0, 2.45, "Your business deserves to be seen."],
  [2.68, 4.35, "In a world full of noise,"],
  [4.4, 6.35, "attention is everything."],
  [6.92, 8.3, "At Genesis Studio,"],
  [8.36, 10.55, "we turn your ideas into motion."],
  [11.08, 12.45, "Eye-catching promo videos"],
  [12.48, 14.65, "that make people stop scrolling."],
  [15.1, 16.6, "Modern websites that look great"],
  [16.66, 17.98, "on every screen."],
  [18.08, 20.85, "Custom apps built around your business."],
  [21.18, 23.0, "From concept to delivery,"],
  [23.06, 25.65, "every detail is crafted with care."],
  [26.3, 27.35, "Fast delivery."],
  [27.45, 28.8, "Clear communication."],
  [28.88, 30.0, "Real results."],
  [30.46, 31.7, "Genesis Studio."],
  [31.96, 34.7, "Motion design, web and app development."],
  [35.2, 37.2, "Let's bring your project to life."],
];
const SousTitres: React.FC = () => {
  const f = useCurrentFrame();
  const { u, pay } = useMise();
  const t = f / 30;
  const st = SOUS_TITRES.find(([a, b]) => t >= a - 0.05 && t <= b + 0.1);
  if (!st) return null;
  const [a, b, txt] = st;
  const op = Math.min(interpolate(t, [a - 0.05, a + 0.1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(t, [b - 0.05, b + 0.1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sombre = t < TP.p2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: (pay ? 60 : 165) * u, display: "flex", justifyContent: "center", opacity: op }}>
      <div
        style={{
          maxWidth: (pay ? 1500 : 940) * u,
          padding: `${12 * u}px ${26 * u}px`,
          borderRadius: 14 * u,
          background: sombre ? "rgba(237,235,230,0.12)" : "rgba(44,44,47,0.82)",
          color: C.fond,
          fontFamily: MONTSERRAT,
          fontWeight: 500,
          fontSize: (pay ? 34 : 38) * u,
          lineHeight: 1.3,
          textAlign: "center",
        }}
      >
        {txt}
      </div>
    </div>
  );
};

/* ---------- Son ---------- */
const PROMO_COUPS: Coup[] = [
  { t: 0.2, e: "whoosh-lent", v: 0.35, quoi: "la lumière glisse et révèle le texte" },
  { t: 2.71, e: "whoosh-rapide", v: 0.45, quoi: "coupe : formes en désordre" },
  { t: 4.4, e: "clic", v: 0.45, quoi: "les formes se figent" },
  { t: 6.8, e: "whoosh-rapide", v: 0.45, quoi: "coupe : le logo se dessine" },
  { t: 8.55, e: "scintillement", v: 0.4, quoi: "le G et le S s'entrelacent" },
  { t: 8.8, e: "swoosh-texte", v: 0.4, quoi: "GENESIS STUDIO apparaît" },
  { t: 10.89, e: "whoosh-rapide", v: 0.45, quoi: "coupe : fil social" },
  { t: 13.42, e: "pop", v: 0.45, quoi: "le défilement s'arrête sur la vidéo" },
  { t: 14.97, e: "whoosh-rapide", v: 0.45, quoi: "coupe : ordinateur, tablette, téléphone" },
  { t: 15.2, e: "pop", v: 0.35, quoi: "les blocs du site se posent" },
  { t: 18.04, e: "whoosh-rapide", v: 0.45, quoi: "coupe : appli qui s'assemble" },
  { t: 18.35, e: "pop", v: 0.35, quoi: "icônes" },
  { t: 19.15, e: "pop", v: 0.35, quoi: "cartes qui glissent" },
  { t: 21.1, e: "whoosh-rapide", v: 0.45, quoi: "coupe : frise en 4 étapes" },
  { t: 23.7, e: "succes", v: 0.4, quoi: "étape « Delivery »" },
  { t: 26.21, e: "whoosh-rapide", v: 0.45, quoi: "coupe : trois atouts" },
  { t: 26.3, e: "pop", v: 0.4, quoi: "Fast delivery" },
  { t: 27.45, e: "pop", v: 0.4, quoi: "Clear communication" },
  { t: 28.88, e: "pop", v: 0.4, quoi: "Real results" },
  { t: 30.3, e: "riser", v: 0.4, duree: 3.0, quoi: "montée vers le logo" },
  { t: 30.3, e: "impact", v: 0.45, quoi: "logo final (drop de la musique)" },
];
export const PROMO_MUSIQUE_DEPUIS = 32.3; // drop de minimal-tech (62,6 s) sur le logo (30,30 s)

const SonsPromo: React.FC = () => (
  <>
    <Audio src={staticFile("videos/genesis-studio-promo/voiceover.mp3")} volume={1} />
    <Musique fichier="minimal-tech.mp3" depuis={PROMO_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={PROMO_DUREE / 30} haut={0.26} bas={0.12} />
    {PROMO_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);

const PLANS: [number, number, React.FC][] = [
  [TP.p1, TP.p2, Plan1],
  [TP.p2, TP.p3, Plan2],
  [TP.p3, TP.p4, Plan3],
  [TP.p4, TP.p5, Plan4],
  [TP.p5, TP.p6, Plan5],
  [TP.p6, TP.p7, Plan6],
  [TP.p7, TP.p8, Plan7],
  [TP.p8, TP.p9, Plan8],
];

export const PromoGenesis: React.FC = () => (
  <AbsoluteFill style={{ background: C.fond }}>
    {PLANS.map(([a, b, P], i) => (
      <Sequence key={i} from={s(a)} durationInFrames={s(b) - s(a)}>
        <P />
      </Sequence>
    ))}
    <Sequence from={s(TP.p9)}>
      <Plan9 />
    </Sequence>
    <SousTitres />
    <SonsPromo />
  </AbsoluteFill>
);
