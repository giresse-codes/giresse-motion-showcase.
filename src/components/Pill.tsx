import React from 'react';
import {C, F, off} from '../theme';

/** Pastille noire arrondie de confirmation : icône + titre + sous-titre blancs. */
export const Pill: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  scale?: number;
  style?: React.CSSProperties;
}> = ({icon, title, subtitle, scale = 1, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 22 * scale,
      background: C.ink,
      color: C.off,
      borderRadius: 999,
      padding: `${20 * scale}px ${40 * scale}px ${20 * scale}px ${20 * scale}px`,
      boxShadow: '0 24px 50px rgba(17,17,17,0.28)',
      fontFamily: F.sans,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <div
      style={{
        width: 68 * scale,
        height: 68 * scale,
        borderRadius: 999,
        background: off(0.14),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: C.off,
      }}
    >
      {icon}
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 2 * scale}}>
      <div style={{fontSize: 34 * scale, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1}}>{title}</div>
      {subtitle && (
        <div style={{fontSize: 26 * scale, fontWeight: 600, color: off(0.68), lineHeight: 1.1}}>{subtitle}</div>
      )}
    </div>
  </div>
);
