import React from 'react';
import {C, F, gray, ink, off} from '../theme';
import {IPHONE} from '../config';
import {IconCamera, IconFlash, IconLock} from './Icons';
import {PT_H, PT_W} from './IPhone';

/** Écran verrouillé iOS monochrome : « 9:41 », date, raccourcis. Les notifications vont en children. */
export const LockScreen: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: F.sans, color: C.off, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${C.gray} 0%, ${C.ink} 100%)`}} />
    <svg width={PT_W} height={PT_H} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 9}).map((_, i) => (
        <circle key={i} cx={PT_W / 2} cy={PT_H * 0.62} r={60 + i * 55} fill="none" stroke={off(0.07)} strokeWidth={1} />
      ))}
    </svg>
    {/* barre d'état */}
    <div style={{position: 'absolute', top: 18, left: 34, right: 30, display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700}}>
      <span style={{opacity: 0}}>.</span>
      <span style={{display: 'flex', gap: 6, alignItems: 'center'}}>
        <span style={{display: 'flex', gap: 2, alignItems: 'flex-end'}}>
          {[5, 7, 9, 11].map((h) => (
            <span key={h} style={{width: 3, height: h, background: C.off, borderRadius: 1}} />
          ))}
        </span>
        <span style={{width: 24, height: 11, border: `1.5px solid ${off(0.7)}`, borderRadius: 3, padding: 1, display: 'flex'}}>
          <span style={{flex: 1, background: C.off, borderRadius: 1}} />
        </span>
      </span>
    </div>
    <div style={{position: 'absolute', top: 62, width: '100%', display: 'flex', justifyContent: 'center', color: off(0.85)}}>
      <IconLock size={16} stroke={2.4} />
    </div>
    <div style={{position: 'absolute', top: 92, width: '100%', textAlign: 'center', fontSize: 20, fontWeight: 600, color: off(0.85)}}>
      {IPHONE.date}
    </div>
    <div
      style={{
        position: 'absolute',
        top: 108,
        width: '100%',
        textAlign: 'center',
        fontSize: 104,
        fontWeight: 800,
        letterSpacing: '-0.04em',
        lineHeight: 1.05,
      }}
    >
      {IPHONE.heure}
    </div>
    <div style={{position: 'absolute', left: 12, right: 12, bottom: 120}}>{children}</div>
    {[0, 1].map((i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          bottom: 44,
          [i ? 'right' : 'left']: 46,
          width: 50,
          height: 50,
          borderRadius: 99,
          background: ink(0.35),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: C.off,
        }}
      >
        {i ? <IconCamera size={22} /> : <IconFlash size={22} />}
      </div>
    ))}
    <div style={{position: 'absolute', bottom: 10, left: '50%', width: 140, marginLeft: -70, height: 5, borderRadius: 3, background: gray(0.9)}} />
  </div>
);
