import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { FPS } from "../config";
import type { MotVoix } from "../ui/temps";

/**
 * Instant (s) du « coup » dans chaque fichier de sons/banque/effets : l'effet est
 * démarré plus tôt pour que son pic tombe pile sur l'événement à l'écran.
 */
export const PIC: Record<string, number> = {
  "whoosh-rapide": 0.53,
  "whoosh-lent": 0.62,
  "swoosh-texte": 0.37,
  pop: 0.15,
  clic: 0.01,
  clavier: 0.46,
  notification: 0.05,
  paiement: 0.52,
  succes: 0.0,
  tick: 0.0,
  riser: 2.95,
  impact: 0.13,
  "bass-drop": 1.6,
  toggle: 0.03,
  scintillement: 0.0,
  "glitch-doux": 0.22,
  papier: 0.35,
  scan: 0.01,
  "impact-grave-1": 0.05,
  frappe: 0.45,
  erreur: 0.6,
  "whoosh-cinema": 2.45,
  ping: 0.33,
  "impact-grave-2": 0.02,
  etincelle: 0.02,
};

export type Coup = {
  t: number; // instant (s) de l'événement à l'écran
  e: string; // nom du fichier dans sons/banque/effets (sans .mp3)
  v?: number; // volume (0.55 à 0.75)
  duree?: number; // durée max jouée (s), coupée avec un fondu court
  vitesse?: number; // playbackRate
  fondu?: number; // durée du fondu de sortie (images), 3 par défaut
  quoi?: string; // description (feuille de sons)
};

export const Effet: React.FC<{ c: Coup }> = ({ c }) => {
  const vit = c.vitesse ?? 1;
  const debut = c.t - (PIC[c.e] ?? 0) / vit;
  const from = Math.round(Math.max(0, debut) * FPS);
  const saute = Math.max(0, -debut) * vit; // si le pic tombe avant 0 s
  const dur = Math.round((c.duree ?? 4) * FPS);
  const v = c.v ?? 0.65;
  return (
    <Sequence from={from} durationInFrames={dur} layout="none">
      <Audio
        src={staticFile(`sons/banque/effets/${c.e}.mp3`)}
        startFrom={Math.round(saute * FPS)}
        playbackRate={vit}
        volume={(f) =>
          c.duree ? v * interpolate(f, [dur - (c.fondu ?? 3), dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : v
        }
      />
    </Sequence>
  );
};

/** Intervalles où la voix parle (mots fusionnés si le trou < 0,35 s). */
export const intervallesVoix = (mots: MotVoix[]) => {
  const out: [number, number][] = [];
  for (const m of mots) {
    const last = out[out.length - 1];
    if (last && m.s - last[1] < 0.35) last[1] = Math.max(last[1], m.e);
    else out.push([m.s, m.e]);
  }
  return out;
};

/**
 * Musique : 35 % sans voix, 18 % sous la voix (rampes de 0,2 s),
 * fondu d'entrée 0,3 s, fondu de sortie 0,8 s sur l'image finale.
 */
export const Musique: React.FC<{
  fichier: string;
  depuis: number; // s, position de départ dans le morceau
  voix: MotVoix[];
  dureeTotale: number; // s
  haut?: number;
  bas?: number;
}> = ({ fichier, depuis, voix, dureeTotale, haut = 0.35, bas = 0.18 }) => {
  const iv = intervallesVoix(voix);
  const vol = (f: number) => {
    const t = f / FPS;
    let d = Infinity;
    for (const [a, b] of iv) d = Math.min(d, t < a ? a - t : t > b ? t - b : 0);
    const k = Math.min(1, d / 0.2); // 0 sous la voix -> 1 à 0,2 s
    const base = bas + (haut - bas) * k;
    const entree = Math.min(1, t / 0.3);
    const sortie = interpolate(t, [dureeTotale - 0.8, dureeTotale], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return base * entree * sortie;
  };
  return (
    <Audio src={staticFile(`sons/banque/musiques/${fichier}`)} startFrom={Math.round(depuis * FPS)} volume={vol} />
  );
};
