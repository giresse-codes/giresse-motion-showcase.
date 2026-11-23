import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';

export const C = {
  bg: '#D8D9DB',
  ink: '#111111',
  gray: '#8A8A8E',
  off: '#F2F2F3',
  card: '#EDEDEE',
} as const;

/** Variantes translucides des couleurs de la charte (même teinte, alpha seulement). */
export const ink = (a: number) => `rgba(17,17,17,${a})`;
export const gray = (a: number) => `rgba(138,138,142,${a})`;
export const off = (a: number) => `rgba(242,242,243,${a})`;

const inter = loadInter('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext']});
const serif = loadSerif('italic', {weights: ['400'], subsets: ['latin', 'latin-ext']});

export const F = {
  sans: inter.fontFamily,
  serif: serif.fontFamily,
} as const;

export const SHADOW = '0 40px 80px rgba(17,17,17,0.14), 0 10px 24px rgba(17,17,17,0.08)';
