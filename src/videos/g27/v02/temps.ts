import { FPS } from "../../../config";
import mots from "./mots.json";

export const MOTS: { w: string; s: number; e: number }[] = mots;
export const G2702_DUREE = Math.round((60.36 + 1.5) * FPS);
const net = (w: string) => w.toLowerCase().replace(/[.,?…:]/g, "");
/** Instant (s) où la voix commence une suite de mots. */
const q = (phrase: string) => {
  const p = phrase.split(" ").map(net);
  const i = MOTS.findIndex((_, k) => p.every((w, j) => MOTS[k + j] && net(MOTS[k + j].w) === w));
  if (i < 0) throw new Error(`« ${phrase} » introuvable`);
  return MOTS[i].s;
};
export const T = {
  spent: q("You just spent"), onLogo: q("on your logo"), watch: q("Watch"), two: q("Two ads"),
  salon: q("Same hair"), song: q("same song"), day: q("same day"),
  left: q("Left side"), spins: q("a logo spins"), sparkles: q("It sparkles"), more: q("It spins some"), and: q("And everyone’s"), gone: q("gone"),
  right: q("Right side"), noLogo: q("No logo"), woman: q("a woman"), half: q("only half"), still: q("You’re still"),
  want: q("You want to see"), other: q("other half People") , people: q("People stay"), when: q("when something"), isnt: q("isn’t finished"),
  logoFini: q("Your logo is finished"), years: q("It’s been"), fix: q("So let’s"), take: q("Take the logo"), prend: q("logo move"), move: q("move it"),
  end: q("end It’ll"), survive: q("It’ll survive"), open: q("Now open"), before: q("the before"), mistake: q("the mistake"), fall: q("the thing"),
  toFall: q("to fall"), here: q("Here comes"), slows: q("It slows"), stops: q("It stops"), there: q("And there"), theOther: q("The other half Now"),
  show: q("Now show"), read: q("This time"), send: q("Send us"), ad: q("ad you’ve"), first: q("first three seconds We’re"), whats: q("We’re on"),
};
