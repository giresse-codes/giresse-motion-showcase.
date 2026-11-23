import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {IPhone} from '../components/IPhone';
import {LockScreen} from '../components/LockScreen';
import {Notification} from '../components/Notification';
import {Photo} from '../components/Photo';
import {MESSAGE, PHOTOS} from '../config';
import {clamp, ease, easeIn, sp} from '../lib/anim';
import {C} from '../theme';

// 4–9 s · L'iPhone entre en tournant, notification du client, photo boutique floue en fond.
export const S02Message: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const bgIn = ease(frame, 0, 14);
  const out = interpolate(frame, [duration - 10, duration], [0, 1], {...clamp, easing: easeIn});

  const p = sp(frame, 0, {damping: 20, stiffness: 70, mass: 1});
  const pc = Math.min(1, Math.max(0, p));
  const notif = sp(frame, 20, {damping: 18, stiffness: 160});
  const zoom = ease(frame, 58, 100);

  const W = 640;
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <AbsoluteFill style={{opacity: bgIn, overflow: 'hidden'}}>
        <Photo
          src={PHOTOS.boutique}
          blur={10}
          style={{transform: `scale(${1.12 + frame * 0.0012})`}}
        />
        <AbsoluteFill style={{background: C.bg, opacity: 0.38}} />
      </AbsoluteFill>
      <AbsoluteFill style={{perspective: 2400, transform: `translateY(${-out * 160}px)`, filter: out > 0 ? `blur(${out * 16}px)` : undefined}}>
        <div
          style={{
            position: 'absolute',
            left: 540 - W / 2,
            top: 960 - (W * 2) / 2,
            width: W,
            height: W * 2,
            transformStyle: 'preserve-3d',
            transform: `translateY(${(1 - p) * 900}px) rotateY(${(1 - p) * -75}deg) rotateZ(${(1 - p) * -14}deg) rotateX(${(1 - p) * 18}deg) scale(${(0.85 + 0.15 * p) * (1 + 0.42 * zoom)}) translateY(${zoom * -300}px)`,
            filter: pc < 0.97 ? `blur(${(1 - pc) * 10}px)` : undefined,
          }}
        >
          <IPhone width={W}>
            <LockScreen>
              <div
                style={{
                  transform: `translateY(${(1 - notif) * -40}px) scale(${0.9 + 0.1 * notif})`,
                  opacity: Math.min(1, Math.max(0, notif * 1.5)),
                }}
              >
                <Notification app={MESSAGE.expediteur} title={MESSAGE.titreNotif} text={MESSAGE.texte} />
              </div>
            </LockScreen>
          </IPhone>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
