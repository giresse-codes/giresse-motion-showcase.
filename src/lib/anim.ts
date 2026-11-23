import type {CSSProperties} from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {VIDEO} from '../config';

export const FPS = VIDEO.fps;
export const sec = (s: number) => Math.round(s * FPS);

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Ressort amorti standard (pas de rebond visible). */
export const sp = (frame: number, delay = 0, config: Partial<{damping: number; stiffness: number; mass: number}> = {}) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 20, stiffness: 140, mass: 0.9, ...config}});

export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;

export const ease = (frame: number, from: number, to: number, out: [number, number] = [0, 1], easing = Easing.bezier(0.65, 0, 0.35, 1)) =>
  interpolate(frame, [from, to], out, {...clamp, easing});

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

/**
 * Sortie de plan : glissement rapide vers le haut avec flou de mouvement.
 * Retourne un style à appliquer au conteneur du plan.
 */
export const exitStyle = (frame: number, duration: number, len = 10, dir: 'up' | 'left' = 'up'): CSSProperties => {
  const e = interpolate(frame, [duration - len, duration], [0, 1], {...clamp, easing: easeIn});
  if (e <= 0) return {};
  const d = dir === 'up' ? `translateY(${-140 * e}px)` : `translateX(${-260 * e}px)`;
  return {transform: d, filter: `blur(${18 * e}px)`, opacity: 1 - e};
};
