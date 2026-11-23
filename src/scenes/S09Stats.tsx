import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TiltCard} from '../components/Card';
import {KineticText} from '../components/KineticText';
import {STATS, TEXTES} from '../config';
import {clamp, exitStyle} from '../lib/anim';
import {C, F, gray, ink} from '../theme';

const CW = 900;
const GW = 800;
const GH = 400;
const MAXV = 60;

// Carte statistique : courbe noire qui monte mois par mois, chiffre 12 → 48.
export const S09Stats: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const v = STATS.valeurs;
  const n = v.length;
  const prog = interpolate(frame, [16, 66], [0, n - 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 2)});
  const pts = v.map((val, i) => ({x: 20 + (i * (GW - 40)) / (n - 1), y: GH - (val / MAXV) * GH}));
  const i0 = Math.floor(prog);
  const fr = prog - i0;
  const head =
    i0 >= n - 1
      ? pts[n - 1]
      : {x: pts[i0].x + (pts[i0 + 1].x - pts[i0].x) * fr, y: pts[i0].y + (pts[i0 + 1].y - pts[i0].y) * fr};
  const shown = [...pts.slice(0, i0 + 1), head];
  const line = shown.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  const area = `${line} L${head.x},${GH} L${pts[0].x},${GH} Z`;
  const value = Math.round(i0 >= n - 1 ? v[n - 1] : v[i0] + (v[i0 + 1] - v[i0]) * fr);

  return (
    <AbsoluteFill style={exitStyle(frame, duration, 10)}>
      <KineticText text={TEXTES.stats} lineStarts={[4, 36]} fontSize={96} style={{top: 170}} />
      <TiltCard delay={2} style={{left: 90, top: 520, width: CW, height: 880}} tilt={[16, -12]}>
        <div style={{position: 'absolute', inset: 50, fontFamily: F.sans, color: C.ink}}>
          <div style={{fontSize: 34, fontWeight: 700, color: C.gray}}>{STATS.titre}</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6}}>
            <div style={{fontSize: 200, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{value}</div>
            <div
              style={{
                background: C.ink,
                color: C.off,
                borderRadius: 999,
                padding: '14px 28px',
                fontSize: 30,
                fontWeight: 800,
                opacity: interpolate(frame, [62, 70], [0, 1], clamp),
                transform: `scale(${interpolate(frame, [62, 72], [0.8, 1], clamp)})`,
              }}
            >
              {STATS.pastille}
            </div>
          </div>
          <svg width={GW} height={GH + 70} style={{marginTop: 40, overflow: 'visible'}}>
            <defs>
              <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={ink(0.14)} />
                <stop offset="1" stopColor={ink(0)} />
              </linearGradient>
            </defs>
            {[0, 20, 40, 60].map((g) => (
              <g key={g}>
                <line x1={0} x2={GW} y1={GH - (g / MAXV) * GH} y2={GH - (g / MAXV) * GH} stroke={gray(0.3)} strokeWidth={2} strokeDasharray={g ? '6 8' : undefined} />
              </g>
            ))}
            <path d={area} fill="url(#area)" />
            <path d={line} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            {pts.map((p, i) =>
              i <= prog + 0.001 ? <circle key={i} cx={p.x} cy={p.y} r={i === n - 1 ? 14 : 10} fill={C.ink} stroke={C.card} strokeWidth={4} /> : null,
            )}
            <circle cx={head.x} cy={head.y} r={22} fill="none" stroke={C.ink} strokeWidth={3} opacity={0.35} />
            {STATS.mois.map((m, i) => (
              <text
                key={m}
                x={pts[i].x}
                y={GH + 52}
                textAnchor="middle"
                fontFamily={F.sans}
                fontSize={27}
                fontWeight={i <= prog + 0.001 ? 800 : 600}
                fill={i <= prog + 0.001 ? C.ink : C.gray}
              >
                {m}
              </text>
            ))}
          </svg>
        </div>
      </TiltCard>
    </AbsoluteFill>
  );
};
