import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {IconCheck, IconLock} from '../components/Icons';
import {IPhone, PT_H} from '../components/IPhone';
import {Photo} from '../components/Photo';
import {Pill} from '../components/Pill';
import {FACTURE, PAIEMENT, PHOTOS, prix} from '../config';
import {clamp, ease, easeIn, easeOut, exitStyle, sp} from '../lib/anim';
import {C, F, gray, ink, off} from '../theme';

const T_SWITCH = 58; // photo → iPhone
const T_PRESS = 90; // le doigt appuie (« 575 dollars »)
const T_PAID = 134;
const T_PILL = 140; // « Reçu »

const PayScreen: React.FC<{frame: number}> = ({frame}) => {
  const press = interpolate(frame, [T_PRESS, T_PRESS + 5, T_PRESS + 11], [0, 1, 0], clamp);
  const processing = frame >= T_PRESS + 8 && frame < T_PAID;
  const paid = frame >= T_PAID;
  const paidP = Math.min(1, Math.max(0, sp(frame, T_PAID, {damping: 16, stiffness: 200})));
  const BTN_Y = PT_H - 150;

  // doigt
  const fIn = interpolate(frame, [T_PRESS - 16, T_PRESS], [0, 1], {...clamp, easing: easeOut});
  const fOut = interpolate(frame, [T_PRESS + 14, T_PRESS + 24], [0, 1], clamp);
  const fx = 195 + (1 - fIn) * 120;
  const fy = BTN_Y + 29 + (1 - fIn) * 160;
  const ripple = interpolate(frame, [T_PRESS + 3, T_PRESS + 20], [0, 1], clamp);

  return (
    <div style={{position: 'absolute', inset: 0, background: C.off, fontFamily: F.sans, color: C.ink}}>
      <div style={{position: 'absolute', top: 72, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: 58, height: 58, borderRadius: 99, background: C.ink, color: C.off, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20}}>
          BÉ
        </div>
        <div style={{fontSize: 19, fontWeight: 800, marginTop: 10, letterSpacing: '-0.02em'}}>{PAIEMENT.marchand}</div>
        <div style={{fontSize: 14, fontWeight: 600, color: C.gray, marginTop: 2}}>{PAIEMENT.reference}</div>
        <div style={{fontSize: 74, fontWeight: 800, letterSpacing: '-0.05em', marginTop: 22, lineHeight: 1}}>{prix(PAIEMENT.montant)}</div>
      </div>
      <div style={{position: 'absolute', top: 330, left: 18, right: 18, background: C.card, borderRadius: 18, padding: '6px 16px'}}>
        {FACTURE.lignes.map((l, i) => (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: i ? `1px solid ${gray(0.2)}` : undefined, fontSize: 15}}>
            <span style={{fontWeight: 600}}>{l.libelle}</span>
            <span style={{fontWeight: 800}}>{prix(l.montant)}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 492, left: 18, right: 18, background: C.card, borderRadius: 18, padding: '6px 16px'}}>
        {PAIEMENT.infos.map((l, i) => (
          <div key={i} style={{padding: '11px 0', borderTop: i ? `1px solid ${gray(0.2)}` : undefined}}>
            <div style={{fontSize: 13, fontWeight: 600, color: C.gray}}>{l.label}</div>
            <div style={{fontSize: 16, fontWeight: 800, marginTop: 2}}>{l.valeur}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 20,
          right: 20,
          top: BTN_Y,
          height: 58,
          borderRadius: 29,
          background: C.ink,
          color: C.off,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          fontSize: 20,
          fontWeight: 700,
          transform: `scale(${1 - press * 0.05})`,
        }}
      >
        {paid ? (
          <>
            <span style={{transform: `scale(${paidP})`, display: 'flex'}}>
              <IconCheck size={24} stroke={3} />
            </span>
            {PAIEMENT.paye}
          </>
        ) : processing ? (
          <>
            <svg width={22} height={22} viewBox="0 0 22 22" style={{transform: `rotate(${frame * 14}deg)`}}>
              <circle cx={11} cy={11} r={8.5} fill="none" stroke={off(0.25)} strokeWidth={3} />
              <path d="M11 2.5a8.5 8.5 0 0 1 8.5 8.5" fill="none" stroke={C.off} strokeWidth={3} strokeLinecap="round" />
            </svg>
            {PAIEMENT.traitement}
          </>
        ) : (
          PAIEMENT.bouton
        )}
      </div>
      <div style={{position: 'absolute', top: BTN_Y + 72, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600, color: C.gray}}>
        <IconLock size={13} stroke={2.6} /> {PAIEMENT.securise}
      </div>
      {/* doigt */}
      {fIn > 0 && fOut < 1 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: fx - 30 - ripple * 30,
              top: fy - 30 - ripple * 30,
              width: 60 + ripple * 60,
              height: 60 + ripple * 60,
              borderRadius: 999,
              border: `2px solid ${off(0.8)}`,
              opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: fx - 30,
              top: fy - 30,
              width: 60,
              height: 60,
              borderRadius: 999,
              background: gray(0.55),
              border: `3px solid ${off(0.9)}`,
              boxShadow: `0 6px 16px ${ink(0.3)}`,
              transform: `scale(${1 - press * 0.18})`,
              opacity: fIn * (1 - fOut),
            }}
          />
        </>
      )}
    </div>
  );
};

// 21–26 s (recalé) · Photo cliente plein écran → iPhone, paiement, pastille « Paiement reçu ».
export const S06Paiement: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const photoIn = ease(frame, 0, 10);
  const sw = interpolate(frame, [T_SWITCH, T_SWITCH + 12], [0, 1], {...clamp, easing: easeIn});
  const ph = sp(frame, T_SWITCH + 4, {damping: 22, stiffness: 120});
  const phc = Math.min(1, Math.max(0, ph));
  const pill = sp(frame, T_PILL, {damping: 20, stiffness: 150});
  const pillc = Math.min(1, Math.max(0, pill));
  const W = 640;

  return (
    <AbsoluteFill>
      {sw < 1 && (
        <AbsoluteFill
          style={{
            opacity: photoIn * (1 - sw * 0.6),
            transform: `translateX(${-sw * 1080}px) scale(${1.05 + frame * 0.0016})`,
            filter: `blur(${(1 - photoIn) * 16 + sw * 24}px)`,
          }}
        >
          <Photo src={PHOTOS.cliente} />
        </AbsoluteFill>
      )}
      {frame >= T_SWITCH && (
        <AbsoluteFill style={{perspective: 2400, ...exitStyle(frame, duration, 10)}}>
          <div
            style={{
              position: 'absolute',
              left: 540 - W / 2,
              top: 950 - W,
              width: W,
              height: W * 2,
              transform: `translateX(${(1 - ph) * 1100}px) rotateY(${(1 - ph) * 40}deg) rotateZ(${(1 - ph) * 8}deg)`,
              filter: phc < 0.97 ? `blur(${(1 - phc) * 22}px)` : undefined,
            }}
          >
            <IPhone width={W}>
              <PayScreen frame={frame} />
            </IPhone>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 1500,
              display: 'flex',
              justifyContent: 'center',
              transform: `translateY(${(1 - pill) * 420}px)`,
              opacity: pillc,
              filter: pillc < 0.97 ? `blur(${(1 - pillc) * 14}px)` : undefined,
            }}
          >
            <Pill icon={<IconCheck size={40} stroke={3} />} title={PAIEMENT.pastilleTitre} subtitle={PAIEMENT.pastilleSous} scale={1.25} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
