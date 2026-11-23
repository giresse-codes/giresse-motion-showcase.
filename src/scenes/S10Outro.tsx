import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {IconWhatsApp} from '../components/Icons';
import {KineticText} from '../components/KineticText';
import {Pill} from '../components/Pill';
import {MARQUE, OUTRO, TEXTES} from '../config';
import {sp} from '../lib/anim';

const T_LOGO = 100;
const T_CONTACT = 114;
/** Dernière frame animée : au-delà, image fixe (0,5 s). */
const T_FREEZE = 159;

// Texte final, puis logo + WhatsApp. Toutes les animations s'arrêtent ≥ 0,5 s avant la fin (image fixe).
export const S10Outro: React.FC = () => {
  const frame = Math.min(useCurrentFrame(), T_FREEZE);
  const logo = sp(frame, T_LOGO, {damping: 24, stiffness: 90});
  const lc = Math.min(1, Math.max(0, logo));
  const ct = sp(frame, T_CONTACT, {damping: 22, stiffness: 120});
  const cc = Math.min(1, Math.max(0, ct));
  return (
    <AbsoluteFill>
      <KineticText text={TEXTES.outro} start={2} stagger={5} highlightDelay={12} exit={88} fontSize={108} style={{top: 690}} />
      <AbsoluteFill style={{alignItems: 'center'}}>
        <Img
          src={staticFile(MARQUE.logo)}
          style={{
            position: 'absolute',
            top: 520,
            width: 420,
            opacity: lc,
            transform: `scale(${0.9 + 0.1 * logo})`,
            filter: lc < 0.99 ? `blur(${(1 - lc) * 16}px)` : undefined,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 1180,
            opacity: cc,
            transform: `translateY(${(1 - ct) * 120}px)`,
            filter: cc < 0.99 ? `blur(${(1 - cc) * 12}px)` : undefined,
          }}
        >
          <Pill icon={<IconWhatsApp size={40} />} title={OUTRO.contact} scale={1.2} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
