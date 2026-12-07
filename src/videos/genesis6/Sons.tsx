import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import timing from "../../../videos/genesis-6/timing.json";
import { FPS } from "../../config";
import { Coup, Effet, Musique } from "../../audio/Sfx";
import { s } from "../../ui/temps";
import type { MotVoix } from "../../ui/temps";

/**
 * Design sonore Genesis #6 (voir videos/genesis-6/sons.md).
 * chaleureux (117,5 BPM) lue depuis 55,25 s (autre passage que #5) : le
 * retour de l'orchestre (74,95 s du morceau) tombe sur le logo (19,70 s).
 */
export const G6_MUSIQUE_DEPUIS = 55.25;

export const G6_COUPS: Coup[] = [
  { t: 0.0, e: "swoosh-texte", v: 0.45, quoi: "« Il est où, mon colis ? »" },
  { t: 0.47, e: "pop", v: 0.65, quoi: "le pin tombe et rebondit" },
  { t: 1.48, e: "swoosh-texte", v: 0.4, quoi: "« Vos clients ne poseront plus jamais la question. »" },
  { t: 3.35, e: "whoosh-rapide", v: 0.65, quoi: "coupe : maquette 3D de Douala" },
  { t: 3.6, e: "whoosh-lent", v: 0.55, quoi: "la caméra vole au-dessus de la ville" },
  { t: 3.74, e: "pop", v: 0.6, quoi: "pastille « Départ · Akwa »" },
  { t: 5.0, e: "pop", v: 0.55, quoi: "pastille « Deïdo »" },
  { t: 6.04, e: "pop", v: 0.55, quoi: "pastille « Pont du Wouri »" },
  { t: 7.05, e: "pop", v: 0.55, quoi: "pastille « Bonabéri »" },
  { t: 7.44, e: "whoosh-rapide", v: 0.65, quoi: "coupe : le téléphone du client" },
  { t: 11.02, e: "whoosh-rapide", v: 0.65, quoi: "coupe : retour sur la carte" },
  { t: 11.1, e: "pop", v: 0.6, quoi: "carte en verre « Arrivée prévue 18 min »" },
  { t: 13.06, e: "whoosh-rapide", v: 0.6, quoi: "coupe : niveau de la rue" },
  { t: 13.18, e: "whoosh-lent", v: 0.55, quoi: "plongée jusqu'à la porte" },
  { t: 13.3, e: "pop", v: 0.6, quoi: "le pin rouge se plante devant la porte" },
  { t: 13.34, e: "succes", v: 0.65, quoi: "pastille verte « Livré ✓ »" },
  { t: 14.2, e: "pop", v: 0.55, quoi: "carte « Photo de remise »" },
  { t: 15.3, e: "pop", v: 0.55, quoi: "carte « Signature » qui se trace" },
  { t: 16.22, e: "succes", v: 0.6, quoi: "Heure · GPS · Photo · Signature enregistrés" },
  { t: 17.15, e: "whoosh-rapide", v: 0.6, quoi: "coupe : la carte se replie dans l'iPhone" },
  { t: 17.4, e: "whoosh-lent", v: 0.5, quoi: "le téléphone arrive sur fond bleu nuit" },
  { t: 17.7, e: "scintillement", v: 0.55, quoi: "l'icône « Wouri Express » s'allume" },
  { t: 19.7, e: "riser", v: 0.6, duree: 3.0, quoi: "montée 1,5 s avant le logo (pic à 19,70 s)" },
  { t: 19.7, e: "impact", v: 0.7, quoi: "logo Genesis Studio" },
  { t: 19.8, e: "scintillement", v: 0.5, quoi: "le logo s'allume" },
  { t: 21.0, e: "pop", v: 0.6, quoi: "pastille WhatsApp" },
];

/** Ambiance de ville (20 %) pendant toute la partie carte / rue. */
const Ville: React.FC = () => {
  const d = s(17.15 - 3.35);
  return (
    <Sequence from={s(3.35)} durationInFrames={d} layout="none">
      <Audio
        src={staticFile("sons/banque/ambiances/ville.mp3")}
        loop
        volume={(f) => 0.2 * interpolate(f, [0, 10, d - 10, d], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
    </Sequence>
  );
};

export const SonsGenesis6: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-6/voix.mp3")} volume={1} />
    <Musique fichier="chaleureux.mp3" depuis={G6_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={dureeTotale / FPS} />
    <Ville />
    {G6_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
