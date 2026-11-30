import React from "react";
import { Audio, staticFile } from "remotion";
import timing from "../../../videos/genesis-4/timing.json";
import { FPS } from "../../config";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import type { MotVoix } from "../../ui/temps";

/**
 * Design sonore Genesis #4 (voir videos/genesis-4/sons.md).
 * trap-sombre (152 BPM) lue depuis 78,48 s (autre passage que #3) : le drop
 * à 99,88 s du morceau tombe sur le logo Genesis Studio (21,40 s).
 */
export const G4_MUSIQUE_DEPUIS = 78.48;

export const G4_COUPS: Coup[] = [
  { t: 0.0, e: "swoosh-texte", v: 0.45, quoi: "« Votre boutique… » s'écrit" },
  { t: 0.1, e: "pop", v: 0.6, quoi: "l'icône ÉLÉGANCE apparaît et grossit" },
  { t: 2.85, e: "whoosh-rapide", v: 0.65, quoi: "coupe : le téléphone s'incline, accueil de l'appli" },
  { t: 3.04, e: "swoosh-texte", v: 0.4, quoi: "« Elles cherchent une robe. »" },
  { t: 3.18, e: "clic", v: 0.7, quoi: "toucher sur la barre de recherche" },
  { t: 3.3, e: "clavier", v: 0.6, duree: 0.6, quoi: "« robe wax » se tape" },
  { t: 3.57, e: "pop", v: 0.5, quoi: "suggestions" },
  { t: 4.6, e: "pop", v: 0.6, quoi: "grille de résultats" },
  { t: 6.4, e: "whoosh-rapide", v: 0.65, quoi: "coupe : profil de la boutique" },
  { t: 6.47, e: "tick", v: 0.5, duree: 0.73, vitesse: 2, quoi: "les statistiques comptent (2 240 · 4,9 ★ · 128)" },
  { t: 7.82, e: "clic", v: 0.6, quoi: "onglet « Nouveautés »" },
  { t: 8.86, e: "clic", v: 0.6, quoi: "onglet « Prix »" },
  { t: 8.9, e: "pop", v: 0.5, quoi: "étiquettes de prix" },
  { t: 9.7, e: "whoosh-lent", v: 0.55, quoi: "le téléphone pivote (« Tout est là »)" },
  { t: 10.74, e: "whoosh-rapide", v: 0.65, quoi: "coupe : photo produit plein écran" },
  { t: 11.06, e: "clic", v: 0.6, quoi: "toucher sur le cœur" },
  { t: 11.08, e: "pop", v: 0.6, quoi: "cœurs rouges qui s'envolent" },
  { t: 12.1, e: "pop", v: 0.55, quoi: "panneau « Partager »" },
  { t: 12.45, e: "clic", v: 0.5, quoi: "choix des copines" },
  { t: 12.95, e: "succes", v: 0.6, quoi: "pastille « Envoyé »" },
  { t: 13.9, e: "whoosh-rapide", v: 0.65, quoi: "coupe : messagerie" },
  { t: 14.2, e: "pop", v: 0.55, quoi: "« Je prends la taille M » envoyé" },
  { t: 15.3, e: "notification", v: 0.6, quoi: "réponse automatique reçue" },
  { t: 15.6, e: "succes", v: 0.55, quoi: "« Commande confirmée ✅ » + carte commande" },
  { t: 16.66, e: "whoosh-rapide", v: 0.65, quoi: "coupe : écran verrouillé la nuit" },
  { t: 17.18, e: "notification", v: 0.55, quoi: "nouvelle commande 02:14" },
  { t: 17.82, e: "notification", v: 0.55, quoi: "nouvelle commande 02:31" },
  { t: 18.38, e: "notification", v: 0.55, quoi: "nouvelle commande 03:02" },
  { t: 19.43, e: "whoosh-rapide", v: 0.6, quoi: "coupe : noir" },
  { t: 19.65, e: "whoosh-lent", v: 0.6, quoi: "deux traînées de lumière rouge se croisent" },
  { t: 19.86, e: "scintillement", v: 0.55, quoi: "« ÉLÉGANCE » s'allume en néon" },
  { t: 21.4, e: "riser", v: 0.6, duree: 3.0, quoi: "montée 1,5 s avant le logo (pic à 21,40 s)" },
  { t: 21.4, e: "impact", v: 0.75, quoi: "logo Genesis Studio" },
  { t: 21.4, e: "bass-drop", v: 0.6, quoi: "drop de la musique sur le logo" },
  { t: 23.5, e: "pop", v: 0.6, quoi: "pastille WhatsApp" },
];

export const SonsGenesis4: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-4/voix.mp3")} volume={1} />
    <Musique fichier="trap-sombre.mp3" depuis={G4_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={dureeTotale / FPS} />
    {G4_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
