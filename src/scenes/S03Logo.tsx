import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {MARQUE} from '../config';
import {clamp, easeIn, easeOut} from '../lib/anim';

// 9–10,8 s · Logo au centre (fondu + léger zoom), puis disparaît.
export const S03Logo: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [2, 20], [0, 1], {...clamp, easing: easeOut});
  const outP = interpolate(frame, [duration - 10, duration], [0, 1], {...clamp, easing: easeIn});
  const scale = 0.9 + 0.1 * inP + frame * 0.0008 + outP * 0.06;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <Img
        src={staticFile(MARQUE.logo)}
        style={{
          width: 470,
          opacity: inP * (1 - outP),
          transform: `scale(${scale})`,
          filter: `blur(${(1 - inP) * 14 + outP * 16}px)`,
        }}
      />
    </AbsoluteFill>
  );
};
