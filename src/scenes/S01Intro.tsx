import React from 'react';
import {AbsoluteFill} from 'remotion';
import {KineticText} from '../components/KineticText';
import {TEXTES} from '../config';

// 0–4 s · « Vos clients vous écrivent… » puis « et vous recopiez [tout] ? »
export const S01Intro: React.FC = () => (
  <AbsoluteFill>
    <KineticText text={TEXTES.intro1} start={4} exit={44} fontSize={108} style={{top: 820}} />
    <KineticText text={TEXTES.intro2} start={52} exit={110} fontSize={108} stagger={5} highlightDelay={14} style={{top: 820}} />
  </AbsoluteFill>
);
