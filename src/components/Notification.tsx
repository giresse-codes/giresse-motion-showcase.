import React from 'react';
import {C, F, gray, off} from '../theme';
import {IPHONE} from '../config';
import {IconChat} from './Icons';

/** Notification iOS (points) : gris translucide, petite icône, titre, texte, « maintenant ». */
export const Notification: React.FC<{
  app: string;
  title?: string;
  text: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({app, title, text, icon, style}) => (
  <div
    style={{
      display: 'flex',
      gap: 10,
      padding: '11px 13px',
      borderRadius: 20,
      background: off(0.62),
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      fontFamily: F.sans,
      color: C.ink,
      boxShadow: '0 4px 14px rgba(17,17,17,0.12)',
      ...style,
    }}
  >
    <div
      style={{
        width: 36,
        height: 36,
        flex: '0 0 36px',
        borderRadius: 9,
        background: C.ink,
        color: C.off,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 1,
      }}
    >
      {icon ?? <IconChat size={20} stroke={2.2} />}
    </div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6}}>
        <span style={{fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{app}</span>
        <span style={{fontSize: 13, fontWeight: 500, color: gray(1), whiteSpace: 'nowrap'}}>{IPHONE.maintenant}</span>
      </div>
      {title && <div style={{fontSize: 15, fontWeight: 600, lineHeight: 1.25}}>{title}</div>}
      <div style={{fontSize: 15, fontWeight: 500, lineHeight: 1.3}}>{text}</div>
    </div>
  </div>
);
