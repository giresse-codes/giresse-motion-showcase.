import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, off} from '../theme';
import {VIDEO} from '../config';

/** Fond gris clair avec de très grands cercles concentriques à peine visibles. */
export const Background: React.FC = () => {
  // Le fond se fige pendant la dernière demi-seconde (image fixe finale).
  const frame = Math.min(useCurrentFrame(), VIDEO.durationSec * VIDEO.fps - 15);
  const rot = frame * 0.02;
  const scale = 1 + frame * 0.00006;
  const centers = [
    {x: 540, y: 960, step: 150},
    {x: -160, y: 260, step: 190},
    {x: 1240, y: 1700, step: 190},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{background: `radial-gradient(ellipse 70% 55% at 50% 45%, ${off(0.55)} 0%, ${off(0)} 70%)`}}
      />
      <svg
        width={VIDEO.width}
        height={VIDEO.height}
        style={{position: 'absolute', inset: 0, transform: `scale(${scale}) rotate(${rot}deg)`}}
      >
        {centers.map((c, ci) =>
          Array.from({length: 14}).map((_, i) => (
            <circle
              key={`${ci}-${i}`}
              cx={c.x}
              cy={c.y}
              r={c.step * (i + 1)}
              fill="none"
              stroke={off(ci === 0 ? 0.42 : 0.28)}
              strokeWidth={2}
            />
          )),
        )}
      </svg>
    </AbsoluteFill>
  );
};
