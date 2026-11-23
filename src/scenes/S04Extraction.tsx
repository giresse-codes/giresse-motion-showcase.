import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TiltCard} from '../components/Card';
import {IconBag, IconCheck} from '../components/Icons';
import {KineticText} from '../components/KineticText';
import {COMMANDE, MESSAGE, TEXTES} from '../config';
import {clamp, exitStyle, sp} from '../lib/anim';
import {C, F, gray} from '../theme';

// Géométrie (px, repère 1080×1920) — sert à faire voler les segments vers les champs.
const CX = 90;
const CW = 900;
const PAD = 44;
const M_TOP = 440;
const M_FONT = 54;
const M_LH = 70;
const M_HEAD = 72;
const M_TEXT_TOP = M_TOP + PAD + M_HEAD + 30;
const M_H = PAD + M_HEAD + 30 + MESSAGE.lignes.length * M_LH + PAD;
const O_TOP = M_TOP + M_H + 56;
const O_HEAD = 84;
const ROW_H = 104;
const O_ROWS_TOP = O_TOP + PAD + O_HEAD + 20;
const O_H = PAD + O_HEAD + 20 + COMMANDE.champs.length * ROW_H + 24;
const VAL_X = CX + PAD + 290;
const V_FONT = 40;

const HL_START = 14;
const HL_STEP = 8;
const FLY_START = 54;
const FLY_STEP = 7;
const FLY_LEN = 22;

const keyIndex = (cle: number) => MESSAGE.lignes.findIndex((l) => l.some((s) => s.cle === cle));

export const S04Extraction: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const hl = (k: number) => Math.min(1, Math.max(0, sp(frame, HL_START + k * HL_STEP, {damping: 24, stiffness: 200})));
  const fly = (k: number) => interpolate(frame, [FLY_START + k * FLY_STEP, FLY_START + k * FLY_STEP + FLY_LEN], [0, 1], clamp);
  const done = sp(frame, FLY_START + 3 * FLY_STEP + FLY_LEN + 6, {damping: 18, stiffness: 180});

  return (
    <AbsoluteFill style={exitStyle(frame, duration, 10)}>
      <KineticText text={TEXTES.extraction} start={56} fontSize={96} style={{top: 170}} />

      {/* Carte message */}
      <TiltCard delay={0} style={{left: CX, top: M_TOP, width: CW, height: M_H}}>
        <div style={{position: 'absolute', left: PAD, top: PAD, display: 'flex', alignItems: 'center', gap: 20, fontFamily: F.sans}}>
          <div
            style={{
              width: M_HEAD,
              height: M_HEAD,
              borderRadius: 99,
              background: C.gray,
              color: C.off,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 28,
            }}
          >
            BÉ
          </div>
          <div>
            <div style={{fontSize: 34, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em'}}>{MESSAGE.expediteur}</div>
            <div style={{fontSize: 24, fontWeight: 600, color: C.gray}}>{MESSAGE.canal} · maintenant</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: PAD, top: M_TEXT_TOP - M_TOP, fontFamily: F.sans, fontSize: M_FONT, lineHeight: `${M_LH}px`, fontWeight: 700, color: C.ink, letterSpacing: '-0.025em'}}>
          {MESSAGE.lignes.map((ligne, li) => (
            <div key={li} style={{height: M_LH, whiteSpace: 'pre'}}>
              {ligne.map((seg, si) =>
                seg.cle === undefined ? (
                  <span key={si}>{seg.t}</span>
                ) : (
                  <span key={si} style={{position: 'relative', display: 'inline-block'}}>
                    <span
                      style={{
                        position: 'absolute',
                        left: -10,
                        right: -10,
                        top: 6,
                        bottom: 4,
                        borderRadius: 12,
                        background: gray(0.35),
                        transform: `scaleX(${hl(seg.cle)})`,
                        transformOrigin: 'left center',
                      }}
                    />
                    <span style={{position: 'relative'}}>{seg.t}</span>
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </TiltCard>

      {/* Carte « Nouvelle commande » */}
      <TiltCard delay={34} style={{left: CX, top: O_TOP, width: CW, height: O_H}} tilt={[18, 10]}>
        <div style={{position: 'absolute', left: PAD, right: PAD, top: PAD, height: O_HEAD, display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.sans}}>
          <div style={{width: 72, height: 72, borderRadius: 20, background: C.ink, color: C.off, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <IconBag size={38} />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 40, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em'}}>{COMMANDE.titre}</div>
            <div style={{fontSize: 26, fontWeight: 600, color: C.gray}}>{COMMANDE.sousTitre}</div>
          </div>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 99,
              background: C.ink,
              color: C.off,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${Math.max(0, done)})`,
            }}
          >
            <IconCheck size={34} stroke={2.8} />
          </div>
        </div>
        {COMMANDE.champs.map((ch, r) => {
          const landed = interpolate(frame, [FLY_START + r * FLY_STEP + FLY_LEN - 4, FLY_START + r * FLY_STEP + FLY_LEN + 4], [0, 1], clamp);
          return (
            <div
              key={r}
              style={{
                position: 'absolute',
                left: PAD,
                right: PAD,
                top: O_ROWS_TOP - O_TOP + r * ROW_H,
                height: ROW_H,
                borderTop: `2px solid ${gray(0.22)}`,
                display: 'flex',
                alignItems: 'center',
                fontFamily: F.sans,
              }}
            >
              <div style={{width: 290, fontSize: 30, fontWeight: 600, color: C.gray}}>{ch.label}</div>
              <div style={{position: 'relative', flex: 1, height: '100%', display: 'flex', alignItems: 'center'}}>
                <div style={{position: 'absolute', width: 300, height: 18, borderRadius: 9, background: gray(0.22), opacity: 1 - landed}} />
                <div style={{fontSize: V_FONT, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', opacity: landed}}>{ch.valeur}</div>
              </div>
            </div>
          );
        })}
      </TiltCard>

      {/* Segments qui s'envolent */}
      {COMMANDE.champs.map((_, k) => {
        const t = fly(k);
        if (t <= 0 || t >= 1) return null;
        const li = keyIndex(k);
        const seg = MESSAGE.lignes[li].find((s) => s.cle === k)!;
        const x0 = CX + PAD;
        const y0 = M_TEXT_TOP + li * M_LH;
        const s1 = V_FONT / M_FONT;
        const x1 = VAL_X;
        const y1 = O_ROWS_TOP + k * ROW_H + (ROW_H - M_LH * s1) / 2;
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const x = x0 + (x1 - x0) * e + Math.sin(Math.PI * t) * 90;
        const y = y0 + (y1 - y0) * e - Math.sin(Math.PI * t) * 40;
        const s = 1 + (s1 - 1) * e;
        const v = Math.sin(Math.PI * t);
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: x - 10,
              top: y,
              height: M_LH,
              padding: '0 10px',
              borderRadius: 12,
              background: interpolate(e, [0.6, 1], [1, 0], clamp) > 0 ? C.ink : 'transparent',
              color: C.off,
              fontFamily: F.sans,
              fontSize: M_FONT,
              lineHeight: `${M_LH}px`,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              whiteSpace: 'nowrap',
              transform: `scale(${s}) rotate(${v * -4}deg)`,
              transformOrigin: '10px 0',
              filter: `blur(${v * 5}px)`,
              boxShadow: `0 ${20 * v}px ${40 * v}px rgba(17,17,17,0.25)`,
              opacity: interpolate(t, [0, 0.08, 0.85, 1], [0, 1, 1, 0], clamp),
            }}
          >
            {seg.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
