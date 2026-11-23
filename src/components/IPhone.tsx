import React from 'react';
import {Img, staticFile} from 'remotion';
import {IPHONE} from '../config';

/** Taille logique de l'écran (points iOS). Le contenu est dessiné à cette échelle. */
export const PT_W = 390;
const g = IPHONE.png;
export const PT_H = Math.round((PT_W * g.screenH) / g.screenW);

/** Vrai cadre iPhone (public/iphone.png) avec le contenu de l'écran dessous. */
export const IPhone: React.FC<{
  width: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  shadow?: boolean;
}> = ({width, style, children, shadow = true}) => {
  const k = width / g.w;
  const height = g.h * k;
  const sw = g.screenW * k;
  return (
    <div style={{position: 'absolute', width, height, ...style}}>
      {shadow && (
        <div
          style={{
            position: 'absolute',
            left: '8%',
            right: '8%',
            top: '6%',
            bottom: '2%',
            borderRadius: width * 0.14,
            boxShadow: `0 ${width * 0.08}px ${width * 0.16}px rgba(17,17,17,0.35)`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: g.screenX * k,
          top: g.screenY * k,
          width: sw,
          height: g.screenH * k,
          borderRadius: g.screenR * k,
          overflow: 'hidden',
          background: '#111111',
        }}
      >
        <div style={{width: PT_W, height: PT_H, transform: `scale(${sw / PT_W})`, transformOrigin: '0 0', position: 'relative'}}>
          {children}
        </div>
      </div>
      <Img src={staticFile(IPHONE.cadre)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
    </div>
  );
};
