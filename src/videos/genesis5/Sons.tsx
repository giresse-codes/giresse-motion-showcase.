import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import timing from "../../../videos/genesis-5/timing.json";
import { FPS } from "../../config";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import { s } from "../../ui/temps";
import type { MotVoix } from "../../ui/temps";

/**
 * Design sonore Genesis #5 (voir videos/genesis-5/sons.md).
 * chaleureux (117,5 BPM) lue depuis 34,23 s : le retour de tout l'orchestre
 * (58,28 s du morceau, après une accalmie) tombe sur le halo doré qui révèle
 * le logo (24,05 s).
 */
export const G5_MUSIQUE_DEPUIS = 34.23;

export const G5_COUPS: Coup[] = [
  { t: 0.15, e: "scintillement", v: 0.6, quoi: "la traînée dorée dessine « 20:00 »" },
  { t: 1.42, e: "swoosh-texte", v: 0.45, quoi: "« Vos clients ont faim. »" },
  { t: 2.59, e: "whoosh-rapide", v: 0.65, quoi: "coupe : l'iPhone brille dans le noir" },
  { t: 2.75, e: "whoosh-lent", v: 0.5, quoi: "le téléphone monte et se redresse" },
  { t: 4.64, e: "scintillement", v: 0.6, quoi: "le menu s'illumine" },
  { t: 6.17, e: "whoosh-rapide", v: 0.65, quoi: "coupe : les cartes plats flottent" },
  { t: 6.2, e: "pop", v: 0.6, quoi: "carte Poulet DG" },
  { t: 7.44, e: "pop", v: 0.6, quoi: "carte Ndolé" },
  { t: 8.48, e: "pop", v: 0.6, quoi: "carte Poisson braisé" },
  { t: 9.75, e: "whoosh-rapide", v: 0.6, quoi: "coupe : fiche du plat" },
  { t: 9.88, e: "clic", v: 0.75, quoi: "« Ajouter au panier »" },
  { t: 10.62, e: "clic", v: 0.65, quoi: "« Commander »" },
  { t: 11.62, e: "succes", v: 0.65, quoi: "pastille « Commande envoyée en cuisine ✓ »" },
  { t: 12.3, e: "whoosh-rapide", v: 0.65, quoi: "coupe : carte 3D de Douala" },
  { t: 12.55, e: "whoosh-lent", v: 0.5, quoi: "la caméra plonge sur la ville" },
  { t: 12.9, e: "pop", v: 0.55, quoi: "étiquette « Arrivée dans 18 min »" },
  { t: 16.39, e: "whoosh-rapide", v: 0.65, quoi: "coupe : sac de livraison sous le spot" },
  { t: 17.8, e: "swoosh-texte", v: 0.45, quoi: "« encore » souligné d'or" },
  { t: 18.94, e: "whoosh-rapide", v: 0.6, quoi: "coupe : « LE MBOA GRILL »" },
  { t: 19.0, e: "scintillement", v: 0.55, quoi: "la lumière dorée trace le nom" },
  { t: 20.14, e: "swoosh-texte", v: 0.45, quoi: "« De la cuisine à la porte. »" },
  { t: 22.52, e: "whoosh-rapide", v: 0.6, quoi: "coupe : « Votre restaurant aussi ? »" },
  { t: 24.05, e: "riser", v: 0.6, duree: 3.0, quoi: "montée 1,5 s avant le logo (pic à 24,05 s)" },
  { t: 24.05, e: "impact", v: 0.7, quoi: "halo doré : logo Genesis Studio" },
  { t: 24.15, e: "scintillement", v: 0.5, quoi: "éclat du halo" },
  { t: 25.05, e: "pop", v: 0.6, quoi: "pastille WhatsApp" },
];

/** Ambiance de ville (20 %) pendant la carte et la livraison. */
const Ville: React.FC = () => {
  const d = s(16.39 - 12.3);
  return (
    <Sequence from={s(12.3)} durationInFrames={d} layout="none">
      <Audio
        src={staticFile("sons/banque/ambiances/ville.mp3")}
        volume={(f) => 0.2 * interpolate(f, [0, 8, d - 8, d], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
    </Sequence>
  );
};

export const SonsGenesis5: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-5/voix.mp3")} volume={1} />
    <Musique fichier="chaleureux.mp3" depuis={G5_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={dureeTotale / FPS} />
    <Ville />
    {G5_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
