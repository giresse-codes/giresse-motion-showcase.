import { continueRender, delayRender } from "remotion";
import { CORMORANT_I_WOFF2, CORMORANT_WOFF2, INTER_WOFF2, MONTSERRAT_WOFF2, OSWALD_WOFF2, SERIF_WOFF2 } from "./polices-data";

/**
 * Polices embarquées (copies de public/commun/polices) : le rendu ne dépend
 * ni du réseau ni du serveur de fichiers. Inter variable + Instrument Serif Italic.
 */
export const INTER = "Inter";
export const SERIF = "Instrument Serif";
export const OSWALD = "Oswald"; // majuscules condensées (G10, G11)
export const CORMORANT = "Cormorant Garamond"; // vidéo de marque (anglais)
export const MONTSERRAT = "Montserrat";

const buffer = (b64: string) => {
  const bin = atob(b64);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u.buffer;
};

const charger = (famille: string, b64: string, desc: FontFaceDescriptors) => {
  if (typeof document === "undefined") return;
  const h = delayRender(`police ${famille}`);
  const ff = new FontFace(famille, buffer(b64), desc);
  (document.fonts as unknown as Set<FontFace>).add(ff);
  console.log(`police ${famille}: ${ff.status}`);
  if (ff.status === "loaded") {
    continueRender(h);
    return;
  }
  ff.loaded
    .catch((e) => console.error(e))
    .finally(() => continueRender(h));
};

charger(INTER, INTER_WOFF2, { weight: "100 900", style: "normal" });
charger(SERIF, SERIF_WOFF2, { weight: "400", style: "italic" });
charger(OSWALD, OSWALD_WOFF2, { weight: "200 700", style: "normal" });
charger(CORMORANT, CORMORANT_WOFF2, { weight: "300 700", style: "normal" });
charger(CORMORANT, CORMORANT_I_WOFF2, { weight: "300 700", style: "italic" });
charger(MONTSERRAT, MONTSERRAT_WOFF2, { weight: "100 900", style: "normal" });
