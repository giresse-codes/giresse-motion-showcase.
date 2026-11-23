import React from 'react';
import {interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {clamp, easeIn, sp} from '../lib/anim';

type Tok = {text: string; accent: boolean; highlight: boolean; suffix: string};

const PUNCT = /^[?!:;.,…»]+$/;

/** Analyse la syntaxe *accent* / [surligné] / \n définie dans config.ts */
export const parse = (s: string): Tok[][] => {
  let acc = false;
  return s.split('\n').map((line) => {
    const out: Tok[] = [];
    for (let w of line.split(' ').filter(Boolean)) {
      if (PUNCT.test(w) && out.length) {
        out[out.length - 1].suffix += ' ' + w;
        continue;
      }
      let highlight = false;
      if (w.startsWith('[')) {
        highlight = true;
        w = w.slice(1);
      }
      let suffix = '';
      const m = w.match(/\](.*)$/);
      if (m) {
        suffix = m[1];
        w = w.slice(0, m.index);
      }
      if (w.startsWith('*')) {
        acc = true;
        w = w.slice(1);
      }
      const accent = acc;
      if (w.endsWith('*')) {
        acc = false;
        w = w.slice(0, -1);
      } else if (suffix.startsWith('*')) {
        acc = false;
        suffix = suffix.slice(1);
      }
      out.push({text: w, accent, highlight, suffix});
    }
    return out;
  });
};

export const KineticText: React.FC<{
  text: string;
  /** frame d'entrée du premier mot (relatif à la séquence) */
  start?: number;
  /** frame de début de sortie (optionnel) */
  exit?: number;
  fontSize?: number;
  stagger?: number;
  /** délai (frames) entre l'entrée d'un mot surligné et l'apparition du rectangle */
  highlightDelay?: number;
  color?: string;
  /** frame d'entrée par ligne (remplace `start` ligne par ligne, pour caler sur la voix) */
  lineStarts?: number[];
  style?: React.CSSProperties;
}> = ({text, start = 0, lineStarts, exit, fontSize = 100, stagger = 4, highlightDelay = 10, color = C.ink, style}) => {
  const frame = useCurrentFrame();
  const lines = parse(text);
  let idx = 0;
  const total = lines.reduce((n, l) => n + l.length, 0);

  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        fontFamily: F.sans,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.08,
        letterSpacing: '-0.035em',
        color,
        ...style,
      }}
    >
      {lines.map((line, li) => (
        <div key={li} style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.24em'}}>
          {line.map((tok, ti) => {
            const i = idx++;
            const wStart = lineStarts?.[li] !== undefined ? lineStarts[li] + ti * stagger : start + i * stagger;
            const p = sp(frame, wStart, {damping: 22, stiffness: 170, mass: 0.7});
            const pc = Math.min(1, Math.max(0, p));
            let ty = (1 - p) * 60;
            let blur = (1 - pc) * 16;
            let op = interpolate(p, [0, 0.6], [0, 1], clamp);
            if (exit !== undefined) {
              const eStart = exit + (i / Math.max(1, total - 1)) * 6;
              const e = interpolate(frame, [eStart, eStart + 9], [0, 1], {...clamp, easing: easeIn});
              ty -= e * 70;
              blur += e * 18;
              op *= 1 - e;
            }
            const h = tok.highlight ? Math.min(1, Math.max(0, sp(frame, wStart + highlightDelay, {damping: 24, stiffness: 180}))) : 0;
            const txtColor = tok.highlight ? interpolateColors(h, [0.35, 0.75], [color, C.off]) : color;
            return (
              <span
                key={ti}
                style={{
                  display: 'inline-block',
                  transform: `translateY(${ty}px)`,
                  filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
                  opacity: op,
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{position: 'relative', display: 'inline-block', padding: tok.highlight ? (tok.accent ? '0 0.24em 0 0.14em' : '0 0.14em') : 0}}>
                  {tok.highlight && (
                    <span
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: '0.06em',
                        bottom: '-0.02em',
                        background: C.ink,
                        borderRadius: '0.1em',
                        transform: `scaleX(${h})`,
                        transformOrigin: 'left center',
                      }}
                    />
                  )}
                  <span
                    style={{
                      position: 'relative',
                      color: txtColor,
                      ...(tok.accent
                        ? {fontFamily: F.serif, fontStyle: 'italic', fontWeight: 400, fontSize: '1.14em', letterSpacing: '-0.01em'}
                        : {}),
                    }}
                  >
                    {tok.text}
                  </span>
                </span>
                {tok.suffix}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
