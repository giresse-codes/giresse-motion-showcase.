/**
 * Grille rythmique d'une musique (BPM mesuré avec outils/tempo.py).
 * `ancre` = un temps fort exprimé en secondes de la VIDÉO (ex. le drop).
 */
export const grille = (bpm: number, ancre: number) => {
  const p = 60 / bpm;
  return {
    periode: p,
    /** temps le plus proche de t */
    caler: (t: number) => ancre + Math.round((t - ancre) / p) * p,
    /** k-ième temps à partir de l'ancre (k négatif = avant) */
    temps: (k: number) => ancre + k * p,
  };
};
