import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { FPS, WHATSAPP } from "../../../config";
import { IconeMessage } from "../../../ui/FinGenesis";
import { Logo } from "../../../ui/Logo";
import { MONTSERRAT } from "../../../ui/polices";
import { borne, Clip, CREME, deux, Eclat, Etiquettes, Fleur, hasard, img, LogoLila, LogoTournant, Oeil, Pouce, PRUNE, Rayons, ressort, ROSE, SAPIN, SousTitres, va } from "./Elements";
import { ABRIL } from "./police";
import { T } from "./temps";

const Plan: React.FC<{ t: number; de: number; a: number; children: React.ReactNode }> = ({ t, de, a, children }) => (t >= de && t < a ? <AbsoluteFill>{children}</AbsoluteFill> : null);

/* ---------- Les deux pubs, côte à côte (plans 1 à 3) ---------- */
/** Pub de droite : des plans courts, toujours en mouvement. */
const PubDroite: React.FC<{ t: number }> = ({ t }) => {
  const f = t * FPS;
  if (t < T.watch) return <Clip src="demi.mp4" n={70 + f * 0.9} max={226} style={{ transform: `scale(${1.02 + 0.03 * t})`, transformOrigin: "50% 40%" }} />;
  if (t < T.salon) return <Clip src="macro.mp4" n={(t - T.watch) * 34} max={149} />;
  if (t < T.left) return <Clip src="demi.mp4" n={226 - (t - T.salon) * 38} max={226} style={{ transform: "scale(1.25)", transformOrigin: "46% 42%" }} />;
  if (t < T.more) return <Clip src="macro.mp4" n={60 + (t - T.left) * 24} max={149} />;
  return <Clip src="demi.mp4" n={20 + (t - T.more) * 26} max={226} style={{ transform: "scale(1.12)", transformOrigin: "50% 42%" }} />;
};
const PubGauche: React.FC<{ t: number; l: number }> = ({ t, l }) => {
  // vitesse de rotation : tranquille, puis absurde, puis elle s'essouffle
  const v = 150 * t + 500 * Math.pow(Math.max(0, Math.min(t, T.and) - T.spins), 1.25);
  const gris = va(t, T.more + 0.3, T.gone - T.more - 0.4, Easing.linear);
  const mort = va(t, T.gone, 0.25);
  const ecrase = va(t, T.onLogo - 0.05, 0.22, Easing.in(Easing.cubic)) - va(t, T.watch - 0.1, 0.35);
  const cy = t < T.watch ? 1200 : 860; // sous le chrono pendant l'accroche
  const larg = 430 + (t > T.left ? 90 * va(t, T.left, 0.5) : 0);
  return (
    <AbsoluteFill style={{ filter: `grayscale(${gris}) brightness(${1 - 0.3 * mort})` }}>
      <Rayons angle={t * 14 * (1 - mort)} a={CREME} b="#FFD9DF" cx={l / 2} cy={cy} />
      <div style={{ position: "absolute", left: l / 2 - larg / 2, top: cy - larg * 0.42, opacity: ecrase > 0.01 ? 0 : 1 }}>
        <LogoTournant largeur={larg} angle={v} />
      </div>
      {Array.from({ length: 26 }, (_, i) => {
        const c = (t * (0.9 + hasard(`v${i}`)) + hasard(`p${i}`)) % 1;
        const fort = t > T.sparkles - 0.1 && t < T.and ? 1 : i < 7 ? 0.8 : 0;
        const o = Math.sin(c * Math.PI) * fort * (1 - gris * 0.9);
        const an = hasard(`a${i}`) * 6.28;
        const r = 190 + 260 * hasard(`r${i}`);
        return <Eclat key={i} x={l / 2 + Math.cos(an) * r * 0.8} y={cy + Math.sin(an) * r * 1.35} r={(t > T.sparkles ? 48 : 30) * (0.5 + hasard(`t${i}`)) * Math.sin(c * Math.PI) + 1} o={o} c={i % 3 ? "#F2B24A" : ROSE} />;
      })}
    </AbsoluteFill>
  );
};

const Puce: React.FC<{ t: number; a: number; b: number; children: React.ReactNode; l: number }> = ({ t, a, b, children, l }) => {
  if (t < a || t > b) return null;
  const k = ressort(t, a, 17, 8);
  const s = va(t, b - 0.14, 0.14, Easing.in(Easing.quad));
  return (
    <div style={{ position: "absolute", left: l - 130, top: 1010, width: 260, height: 260, borderRadius: 72, background: ROSE, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k * (1 - s)}) rotate(${(1 - k) * 40 - 6}deg)`, boxShadow: "0 18px 0 #B50C50" }}>
      {children}
    </div>
  );
};

const Ecrans: React.FC<{ t: number }> = ({ t }) => {
  const f = t * FPS;
  const milieu = 540 + 170 * va(t, T.left - 0.1, 0.45, deux) - 710 * va(t, T.right - 0.05, 0.5, deux);
  const sec = t < 1.1 ? 3 : t < 2.2 ? 2 : 1;
  const ds = t < 1.1 ? t : t < 2.2 ? t - 1.1 : t - 2.2;
  const tombe = va(t, T.onLogo + 0.08, 0.16, Easing.in(Easing.quad));
  const enorme = va(t, T.onLogo - 0.05, 0.22, Easing.in(Easing.cubic));
  const range = va(t, T.watch - 0.12, 0.4);
  const choc = t > T.onLogo + 0.17 ? Math.exp(-(t - T.onLogo - 0.17) * 7) * Math.sin((t - T.onLogo) * 55) * 16 : 0;
  const vues = Math.round(interpolate(t, [T.more, T.more + 0.5, T.gone], [214, 190, 0], borne));
  return (
    <AbsoluteFill style={{ transform: `translate(${choc}px, ${choc * 0.6}px)` }}>
      <AbsoluteFill style={{ left: milieu, width: 1080 - milieu, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: (1080 - milieu - 1080) / 2, width: 1080, height: 1920 }}><PubDroite t={t} /></div>
      </AbsoluteFill>
      <AbsoluteFill style={{ width: Math.max(0, milieu), overflow: "hidden" }}><PubGauche t={t} l={Math.max(milieu, 1)} /></AbsoluteFill>
      <div style={{ position: "absolute", left: milieu - 6, top: 0, width: 12, height: 1920, background: PRUNE }} />

      {/* chrono */}
      {t < T.watch && (
        <div style={{ position: "absolute", left: 540 - 235, top: 860 - 235, width: 470, height: 470, transformOrigin: "50% 100%", transform: `scale(${1 + 0.8 * tombe}, ${1 - 0.97 * tombe})`, opacity: tombe >= 1 ? 0 : 1 }}>
          <svg width={470} height={470} viewBox="-235 -235 470 470">
            <circle r="222" fill={PRUNE} />
            <circle r="196" fill="none" stroke="#5B2A40" strokeWidth="22" />
            <circle r="196" fill="none" stroke={ROSE} strokeWidth="22" strokeLinecap="round" strokeDasharray={1231.500} strokeDashoffset={1231.500 * Math.min(1, t / 3.4)} transform="rotate(-90)" />
          </svg>
          <div style={{ position: "absolute", inset: 0, textAlign: "center", fontFamily: ABRIL, fontSize: 340, lineHeight: "440px", color: CREME, transform: `scale(${1 + 0.35 * Math.exp(-ds * 9) * (t < 0.03 ? 0 : 1)})` }}>{sec}</div>
        </div>
      )}
      {enorme > 0 && t < T.watch + 0.3 && (
        <div style={{ position: "absolute", left: interpolate(range, [0, 1], [interpolate(enorme, [0, 1], [270, 540]), 270]), top: t < T.watch ? interpolate(enorme, [0, 1], [1200, 860]) : 860, transform: `translate(-50%,-50%) scale(${interpolate(range, [0, 1], [interpolate(enorme, [0, 1], [0.45, 1]), 0.45])}) rotate(${-7 * enorme * (1 - range)}deg)` }}>
          <div style={{ width: 960, height: 960, borderRadius: 480, background: CREME, boxShadow: "0 40px 0 #B50C50", display: "flex", alignItems: "center", justifyContent: "center", border: `26px solid ${ROSE}`, boxSizing: "border-box", opacity: 1 - range }}><LogoLila largeur={720} /></div>
        </div>
      )}
      {t < T.onLogo + 0.05 && (
        <div style={{ position: "absolute", top: 172, left: 0, width: 1080, textAlign: "center" }}>
          <div style={{ display: "inline-block", background: ROSE, color: "#fff", fontFamily: ABRIL, fontSize: 122, lineHeight: 1, padding: "14px 40px 26px", transform: "rotate(-2.500deg)" }}>YOUR AD HAS</div>
          <br />
          <div style={{ display: "inline-block", background: PRUNE, color: CREME, fontFamily: ABRIL, fontSize: 148, lineHeight: 1, padding: "14px 40px 30px", marginTop: -12, transform: "rotate(1.500deg)" }}>3 SECONDS.</div>
        </div>
      )}

      {/* deux pubs, même salon, même chanson, même jour */}
      {[0, 1].map((i) => {
        const k = ressort(t, T.two + i * 0.16, 17, 8) * (1 - va(t, T.left - 0.15, 0.2));
        return k > 0.01 && t < T.left + 0.1 ? (
          <div key={i} style={{ position: "absolute", left: 270 + i * 540 - 110, top: 190, width: 220, height: 220, borderRadius: 110, background: i ? PRUNE : CREME, border: `10px solid ${PRUNE}`, boxSizing: "border-box", color: i ? CREME : PRUNE, fontFamily: ABRIL, fontSize: 140, lineHeight: "186px", textAlign: "center", transform: `scale(${k})` }}>{i + 1}</div>
        ) : null;
      })}
      <Puce t={t} a={T.salon} b={T.song - 0.02} l={milieu}><Fleur taille={190} c={CREME} /></Puce>
      <Puce t={t} a={T.song} b={T.day - 0.02} l={milieu}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", height: 160 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 22, borderRadius: 11, background: CREME, height: 50 + 100 * Math.abs(Math.sin(f * 0.23 + i * 1.7)) }} />)}</div>
      </Puce>
      <Puce t={t} a={T.day} b={T.left - 0.1} l={milieu}>
        <div style={{ width: 160, height: 160, borderRadius: 26, background: CREME, overflow: "hidden", textAlign: "center", fontFamily: ABRIL, fontSize: 92, color: PRUNE, lineHeight: "108px" }}><div style={{ height: 42, background: PRUNE }} />28</div>
      </Puce>

      {/* tout le monde s'en va */}
      {t > T.more - 0.1 && t < T.right + 0.2 && Array.from({ length: 64 }, (_, i) => {
        const d = T.more + 0.05 + i * 0.046 + hasard(`d${i}`) * 0.1;
        const p = (t - d) / 0.72;
        if (p < 0 || p > 1) return null;
        const y = interpolate(p, [0, 0.35, 1], [1960, 1250 - 300 * hasard(`h${i}`), -900], { easing: (x) => x });
        const l = 150 + 90 * hasard(`l${i}`);
        return <Pouce key={i} ton={(["a", "c", "b", "d"] as const)[i % 4]} x={70 + (milieu - 140) * hasard(`x${i}`)} y={y} l={l} rot={-14 + 28 * hasard(`o${i}`)} flou={p > 0.35 ? 3 : 0} fondu />;
      })}
      {t > T.more - 0.05 && t < T.right + 0.1 && (
        <div style={{ position: "absolute", left: milieu / 2 - 190, top: 215, width: 380, height: 150, borderRadius: 75, background: PRUNE, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, transform: `scale(${ressort(t, T.more - 0.05) * (1 + 0.18 * Math.exp(-Math.max(0, t - T.gone) * 8) * (t > T.gone ? 1 : 0))})` }}>
          <Oeil taille={92} c={CREME} />
          <span style={{ fontFamily: ABRIL, fontSize: 104, lineHeight: 1, color: vues ? CREME : ROSE, minWidth: 130, paddingBottom: 14 }}>{vues}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 4 et 5 : au miroir ---------- */
const Miroir: React.FC<{ t: number }> = ({ t }) => {
  const f = (t - T.right) * FPS;
  const pres = va(t, T.half, 1.1, deux) - va(t, T.still, 0.001);
  const chuchote = t >= T.still;
  const z = 1.0 + 0.32 * pres + (chuchote ? 0.42 + 0.03 * (t - T.still) : 0) - (t >= T.want ? 0.42 : 0);
  const badge = t < T.noLogo ? 0 : va(t, T.noLogo - 0.05, 0.25);
  const jete = va(t, T.noLogo + 0.36, 0.45, Easing.in(Easing.quad));
  const trait = va(t, T.half + 0.25, 0.45, deux) * (1 - va(t, T.still - 0.2, 0.2));
  const fige = t > T.want + 0.7;
  return (
    <AbsoluteFill style={{ background: CREME, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${z}) translateX(${interpolate(t, [T.right - 0.05, T.right + 0.45], [0, 0], borne)}px)`, transformOrigin: "50% 38%" }}>
        {t < T.want ? <Clip src="demi.mp4" n={f} max={226} /> : <Clip src="tourne.mp4" n={(t - T.want) * FPS * 0.95} max={20} />}
      </AbsoluteFill>
      {chuchote && t < T.want && <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, rgba(46,10,27,0) 38%, rgba(46,10,27,.55) 100%)", opacity: va(t, T.still, 0.4) }} />}
      {badge > 0 && jete < 1 && (
        <div style={{ position: "absolute", left: 720 + jete * 500, top: 200 - jete * 260 + (1 - badge) * -420, transform: `rotate(${jete * 130}deg)`, width: 270, height: 270, borderRadius: 135, background: CREME, border: `10px solid ${ROSE}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}><LogoLila largeur={190} /></div>
      )}
      {trait > 0 && (
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <line x1={540} y1={300} x2={540} y2={300 + 1050 * trait} stroke="#fff" strokeWidth={11} strokeDasharray="4 30" strokeLinecap="round" />
        </svg>
      )}
      {fige && (
        <>
          <AbsoluteFill style={{ border: `26px solid ${ROSE}`, boxSizing: "border-box", opacity: 1 }} />
          <div style={{ position: "absolute", top: 185, left: 0, width: 1080, textAlign: "center", transform: `scale(${1.3 - 0.3 * ressort(t, T.want + 0.7, 20, 11)}) rotate(-3deg)` }}>
            <span style={{ display: "inline-block", background: ROSE, color: "#fff", fontFamily: ABRIL, fontSize: 230, lineHeight: 1, padding: "10px 56px 46px" }}>WAIT…</span>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- 6 : ce qui n'est pas fini ---------- */
const Bascule: React.FC<{ t: number; a: number; sens?: 1 | -1; fond: string; children: React.ReactNode }> = ({ t, a, sens = 1, fond, children }) => {
  const k = va(t, a - 0.06, 0.3);
  return k <= 0 ? null : <AbsoluteFill style={{ background: fond, overflow: "hidden", transform: `translateX(${(1 - k) * 1080 * sens}px)` }}>{children}</AbsoluteFill>;
};
const Tasse: React.FC<{ t: number; y?: number; bascule?: number; chute?: number }> = ({ t, y = 1010, bascule = 0, chute = 0 }) => {
  const a = Math.sin(t * 7.5) * 4.5 + bascule;
  return (
    <>
      <div style={{ position: "absolute", left: -40, top: y, width: 640, height: 64, background: ROSE, borderRadius: 16 }} />
      <div style={{ position: "absolute", left: -40, top: y + 64, width: 560, height: 1000, background: "#D80E60" }} />
      <Img src={img("tasse.png")} style={{ position: "absolute", width: 860, left: 185 + chute * 260, top: y - 660 + 70 + chute * chute * 1500, transformOrigin: "49% 77%", transform: `rotate(${Math.max(0, a) + chute * 130}deg)`, filter: "drop-shadow(0 10px 8px rgba(46,10,27,.25))" }} />
    </>
  );
};
const PasFini: React.FC<{ t: number }> = ({ t }) => {
  const plein = 0.9 * va(t, T.people + 0.02, 0.42) + 0.006 * Math.sin(t * 40);
  const p = t - T.when;
  const cale = T.isnt + 0.42;
  const ans = Math.max(0, Math.min(6, Math.floor((t - T.years) / 0.24)));
  const pous = va(t, T.years, 1.6, Easing.linear);
  return (
    <>
      <Bascule t={t} a={T.people} fond={CREME}>
        <div style={{ position: "absolute", left: 90, top: 800, width: 900, height: 190, borderRadius: 95, border: `16px solid ${PRUNE}`, boxSizing: "border-box", padding: 18 }}>
          <div style={{ width: `${plein * 100}%`, height: "100%", borderRadius: 70, background: `repeating-linear-gradient(115deg, ${ROSE} 0 46px, #FF5A9C 46px 92px)`, backgroundPositionX: t * 130 }} />
        </div>
        <div style={{ position: "absolute", top: 480, width: 1080, textAlign: "center", fontFamily: ABRIL, fontSize: 290, lineHeight: 1, color: PRUNE }}>{Math.round(Math.min(90, plein * 100.700))}%</div>
      </Bascule>
      <Bascule t={t} a={T.when} sens={-1} fond="#FFB3CB">
        <Img src={img("puzzle.png")} style={{ position: "absolute", width: 1240, left: -80, top: 260, transform: `rotate(${-4 + p * 3}deg) scale(${1 + p * 0.05})`, filter: "drop-shadow(0 40px 22px rgba(120,10,60,.35))" }} />
        <Img src={img("puzzle_piece.png")} style={{ position: "absolute", width: 1240, left: -80 + 190 * Math.cos(p * 3.200), top: 260 - 420 + 70 * Math.sin(p * 5), transform: `rotate(${20 + 14 * Math.sin(p * 4)}deg)`, transformOrigin: "61% 55%", filter: "drop-shadow(0 90px 26px rgba(120,10,60,.4))" }} />
      </Bascule>
      <Bascule t={t} a={cale} fond={CREME}><Tasse t={t} /></Bascule>
      <Bascule t={t} a={T.logoFini + 0.25} sens={-1} fond={ROSE}>
        <AbsoluteFill style={{ filter: `grayscale(${pous * 0.75}) brightness(${1 - pous * 0.22})`, background: ROSE }}>
          <div style={{ position: "absolute", left: 180, top: 560, width: 720, height: 720, borderRadius: 360, background: CREME, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${ressort(t, T.logoFini + 0.32, 13, 7)})`, boxShadow: "0 30px 0 #B50C50" }}><LogoLila largeur={520} /></div>
          {/* toiles d'araignée */}
          <svg width={1080} height={1920} style={{ position: "absolute", opacity: pous }} stroke="#fff" strokeWidth={5} fill="none">
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={420} x2={620 * Math.cos(0.32 * i + 0.05)} y2={420 + 620 * Math.sin(0.32 * i + 0.05)} />)}
            {[150, 260, 380, 510].map((r) => <path key={r} d={[0, 1, 2, 3, 4].map((i) => { const a = 0.32 * i + 0.05; const m = a - 0.16; return i ? `Q${r * 0.86 * Math.cos(m)} ${420 + r * 0.86 * Math.sin(m)} ${r * Math.cos(a)} ${420 + r * Math.sin(a)}` : `M${r * Math.cos(a)} ${420 + r * Math.sin(a)}`; }).join(" ")} />)}
          </svg>
          {Array.from({ length: 50 }, (_, i) => <div key={i} style={{ position: "absolute", left: 1080 * hasard(`px${i}`), top: ((hasard(`py${i}`) + t * 0.05) % 1) * 1500, width: 6 + 9 * hasard(`pr${i}`), height: 6 + 9 * hasard(`pr${i}`), borderRadius: 9, background: "#fff", opacity: 0.75 * pous }} />)}
        </AbsoluteFill>
        {t > T.years - 0.05 && (
          <div style={{ position: "absolute", top: 210, left: 0, width: 1080, textAlign: "center", fontFamily: ABRIL, fontSize: 250, lineHeight: 1, color: "#fff", transform: `scaleY(${ans < 6 ? 0.88 + 0.12 * (((t - T.years) / 0.24) % 1) : 1})` }}>{2020 + ans}</div>
        )}
      </Bascule>
    </>
  );
};

/* ---------- 7 : la ligne de montage ---------- */
const LB = 226;
const Bloc: React.FC<{ x: number; y: number; logo?: boolean; n?: number; leve?: number; actif?: number; saut?: number; poussiere?: number }> = ({ x, y, logo, n = 0, leve = 0, actif = 0, saut = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y - saut, width: LB, height: 250, borderRadius: 30, overflow: "hidden", background: logo ? CREME : "#1D6B55", border: `9px solid ${logo ? ROSE : actif ? "#fff" : "#2C8A70"}`, boxSizing: "border-box", transform: `scale(${1 + 0.12 * leve}) rotate(${-5 * leve}deg)`, boxShadow: leve ? `0 ${50 * leve}px 40px rgba(0,20,14,.45)` : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {logo ? <LogoLila largeur={176} /> : <Img src={img(`vignette${n}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
  </div>
);
const Tache: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const k = ressort(t, a, 16, 9);
  return (
    <svg width={820} height={820} viewBox="0 0 820 820" style={{ position: "absolute", transform: `scale(${k})`, transformOrigin: "52% 45%" }}>
      <g fill={CREME}>
        <path d="M420 170 C520 120 610 190 600 270 C690 260 740 350 670 420 C740 500 650 590 560 550 C540 640 420 660 380 580 C290 630 190 570 220 470 C120 450 110 330 210 310 C190 210 310 140 420 170Z" />
        {[[130, 180, 40], [700, 170, 52], [740, 560, 34], [130, 610, 46], [600, 90, 24], [70, 400, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
        {[[300, 560, 34, 210], [430, 600, 26, 150], [560, 540, 30, 260]].map(([x, y, l, h], i) => <rect key={i} x={x - l / 2} y={y} width={l} height={h * va(t, a + 0.08 + i * 0.05, 0.9)} rx={l / 2} />)}
      </g>
      <path d="M300 300 Q350 240 430 250" stroke="#fff" strokeWidth="22" strokeLinecap="round" fill="none" />
    </svg>
  );
};
const Montage: React.FC<{ t: number }> = ({ t }) => {
  const entre = va(t, T.fix - 0.06, 0.4);
  const x0 = 54, pasX = 249, Y = 1130;
  const main = va(t, T.take - 0.15, 0.55, deux);
  const prise = T.prend - 0.05;
  const leve = va(t, prise, 0.2) - va(t, T.end + 0.12, 0.16);
  const voyage = va(t, T.move - 0.05, T.end - T.move + 0.15, deux);
  const part = va(t, T.end + 0.35, 0.5, Easing.in(Easing.quad));
  const xl = x0 + voyage * 3 * pasX;
  const yl = Y - 120 * leve;
  const tSaut = t - T.survive;
  const saut = tSaut > 0 && tSaut < 0.9 ? Math.abs(Math.sin(tSaut * 7)) * 70 * Math.exp(-tSaut * 2) : 0;
  const hx = interpolate(main, [0, 1], [1300, xl + LB / 2]) + part * 500;
  const hy = interpolate(main, [0, 1], [1900, yl + 60]) + part * 1000;
  const ouvert = t >= T.open;
  const etape = t < T.before ? 0 : t < T.mistake ? 1 : t < T.fall ? 2 : 3;
  const debut = [T.open, T.before, T.mistake, T.fall][etape];
  const tete = ouvert ? x0 + (etape ? (etape - 1) * pasX + 40 + 150 * Math.min(1, (t - debut) / 1.1) : 20) : x0 + 20 + ((t - T.fix) * 60) % 940;
  const gris = 1 - va(t, T.end + 0.1, 0.4);
  const ch = va(t, T.toFall + 0.12, 0.6, Easing.linear);
  const gel = ch > 0.25 ? 0.25 : ch;
  return (
    <AbsoluteFill style={{ background: SAPIN, overflow: "hidden", transform: `translateY(${(1 - entre) * 1920}px)` }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(#1D6B55 3px, transparent 3.500px)", backgroundSize: "54px 54px", opacity: 0.7 }} />
      {/* aperçu */}
      <div style={{ position: "absolute", left: 130, top: 175, width: 820, height: 820, borderRadius: 48, overflow: "hidden", background: CREME, border: `12px solid ${CREME}`, boxSizing: "border-box", transform: `scale(${1 + (etape ? 0.03 * Math.exp(-(t - debut) * 9) : 0)})` }}>
        {t < T.end + 0.1 && (
          <AbsoluteFill style={{ filter: `grayscale(${gris}) brightness(${1 - 0.15 * gris})` }}>
            <Rayons angle={t * 12} a={CREME} b="#FFD9DF" cx={398} cy={398} />
            <div style={{ position: "absolute", left: 178, top: 210 }}><LogoTournant largeur={440} angle={t * 170} /></div>
          </AbsoluteFill>
        )}
        {t >= T.end + 0.1 && etape < 2 && <Clip src="demi.mp4" n={40 + (t - T.end) * 26} max={226} style={{ width: 796, height: 1415, top: -190 - 60 * (etape === 1 ? va(t, T.before, 0.3) : 0), transform: `scale(${etape === 1 ? 1.25 : 1.02})` }} />}
        {etape === 2 && (
          <div style={{ transform: `rotate(${-3 * Math.exp(-(t - T.mistake) * 5)}deg)`, position: "absolute", inset: 0 }}>
            <Clip src="macro.mp4" n={50 + (t - T.mistake) * 20} max={149} style={{ width: 860, height: 1529, top: -340, left: -30 }} />
            <Tache t={t} a={T.mistake + 0.12} />
          </div>
        )}
        {etape === 3 && (
          <div style={{ position: "absolute", width: 1080, height: 1920, transform: "scale(.74)", transformOrigin: "0 0", background: "#FFD3DF" }}>
            <Tasse t={t} y={900} bascule={va(t, T.fall, 0.9, deux) * 16} chute={gel} />
          </div>
        )}
      </div>
      <Etiquettes t={t} a={T.before} fin={T.mistake} haut={880} lignes={[{ m: "BEFORE", taille: 150, fond: ROSE, c: "#fff", rot: -2.5 }]} />
      <Etiquettes t={t} a={T.mistake} fin={T.fall} haut={880} lignes={[{ m: "MISTAKE", taille: 150, fond: ROSE, c: "#fff", rot: -2.5 }]} />
      <Etiquettes t={t} a={T.fall} haut={880} lignes={[{ m: "ABOUT TO FALL", taille: 116, fond: ROSE, c: "#fff", rot: -2.5 }]} />
      {/* piste */}
      <div style={{ position: "absolute", left: 30, top: Y - 26, width: 1020, height: 302, borderRadius: 44, background: "#0A352A" }} />
      {[0, 1, 2].map((i) => {
        const g = va(t, T.move + 0.1 + i * 0.14, 0.3, deux);
        return <Bloc key={i} x={x0 + (i + 1 - g) * pasX} y={Y} n={i + 1} actif={etape === i + 1 ? 1 : 0} />;
      })}
      <Bloc x={xl} y={yl} logo leve={leve} saut={saut} />
      <div style={{ position: "absolute", left: tete, top: Y - 62, width: 10, height: 350, borderRadius: 5, background: "#fff" }}><div style={{ position: "absolute", left: -20, top: -14, width: 50, height: 46, borderRadius: 14, background: "#fff" }} /></div>
      {main > 0 && part < 1 && <Img src={img(leve > 0.05 ? "main_fermee.png" : "main_ouverte.png")} style={{ position: "absolute", width: 640, left: hx - 235, top: hy - 60, filter: "drop-shadow(-14px 26px 18px rgba(0,20,14,.5))" }} />}
    </AbsoluteFill>
  );
};

/* ---------- 8 : le même pouce ---------- */
const FilPouce: React.FC<{ t: number }> = ({ t }) => {
  const entre = va(t, T.here - 0.06, 0.35);
  // le fil file, ralentit, s'arrête pile sur la pub
  const p = interpolate(t, [T.here, T.slows, T.stops], [0, 3.05, 4], { ...borne, easing: (x) => x });
  const freine = t < T.slows ? p : 3.05 + 0.95 * va(t, T.slows, T.stops - T.slows, Easing.out(Easing.cubic));
  const H = 1500;
  const y = 210 - (freine - 4) * H;
  const cycle = t < T.slows ? ((t - T.here) / 0.44) % 1 : 0;
  const pose = va(t, T.stops - 0.1, 0.25);
  const py = t < T.slows ? interpolate(cycle, [0, 0.3, 0.8, 1], [1500, 1400, 1030, 1030]) : 1330 - 230 * va(t, T.slows, T.stops - T.slows);
  const px = t < T.slows ? 640 + interpolate(cycle, [0, 0.3, 0.8, 1], [140, 0, 30, 140]) : 650;
  const onde = t > T.stops ? (t - T.stops) / 0.7 : -1;
  const plein = va(t, T.there - 0.02, 0.35, deux);
  const vit = t < T.slows ? 6 : 0;
  return (
    <AbsoluteFill style={{ background: "#FFC4D6", overflow: "hidden", transform: `scale(${0.9 + 0.1 * entre})`, opacity: entre }}>
      <AbsoluteFill style={{ filter: vit ? `blur(${vit}px)` : undefined }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", left: 90, top: y - (4 - i) * H, width: 900, height: H - 70, borderRadius: 60, background: ["#fff", CREME, SAPIN, ROSE][i], display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 420, height: 420, borderRadius: [210, 60, 210, 60][i], background: ["#F3DDE4", "#FFD9B8", "#1D6B55", "#FF5A9C"][i] }} />
          </div>
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 90 * (1 - plein), top: y * (1 - plein), width: 900 + 180 * plein, height: 1430 + 490 * plein, borderRadius: 60 * (1 - plein), overflow: "hidden", filter: vit ? `blur(${vit}px)` : undefined }}>
        <Clip src="tour.mp4" n={0} max={181} style={{ left: -90 * (1 - plein), top: -140 * (1 - plein), transform: `scale(${1.06 - 0.06 * plein})` }} />
      </div>
      {onde > 0 && onde < 1 && <div style={{ position: "absolute", left: px - 330 * onde, top: py + 40 - 330 * onde, width: 660 * onde, height: 660 * onde, borderRadius: 999, border: `${22 * (1 - onde)}px solid #fff`, boxSizing: "border-box", opacity: 1 - onde }} />}
      <Pouce x={px + plein * 500} y={py + plein * 900} l={470 - 26 * pose} rot={-16 + 4 * pose} />
    </AbsoluteFill>
  );
};

/* ---------- 9 et 10 : l'autre moitié ---------- */
const Autre: React.FC<{ t: number }> = ({ t }) => {
  const n = (t - T.there - 0.3) * FPS;
  const lo = ressort(t, T.show + 0.35, 13, 7);
  return (
    <AbsoluteFill>
      <Clip src="tour.mp4" n={n} max={181} />
      {t > T.theOther && Array.from({ length: 16 }, (_, i) => {
        const c = (t - T.theOther) * 0.9 - hasard(`e${i}`) * 1.2;
        const o = c > 0 && c < 1 ? Math.sin(c * Math.PI) : 0;
        return <Eclat key={i} x={150 + 780 * hasard(`ex${i}`)} y={330 + 1000 * hasard(`ey${i}`)} r={14 + 42 * hasard(`er${i}`) * o} o={o} c={i % 2 ? "#fff" : "#FFD27A"} />;
      })}
      {/* éclair au moment exact où l'autre moitié apparaît */}
      {n > 34 && n < 44 && <AbsoluteFill style={{ background: "#fff", opacity: interpolate(n, [34, 36, 44], [0, 0.85, 0], borne) }} />}
      {lo > 0 && <div style={{ position: "absolute", left: 540 - 125, top: 172, width: 250, height: 250, borderRadius: 125, background: CREME, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${lo})`, boxShadow: "0 12px 0 rgba(181,12,80,.9)" }}><LogoLila largeur={180} /></div>}
      <Etiquettes t={t} a={T.read} haut={1090} lignes={[{ m: "NOW THEY", taille: 128, fond: ROSE, c: "#fff", rot: -2.5 }, { m: "READ IT.", taille: 156, fond: PRUNE, c: CREME, rot: 1.5 }]} />
    </AbsoluteFill>
  );
};

/* ---------- 11 : Genesis Studio ---------- */
const Fin: React.FC<{ t: number }> = ({ t }) => {
  const k = va(t, T.send - 0.1, 0.45, deux);
  const lo = ressort(t, T.send + 0.12, 13, 7);
  const pub = ressort(t, T.ad, 13, 7);
  const c = t - T.first;
  const n = c < 0 ? null : c < 0.36 ? 1 : c < 0.72 ? 2 : 3;
  const envoi = va(t, T.whats - 0.18, 0.35, Easing.in(Easing.cubic));
  const wa = ressort(t, T.whats, 15, 8);
  const fixe = Math.min(t, 60.8);
  return (
    <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - k) * 50}% 0 ${(1 - k) * 50}%)`, background: CREME }}>
      <div style={{ position: "absolute", left: 0, top: 900, width: 1080, height: 1020, background: ROSE }} />
      <div style={{ position: "absolute", left: 0, top: 170, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1.1, fixe >= 60.8 ? 1 : lo)})` }}><Logo largeur={490} /></div>
      {envoi < 1 && pub > 0 && (
        <div style={{ position: "absolute", left: 540 - 190, top: 930, width: 380, height: 480, borderRadius: 44, overflow: "hidden", background: CREME, border: `14px solid ${PRUNE}`, boxSizing: "border-box", transform: `translateY(${(1 - pub) * 900 + envoi * 700}px) rotate(${-6 + 6 * pub + envoi * 20}deg) scale(${1 - 0.5 * envoi})` }}>
          <Rayons angle={t * 14} a={CREME} b="#FFD9DF" cx={176} cy={226} />
          {n === null ? <div style={{ position: "absolute", left: 56, top: 120 }}><LogoTournant largeur={240} angle={t * 220} /></div> : (
            <div style={{ position: "absolute", inset: 0, background: PRUNE, textAlign: "center", fontFamily: ABRIL, fontSize: 330, lineHeight: "420px", color: n === 3 ? ROSE : CREME, transform: `scale(${1 + 0.2 * Math.exp(-((c % 0.36) * 12)) * (n < 3 || c < 1.08 ? 1 : 0)})` }}>{n}</div>
          )}
        </div>
      )}
      {wa > 0 && (
        <div style={{ position: "absolute", top: 1080, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
          <div style={{ background: CREME, borderRadius: 60, padding: "40px 58px 46px", textAlign: "center", color: PRUNE, transform: `scale(${fixe >= 60.8 ? 1 : wa})`, boxShadow: "0 20px 0 #B50C50" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 58 }}><IconeMessage taille={66} couleur={ROSE} />WhatsApp</div>
            <div style={{ fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 77, letterSpacing: -1, whiteSpace: "nowrap", marginTop: 8 }}>{WHATSAPP}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const G2702: React.FC<{ musique: boolean }> = ({ musique }) => {
  const t = useCurrentFrame() / FPS;
  const dT = T.right + 0.46;
  return (
    <AbsoluteFill style={{ background: CREME }}>
      <Plan t={t} de={T.right - 0.1} a={T.people + 0.3}><Miroir t={t} /></Plan>
      <Plan t={t} de={0} a={dT}>
        <Ecrans t={t} />
      </Plan>
      <Plan t={t} de={T.people - 0.06} a={T.fix + 0.4}><PasFini t={t} /></Plan>
      <Plan t={t} de={T.fix - 0.06} a={T.here + 0.35}><Montage t={t} /></Plan>
      <Plan t={t} de={T.here - 0.06} a={T.there + 0.36}><FilPouce t={t} /></Plan>
      <Plan t={t} de={T.there + 0.33} a={T.send + 0.4}><Autre t={t} /></Plan>
      <Plan t={t} de={T.send - 0.1} a={99}><Fin t={t} /></Plan>
      <SousTitres t={t} sauf={[[0, T.spent - 0.1], [T.read, T.send - 0.1], [T.whats, 99]]} />
      <Audio src={img(musique ? "mix.wav" : "mix-sans-musique.wav")} />
    </AbsoluteFill>
  );
};
