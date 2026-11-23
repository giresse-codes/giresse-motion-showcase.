import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {IconBag, IconCard, IconReceipt} from '../components/Icons';
import {IPhone} from '../components/IPhone';
import {KineticText} from '../components/KineticText';
import {LockScreen} from '../components/LockScreen';
import {Notification} from '../components/Notification';
import {MULTI, TEXTES} from '../config';
import {clamp, ease, sp} from '../lib/anim';

const ICONS = [IconBag, IconReceipt, IconCard];
const W = 440;

// L'iPhone se multiplie en 5, notifications qui s'empilent, puis envol en arc.
export const S08Multi: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const enter = sp(frame, 0, {damping: 22, stiffness: 130});
  const ec = Math.min(1, Math.max(0, enter));
  const spread = sp(frame, 8, {damping: 20, stiffness: 110});
  const order = [2, 1, 3, 0, 4]; // le centre au premier plan

  return (
    <AbsoluteFill>
      <KineticText text={TEXTES.multi} lineStarts={[4, 30]} exit={duration - 12} fontSize={100} style={{top: 175}} />
      {order
        .slice()
        .reverse()
        .map((i) => {
          const o = i - 2;
          const rank = Math.abs(o);
          const t = ease(frame, 60 + rank * 4, 60 + rank * 4 + 24, [0, 1]);
          const s = (0.92 + 0.08 * enter) * (1 - 0.48 * spread);
          const x = 540 + o * 205 * spread + o * 420 * t;
          const y = 1110 + rank * 45 * spread + 260 * t - 2000 * t * t;
          const rot = o * 7 * spread + (o === 0 ? -10 : o * 22) * t;
          const blur = (1 - ec) * 14 + t * 18;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - W / 2,
                top: y - W,
                width: W,
                height: W * 2,
                transform: `scale(${s}) rotate(${rot}deg)`,
                opacity: ec * interpolate(t, [0.6, 1], [1, 0], clamp) * (i === 2 ? 1 : interpolate(spread, [0, 0.3], [0, 1], clamp)),
                filter: blur > 0.1 ? `blur(${blur}px)` : undefined,
              }}
            >
              <IPhone width={W}>
                <LockScreen>
                  <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 8}}>
                    {MULTI.notifs.map((nf, k) => {
                      const p = sp(frame, 22 + rank * 3 + k * 9, {damping: 18, stiffness: 170});
                      const pc = Math.min(1, Math.max(0, p));
                      const Ic = ICONS[k % ICONS.length];
                      return (
                        <div key={k} style={{opacity: pc, transform: `translateY(${(1 - p) * -30}px) scale(${0.9 + 0.1 * pc})`, height: pc > 0 ? undefined : 0}}>
                          <Notification app={MULTI.clients[i]} title={nf.titre} text={nf.texte} icon={<Ic size={20} />} />
                        </div>
                      );
                    })}
                  </div>
                </LockScreen>
              </IPhone>
            </div>
          );
        })}
    </AbsoluteFill>
  );
};
