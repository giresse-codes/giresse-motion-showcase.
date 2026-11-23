import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TiltCard} from '../components/Card';
import {KineticText} from '../components/KineticText';
import {Photo} from '../components/Photo';
import {FACTURE, MESSAGE, PHOTOS, TEXTES, prix} from '../config';
import {clamp, easeOut, exitStyle, sp} from '../lib/anim';
import {C, F, gray} from '../theme';

// 16–21 s (recalé) · Carte facture : vignette, lignes, total qui compte jusqu'à 575 $.
export const S05Facture: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const total = Math.round(interpolate(frame, [54, 84], [0, FACTURE.total], {...clamp, easing: easeOut}));
  const totalIn = sp(frame, 46);

  return (
    <AbsoluteFill style={exitStyle(frame, duration, 10)}>
      <KineticText text={TEXTES.facture} lineStarts={[8, 50]} fontSize={92} style={{top: 165}} />
      <TiltCard delay={2} style={{left: 90, top: 560, width: 900, height: 1010}} tilt={[14, 12]}>
        <div style={{position: 'absolute', inset: 50, fontFamily: F.sans, color: C.ink}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
              <span style={{fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em'}}>{FACTURE.titre}</span>
              <span style={{fontSize: 32, fontWeight: 700, color: C.gray}}>{FACTURE.numero}</span>
            </div>
            <span style={{fontSize: 26, fontWeight: 600, color: C.gray}}>{FACTURE.date}</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 36}}>
            <div style={{width: 170, height: 170, borderRadius: 24, overflow: 'hidden', flex: '0 0 170px'}}>
              <Photo src={PHOTOS.robes} style={{transform: `scale(${1.15 - frame * 0.0008})`}} />
            </div>
            <div>
              <div style={{fontSize: 24, fontWeight: 600, color: C.gray}}>Client</div>
              <div style={{fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em'}}>{FACTURE.client}</div>
              <div style={{fontSize: 24, fontWeight: 600, color: C.gray}}>{MESSAGE.canal} · {FACTURE.date}</div>
            </div>
          </div>
          <div style={{height: 2, background: gray(0.25), margin: '36px 0 8px'}} />
          {FACTURE.lignes.map((l, i) => {
            const p = sp(frame, 18 + i * 8, {damping: 22, stiffness: 170});
            const pc = Math.min(1, Math.max(0, p));
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  height: 112,
                  borderBottom: `2px solid ${gray(0.18)}`,
                  opacity: pc,
                  transform: `translateX(${(1 - p) * 120}px)`,
                  filter: pc < 0.98 ? `blur(${(1 - pc) * 10}px)` : undefined,
                }}
              >
                <div>
                  <div style={{fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em'}}>{l.libelle}</div>
                  <div style={{fontSize: 25, fontWeight: 600, color: C.gray}}>{l.detail}</div>
                </div>
                <div style={{fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em'}}>{prix(l.montant)}</div>
              </div>
            );
          })}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginTop: 34,
              opacity: Math.min(1, Math.max(0, totalIn)),
              transform: `translateY(${(1 - totalIn) * 40}px)`,
            }}
          >
            <div style={{fontSize: 36, fontWeight: 700, color: C.gray, paddingBottom: 22}}>{FACTURE.totalLabel}</div>
            <div style={{fontSize: 128, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
              {prix(total)}
            </div>
          </div>
        </div>
      </TiltCard>
    </AbsoluteFill>
  );
};
