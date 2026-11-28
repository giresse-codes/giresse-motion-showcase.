import React from "react";
import { Audio, staticFile } from "remotion";
import timing from "../../../videos/genesis-3/timing.json";
import { FPS } from "../../config";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import type { MotVoix } from "../../ui/temps";

/**
 * Design sonore Genesis #3 (voir videos/genesis-3/sons.md).
 * trap-sombre (152 BPM) lue depuis 4,54 s : le drop à 20,94 s du morceau
 * tombe sur le logo (16,40 s) ; le retour de basse précédent (17,77 s du
 * morceau) tombe sur la coupe du portable (13,24 s).
 */
export const G3_MUSIQUE_DEPUIS = 4.54;

export const G3_COUPS: Coup[] = [
  { t: 0.0, e: "swoosh-texte", v: 0.5, quoi: "« PAS DE CAMÉRA. » entre" },
  { t: 0.98, e: "swoosh-texte", v: 0.5, quoi: "« PAS DE STUDIO. »" },
  { t: 2.12, e: "swoosh-texte", v: 0.5, quoi: "« JUSTE DU CODE. »" },
  { t: 3.37, e: "clic", v: 0.75, quoi: "la touche G s'enfonce et s'allume" },
  { t: 3.8, e: "whoosh-lent", v: 0.6, quoi: "la caméra plonge dans la touche" },
  { t: 3.85, e: "glitch-doux", v: 0.6, duree: 1.9, quoi: "tunnel de code qui tourne" },
  { t: 4.5, e: "swoosh-texte", v: 0.45, quoi: "« LA MACHINE ÉCRIT. »" },
  { t: 5.74, e: "whoosh-rapide", v: 0.65, quoi: "coupe : point blanc → fil de fer" },
  { t: 5.85, e: "glitch-doux", v: 0.5, duree: 1.2, quoi: "le fil de fer se construit" },
  { t: 6.42, e: "pop", v: 0.55, quoi: "les cotes apparaissent" },
  { t: 7.32, e: "whoosh-rapide", v: 0.65, quoi: "coupe : la matière remplit le fil de fer" },
  { t: 7.62, e: "whoosh-lent", v: 0.55, quoi: "gros plan sur l'étiquette" },
  { t: 8.94, e: "scintillement", v: 0.65, quoi: "la lumière balaie la bouteille" },
  { t: 9.9, e: "whoosh-lent", v: 0.6, quoi: "la bouteille fait un tour complet" },
  { t: 10.87, e: "whoosh-rapide", v: 0.65, quoi: "coupe : la caméra recule" },
  { t: 11.0, e: "scintillement", v: 0.5, quoi: "anneaux lumineux qui s'allument" },
  { t: 12.26, e: "impact", v: 0.6, quoi: "« VOTRE PUB. »" },
  { t: 13.24, e: "whoosh-rapide", v: 0.65, quoi: "coupe : le portable la nuit (retour de basse)" },
  { t: 13.4, e: "swoosh-texte", v: 0.5, quoi: "« LIVRÉE EN 24 H »" },
  { t: 14.68, e: "swoosh-texte", v: 0.5, quoi: "« SANS TOURNAGE. »" },
  { t: 16.4, e: "riser", v: 0.6, duree: 3.0, quoi: "montée 1,5 s avant le logo (pic à 16,40 s)" },
  { t: 16.4, e: "impact", v: 0.75, quoi: "logo Genesis Studio" },
  { t: 16.4, e: "bass-drop", v: 0.6, quoi: "drop de la musique sur le logo" },
  { t: 17.58, e: "whoosh-rapide", v: 0.65, quoi: "coupe : bloc d'offre" },
  { t: 17.7, e: "swoosh-texte", v: 0.5, quoi: "« JE CRÉE VOTRE PUB »" },
  { t: 18.96, e: "pop", v: 0.6, quoi: "le prix apparaît" },
  { t: 20.74, e: "whoosh-rapide", v: 0.65, quoi: "coupe : carte de fin" },
  { t: 20.95, e: "pop", v: 0.6, quoi: "pastille WhatsApp" },
];

export const SonsGenesis3: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-3/voix.mp3")} volume={1} />
    <Musique fichier="trap-sombre.mp3" depuis={G3_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={dureeTotale / FPS} />
    {G3_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
