import React from "react";
import { Audio, staticFile } from "remotion";
import timing from "../../../videos/novembre/genesis-2/timing.json";
import { FPS } from "../../config";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import type { MotVoix } from "../../ui/temps";

/**
 * Design sonore Genesis #2 (voir videos/novembre/genesis-2/sons.md).
 * Musique minimal-tech (117,5 BPM) lue depuis 36,25 s : le drop du morceau
 * (62,6 s) tombe sur la révélation du logo final (26,45 s), et la cassure
 * qui le précède (24,4 → 26,4 s) laisse la place au riser.
 */
export const G2_MUSIQUE_DEPUIS = 36.25;

export const G2_COUPS: Coup[] = [
  { t: 0.0, e: "swoosh-texte", v: 0.45, quoi: "« Vous » géant entre" },
  { t: 1.1, e: "pop", v: 0.6, quoi: "pastille taupe « quelque chose »" },
  { t: 2.1, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Un business »" },
  { t: 2.75, e: "whoosh-lent", v: 0.55, quoi: "l'iPhone monte et s'incline" },
  { t: 2.3, e: "pop", v: 0.55, quoi: "icônes 3D qui apparaissent" },
  { t: 3.25, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Une idée »" },
  { t: 3.35, e: "pop", v: 0.55, quoi: "cartes photos (1)" },
  { t: 3.55, e: "pop", v: 0.55, quoi: "cartes photos (2)" },
  { t: 5.12, e: "swoosh-texte", v: 0.45, quoi: "« connue. » dans son bloc" },
  { t: 5.95, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Maintenant »" },
  { t: 6.55, e: "whoosh-lent", v: 0.55, quoi: "« Maintenant » traverse l'écran" },
  { t: 6.85, e: "pop", v: 0.55, quoi: "sphère et étiquettes en orbite" },
  { t: 9.14, e: "riser", v: 0.55, duree: 3.1, quoi: "montée 1,5 s avant le logo" },
  { t: 8.62, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Voici »" },
  { t: 9.14, e: "impact", v: 0.6, quoi: "logo Genesis Studio" },
  { t: 9.47, e: "clavier", v: 0.6, duree: 0.62, vitesse: 1.5, quoi: "« genesis-studio » se tape" },
  { t: 10.45, e: "whoosh-rapide", v: 0.65, quoi: "coupe → liste des services" },
  { t: 10.55, e: "pop", v: 0.55, quoi: "maquette Motion design" },
  { t: 11.6, e: "pop", v: 0.55, quoi: "maquette Sites web" },
  { t: 12.36, e: "pop", v: 0.55, quoi: "maquette Applications" },
  { t: 13.26, e: "pop", v: 0.55, quoi: "maquette Automatisation" },
  { t: 13.5, e: "succes", v: 0.55, quoi: "étape « Nouvelle commande » validée" },
  { t: 13.7, e: "succes", v: 0.55, quoi: "étape « Facture envoyée » validée" },
  { t: 13.9, e: "succes", v: 0.55, quoi: "étape « Message au client » validée" },
  { t: 14.1, e: "succes", v: 0.55, quoi: "étape « Stock mis à jour » validée" },
  { t: 14.25, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Tout ce qu'il faut »" },
  { t: 14.4, e: "pop", v: 0.55, quoi: "tuiles des 4 services" },
  { t: 15.8, e: "swoosh-texte", v: 0.45, quoi: "« marque » dans son bloc" },
  { t: 16.7, e: "pop", v: 0.6, quoi: "carte Genesis Studio « au même endroit »" },
  { t: 17.55, e: "whoosh-rapide", v: 0.65, quoi: "coupe → bureau « Le jour »" },
  { t: 18.48, e: "whoosh-lent", v: 0.6, quoi: "la pièce passe à « La nuit »" },
  { t: 19.45, e: "whoosh-rapide", v: 0.65, quoi: "coupe → pilote automatique" },
  { t: 19.62, e: "toggle", v: 0.7, quoi: "interrupteur sur ON" },
  { t: 20.2, e: "succes", v: 0.55, quoi: "✓ Créer une pub" },
  { t: 20.55, e: "succes", v: 0.55, quoi: "✓ Publier sur les réseaux" },
  { t: 21.08, e: "succes", v: 0.55, quoi: "✓ Répondre aux clients" },
  { t: 21.5, e: "succes", v: 0.55, quoi: "✓ Envoyer les factures" },
  { t: 21.9, e: "succes", v: 0.55, quoi: "✓ Relancer les paniers" },
  { t: 22.3, e: "succes", v: 0.55, quoi: "✓ Suivre les ventes" },
  { t: 22.42, e: "whoosh-rapide", v: 0.65, quoi: "coupe → grille de visuels" },
  { t: 22.95, e: "whoosh-lent", v: 0.55, quoi: "la grille explose" },
  { t: 23.22, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Vous gérez votre business »" },
  { t: 23.29, e: "tick", v: 0.55, duree: 1.35, vitesse: 2, quoi: "le chiffre compte (s'arrête avec lui à 24,64 s)" },
  { t: 24.66, e: "impact", v: 0.6, quoi: "48 750 $ s'arrête" },
  { t: 26.45, e: "riser", v: 0.55, duree: 3.0, quoi: "montée 1,5 s avant le logo final (cassure de la musique)" },
  { t: 24.86, e: "whoosh-rapide", v: 0.65, quoi: "coupe → « Nous, »" },
  { t: 25.95, e: "scintillement", v: 0.6, quoi: "éclat qui balaie « briller. »" },
  { t: 26.45, e: "impact", v: 0.75, quoi: "logo Genesis Studio final" },
  { t: 26.45, e: "bass-drop", v: 0.6, quoi: "drop de la musique sur le logo" },
  { t: 27.72, e: "swoosh-texte", v: 0.55, quoi: "« Votre studio digital, à Douala. »" },
  { t: 30.0, e: "pop", v: 0.6, quoi: "pastille WhatsApp" },
];

export const SonsGenesis2: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/novembre/genesis-2/voix.mp3")} volume={1} />
    <Musique
      fichier="minimal-tech.mp3"
      depuis={G2_MUSIQUE_DEPUIS}
      voix={timing as MotVoix[]}
      dureeTotale={dureeTotale / FPS}
    />
    {G2_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
