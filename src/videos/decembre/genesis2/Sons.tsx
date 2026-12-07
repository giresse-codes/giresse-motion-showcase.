import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import timing from "../../../../videos/genesis-2/timing.json";
import { FPS } from "../../../config";
import { Coup, Effet, Musique } from "../../../audio/Sfx";
import { s } from "../../../ui/temps";
import type { MotVoix } from "../../../ui/temps";

/**
 * Design sonore Genesis Déc. #2 (voir videos/genesis-2/sons.md).
 * cinematique (nappe grave dès 0 s) lue depuis 7,9 s : son premier grand coup
 * (10,0 s du morceau) tombe sur le recul de caméra (2,10 s), le suivant
 * (21,0 s) sous « Genesis Studio » sur la carte prix.
 */
export const D2_MUSIQUE_DEPUIS = 7.9;

export const D2_COUPS: Coup[] = [
  { t: 0.0, e: "impact-grave-2", v: 0.7, quoi: "image 0 : macro du flacon, l'or liquide tourne" },
  { t: 0.05, e: "scintillement", v: 0.45, quoi: "éclats de lumière sur le verre" },
  { t: 2.1, e: "whoosh-cinema", v: 0.6, duree: 3.0, quoi: "la caméra recule : c'est un aperçu dans un éditeur de code" },
  { t: 2.2, e: "swoosh-texte", v: 0.45, quoi: "« CAMERA » barré en or" },
  { t: 2.45, e: "swoosh-texte", v: 0.45, quoi: "« STUDIO » barré" },
  { t: 2.95, e: "scintillement", v: 0.55, quoi: "relance : la lumière dorée traverse le flacon" },
  { t: 3.3, e: "swoosh-texte", v: 0.45, quoi: "« LIGHTS » barré" },
  { t: 4.2, e: "swoosh-texte", v: 0.45, quoi: "« ACTORS » barré" },
  { t: 5.0, e: "whoosh-lent", v: 0.55, quoi: "retour dans la pub : gros plan sur le bouchon" },
  { t: 5.05, e: "etincelle", v: 0.5, quoi: "reflet sur les facettes" },
  { t: 6.4, e: "etincelle", v: 0.45, quoi: "plan : la goutte d'or glisse" },
  { t: 7.45, e: "glitch-doux", v: 0.55, duree: 1.4, quoi: "« is code » : le flacon passe en fil de fer" },
  { t: 8.9, e: "whoosh-rapide", v: 0.55, quoi: "coupe : « All you need: »" },
  { t: 9.94, e: "pop", v: 0.6, quoi: "carte « Your product »" },
  { t: 10.88, e: "pop", v: 0.6, quoi: "carte « Something to say »" },
  { t: 12.2, e: "riser", v: 0.5, duree: 3.0, quoi: "montée avant la carte prix (pic à 12,20 s)" },
  { t: 12.2, e: "impact", v: 0.6, quoi: "carte prix, « Genesis Studio »" },
  { t: 14.84, e: "tick", v: 0.35, duree: 1.16, quoi: "le prix compte de 0 à 7,500" },
  { t: 16.0, e: "impact", v: 0.65, quoi: "« from 7,500 FCFA » se pose" },
  { t: 16.9, e: "bass-drop", v: 0.45, quoi: "fin : logo Genesis Studio (léger)" },
  { t: 17.3, e: "pop", v: 0.55, quoi: "pastille WhatsApp +237 673 236 084" },
];

/** Clavier en fond (20 %) pendant que le code défile dans l'éditeur. */
const Clavier: React.FC = () => {
  const d = s(5.0 - 2.25);
  return (
    <Sequence from={s(2.25)} durationInFrames={d} layout="none">
      <Audio
        src={staticFile("sons/banque/effets/clavier.mp3")}
        startFrom={s(0.45)}
        volume={(f) => 0.22 * interpolate(f, [0, 6, d - 8, d], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
    </Sequence>
  );
};

export const SonsGenesisDec2: React.FC<{ dureeTotale: number }> = ({ dureeTotale }) => (
  <>
    <Audio src={staticFile("videos/genesis-2/voix.mp3")} volume={1} />
    <Musique fichier="cinematique.mp3" depuis={D2_MUSIQUE_DEPUIS} voix={timing as MotVoix[]} dureeTotale={dureeTotale / FPS} />
    <Clavier />
    {D2_COUPS.map((c, i) => (
      <Effet key={i} c={c} />
    ))}
  </>
);
