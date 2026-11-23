import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SHADOW} from '../theme';
import {sp} from '../lib/anim';

/** Carte UI : fond #EDEDEE, coins 28 px, ombre douce, inclinaison 3D qui se redresse. */
export const TiltCard: React.FC<{
  delay?: number;
  style?: React.CSSProperties;
  tilt?: [number, number];
  children: React.ReactNode;
}> = ({delay = 0, style, tilt = [16, -10], children}) => {
  const frame = useCurrentFrame();
  const p = sp(frame, delay, {damping: 22, stiffness: 110});
  const pc = Math.min(1, Math.max(0, p));
  return (
    <div style={{position: 'absolute', perspective: 2200, ...style}}>
      <div
        style={{
          width: '100%',
          height: '100%',
          background: C.card,
          borderRadius: 28,
          boxShadow: SHADOW,
          transform: `translateY(${(1 - p) * 160}px) rotateX(${(1 - p) * tilt[0]}deg) rotateY(${(1 - p) * tilt[1]}deg) scale(${0.92 + 0.08 * p})`,
          transformOrigin: '50% 100%',
          opacity: Math.min(1, pc * 2),
          filter: pc < 0.98 ? `blur(${(1 - pc) * 12}px)` : undefined,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  );
};
