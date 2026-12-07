import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import timing from "../../../../videos/genesis-1/timing.json";
import { FPS } from "../../../config";
import { Coup, Effet, Musique } from "../../../audio/Sfx";
import { s } from "../../../ui/temps";
import type { MotVoix } from "../../../ui/temps";

/**
 * Design sonore Genesis Déc. #1 (voir videos/genesis-1/sons.md).
 * minimal-tech (117,5 BPM) entre à 3,0 s, lue depuis 53,32 s : la coupure de
 * basses du morceau (60,6 → 62,6 s) tombe sur « trois clients sont partis »
 * et le retour des basses (62,62 s) tombe pile sur la transformation en vidéo (12,30 s).
 */
export const D1_MUSIQUE_ENTREE = 3.0;
export const D1_MUSIQUE_DEPUIS = 53.32;

/* rafale de notifications du hook, de plus en plus serrée */
const RAFALE = [0.05, 0.42, 0.74, 1.0, 1.22, 1.4, 1.56, 1.7];

export const D1_COUPS: Coup[] = [
  { t: 0.0, e: "impact-grave-1", v: 0.7, quoi: "image 0 : la rafale de messages démarre" },
  ...RAFALE.map((t, i) => ({ t, e: "notification", v: 0.42 - i * 0.02, duree: 0.6, quoi: `message reçu (${i + 1}/8)` })),
  { t: 3.0, e: "whoosh-rapide", v: 0.65, quoi: "relance : toutes les bulles s'écrasent vers le bas" },
  { t: 3.3, e: "pop", v: 0.65, quoi: "la publication de Bijoux Selah apparaît" },
  { t: 5.95, e: "erreur", v: 0.45, quoi: "le « ? » vert sauge se pose à la place du prix" },
  { t: 6.32, e: "whoosh-rapide", v: 0.5, quoi: "coupe : la conversation" },
  { t: 6.9, e: "frappe", v: 0.55, duree: 0.5, quoi: "réponse tapée (1)" },
  { t: 7.45, e: "frappe", v: 0.5, duree: 0.5, quoi: "copier-coller (2)" },
  { t: 7.85, e: "frappe", v: 0.5, duree: 0.5, quoi: "copier-coller (3)" },
  { t: 8.25, e: "frappe", v: 0.5, duree: 0.5, quoi: "copier-coller (4)" },
  { t: 8.62, e: "frappe", v: 0.5, duree: 0.5, quoi: "copier-coller (5)" },
  { t: 9.42, e: "whoosh-rapide", v: 0.5, quoi: "coupe : « Et pendant ce temps… »" },
  { t: 10.6, e: "toggle", v: 0.6, quoi: "pastille 1 « En ligne » → grise" },
  { t: 10.95, e: "toggle", v: 0.6, quoi: "pastille 2 → grise" },
  { t: 11.3, e: "toggle", v: 0.6, quoi: "pastille 3 → grise" },
  { t: 12.3, e: "whoosh-cinema", v: 0.6, duree: 3.2, quoi: "coupure nette : la photo devient une vidéo (retour des basses)" },
  { t: 14.16, e: "pop", v: 0.55, quoi: "« Collier wax noué »" },
  { t: 15.0, e: "swoosh-texte", v: 0.55, quoi: "le prix « 15 000 FCFA » arrive en grand" },
  { t: 15.94, e: "pop", v: 0.55, quoi: "« Livraison partout · 1 000 FCFA »" },
  { t: 16.94, e: "pop", v: 0.55, quoi: "numéro de la boutique" },
  { t: 17.95, e: "whoosh-rapide", v: 0.55, quoi: "coupe : l'inbox revient" },
  { t: 18.25, e: "notification", v: 0.45, duree: 0.7, quoi: "« Je prends 2 »" },
  { t: 18.9, e: "notification", v: 0.4, duree: 0.7, quoi: "« Je veux celui-là »" },
  { t: 19.95, e: "riser", v: 0.5, duree: 3.0, quoi: "montée avant la carte prix (pic à 19,95 s)" },
  { t: 19.95, e: "impact", v: 0.6, quoi: "carte vert sauge « Votre vidéo pub »" },
  { t: 21.6, e: "tick", v: 0.35, duree: 1.7, quoi: "le compteur monte de 0 à 7 500" },
  { t: 23.3, e: "impact", v: 0.65, quoi: "« dès 7 500 FCFA » se pose" },
  { t: 24.45, e: "whoosh-rapide", v: 0.5, quoi: "coupe : fin" },
  { t: 24.6, e: "succes", v: 0.6, quoi: "logo Genesis Studio" },
  { t: 25.0, e: "pop", v: 0.55, quoi: "pastille WhatsApp +237 673 236 084" },
];

const voix = timing as MotVoix[];
/* timings de voix décalés pour la musique qui démarre à 3,0 s */
const voixDecalee = voix.map((m) => ({ ...m, s: m.s - D1_MUSIQUE_ENTREE, e: m.e - D1_MUSIQUE_ENTREE }));

export const SonsGenesisDec1: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-1/voix.mp3")} volume={1} />
    <Sequence from={s(D1_MUSIQUE_ENTREE)} layout="none">
      <Musique
        fichier="minimal-tech.mp3"
        depuis={D1_MUSIQUE_DEPUIS}
        voix={voixDecalee}
        dureeTotale={dureeTotale / FPS - D1_MUSIQUE_ENTREE}
      />
    </Sequence>
    {D1_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
