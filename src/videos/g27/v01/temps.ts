import { FPS } from "../../../config";
import type { MotVoix } from "../../../ui/temps";
import donnees from "./donnees.json";

export const MOTS: MotVoix[] = donnees.mots;
/** Hauteur du pain du haut, image par image du clip V001 (px du plateau 1440x2560). */
export const PAIN: number[] = donnees.pain;
export const DUREE_VOIX = 53.568;
export const G2701_DUREE = Math.round((DUREE_VOIX + 1.5) * FPS);

const net = (w: string) => w.toLowerCase().replace(/[.,?…\u00a0]/g, "");
/** Instant (s) où commence une suite de mots de la voix : tout le montage s'y accroche. */
const quand = (phrase: string, bord: "s" | "e" = "s") => {
  const p = phrase.split(" ").map(net);
  const i = MOTS.findIndex((_, k) => p.every((w, j) => MOTS[k + j] && net(MOTS[k + j].w) === w));
  if (i < 0) throw new Error(`« ${phrase} » introuvable dans la voix`);
  return bord === "s" ? MOTS[i].s : MOTS[i + p.length - 1].e;
};

export const T = {
  dommage: quand("Dommage"),
  ceBurger: quand("Ce burger"),
  nexiste: quand("n’existe pas") + 0.12,
  personne: quand("Personne ne l’a cuisiné"),
  filme: quand("l’a filmé"),
  pourtant: quand("Et pourtant"),
  bouche: quand("votre bouche"),
  alors: quand("Alors expliquez-moi") - 0.1,
  truc: quand("truc"),
  siFaux: quand("Si un faux"),
  faim2: quand("vous donne faim"),
  leVrai: quand("pourquoi le vrai"),
  clients: quand("celui que vos clients"),
  reagir: quand("ne fait réagir"),
  page: quand("sur votre page"),
  regardez: quand("Regardez"),
  photo: quand("Photo prise"),
  neon: quand("sous un néon"),
  assiette: quand("assiette coupée"),
  alliez: quand("Vous alliez"),
  scroller: quand("scroller"),
  onChange: quand("On change"),
  lumiere: quand("lumière"),
  la: quand("Là il a"),
  chaud: quand("il a l’air chaud"),
  bouger: quand("On le fait bouger"),
  fromage: quand("Le fromage"),
  vapeur: quand("la vapeur"),
  attendez: quand("et vous attendez"),
  fermez: quand("fermez les yeux") - 0.04,
  recette: quand("La recette") - 0.04,
  depuis: quand("depuis le début"),
  envie: quand("C’est votre envie"),
  change: quand("qui a changé"),
  etCa: quand("Et ça"),
  imaginaire: quand("imaginaire") - 0.25,
  imaginez: quand("Alors imaginez"),
  produit: quand("un produit qui existe"),
  existe: quand("qui existe Le"),
  leVotre: quand("Le vôtre"),
  envoyez: quand("Envoyez-nous"),
  whatsapp: quand("WhatsApp"),
  ratee: quand("Même une photo"),
  reste: quand("On s’occupe"),
};
