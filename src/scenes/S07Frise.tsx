import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {IconBag, IconBell, IconCard, IconReceipt, IconTruck} from '../components/Icons';
import {KineticText} from '../components/KineticText';
import {Pill} from '../components/Pill';
import {FRISE, TEXTES} from '../config';
import {clamp, ease, exitStyle, sp} from '../lib/anim';
import {C, F, gray} from '../theme';

const GAP = 380;
const Y = 1080;
const T0 = 14;
const STEP = 17;
const ICONS = [IconBag, IconTruck, IconReceipt, IconCard, IconBell];

// Frise horizontale, curseur vertical fixe : chaque point se remplit en noir au passage.
export const S07Frise: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const n = FRISE.etapes.length;
  let pos = 0;
  for (let j = 1; j < n; j++) pos += ease(frame, T0 + (j - 1) * STEP, T0 + (j - 1) * STEP + 13);
  const appear = sp(frame, 0, {damping: 22, stiffness: 120});
  const ap = Math.min(1, Math.max(0, appear));
  const current = Math.round(pos);
  const sinceStep = frame - (current === 0 ? 0 : T0 + (current - 1) * STEP + 10);
  const pillP = Math.min(1, Math.max(0, sp(sinceStep, 0, {damping: 20, stiffness: 200}))) * ap;
  const Icon = ICONS[current % ICONS.length];

  return (
    <AbsoluteFill style={exitStyle(frame, duration, 10)}>
      <KineticText text={TEXTES.frise} lineStarts={[8, 16, 50]} fontSize={92} style={{top: 150}} />
      <AbsoluteFill style={{opacity: ap, transform: `translateY(${(1 - appear) * 120}px)`, filter: ap < 0.98 ? `blur(${(1 - ap) * 12}px)` : undefined}}>
        {/* piste */}
        <div style={{position: 'absolute', left: 0, right: 0, top: Y - 2, height: 4, background: gray(0.45)}} />
        <div style={{position: 'absolute', left: 0, width: 540, top: Y - 3, height: 6, background: C.ink}} />
        {/* graduations */}
        {Array.from({length: 40}).map((_, i) => {
          const x = 540 + (i - 8) * (GAP / 4) - pos * GAP;
          if (x < -20 || x > 1100) return null;
          return <div key={i} style={{position: 'absolute', left: x - 1, top: Y - 70, width: 2, height: i % 4 === 0 ? 0 : 18, background: gray(0.4)}} />;
        })}
        {FRISE.etapes.map((e, i) => {
          const x = 540 + i * GAP - pos * GAP;
          const fill = interpolate(540 - x, [-40, 0], [0, 1], clamp);
          const atCursor = interpolate(Math.abs(540 - x), [0, 120], [1, 0], clamp);
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: 'absolute',
                  left: x - 22,
                  top: Y - 22,
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  background: fill > 0.5 ? C.ink : C.off,
                  border: `4px solid ${fill > 0.5 ? C.ink : C.gray}`,
                  transform: `scale(${1 + atCursor * 0.35})`,
                  boxSizing: 'border-box',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: x - 170,
                  width: 340,
                  top: Y + 52,
                  textAlign: 'center',
                  fontFamily: F.sans,
                }}
              >
                <div style={{fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em', color: fill > 0.5 ? C.ink : C.gray, lineHeight: 1.1}}>{e.titre}</div>
                <div style={{fontSize: 27, fontWeight: 600, color: C.gray, marginTop: 6}}>{e.sous}</div>
              </div>
            </React.Fragment>
          );
        })}
        {/* curseur */}
        <div style={{position: 'absolute', left: 538, top: Y - 230, width: 4, height: 300, background: C.ink, borderRadius: 2}} />
        <div
          style={{
            position: 'absolute',
            left: 540 - 110,
            width: 220,
            top: Y - 300,
            height: 62,
            borderRadius: 999,
            background: C.ink,
            color: C.off,
            fontFamily: F.sans,
            fontSize: 28,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Étape {current + 1}/{n}
        </div>
        {/* pastille de l'étape courante */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1400,
            display: 'flex',
            justifyContent: 'center',
            opacity: pillP,
            transform: `translateY(${(1 - pillP) * 40}px) scale(${0.94 + 0.06 * pillP})`,
          }}
        >
          <Pill icon={<Icon size={38} />} title={FRISE.etapes[current].titre} subtitle={FRISE.etapes[current].sous} scale={1.15} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
