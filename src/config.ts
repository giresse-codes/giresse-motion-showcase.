/**
 * GenesisMessagePaiement — tous les textes, prix, noms et timings sont ici.
 *
 * Syntaxe des textes animés :
 *   *mot*        → mot d'accent (Instrument Serif Italic). Peut couvrir plusieurs mots : *tout seul.*
 *   [mot]        → mot surligné par un rectangle noir, texte blanc. Combinable : [*dès*]
 *   \n           → retour à la ligne
 */

export const VIDEO = {
  id: 'GenesisMessagePaiement',
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 42,
  /** Marges de sécurité (interface TikTok) */
  safeTop: 150,
  safeBottom: 150,
} as const;

export const MARQUE = {
  nom: 'Genesis Studio',
  whatsapp: '+237 673 236 084',
  whatsappLabel: 'WhatsApp',
  logo: 'logo-genesis.png',
} as const;

export const MONNAIE = '$';
export const prix = (n: number) => `${n.toLocaleString('fr-FR')} ${MONNAIE}`;

/** Photos (dans public/). Passées en noir et blanc pour respecter la charte monochrome. */
export const PHOTOS = {
  boutique: 'photo-boutique.jpg',
  cliente: 'photo-cliente.jpg',
  robes: 'photo-robes.jpg',
  noirEtBlanc: true,
} as const;

export const IPHONE = {
  cadre: 'iphone.png',
  /** Géométrie de public/iphone.png (px) — voir scripts/generate-assets.mjs */
  png: {w: 1040, h: 2080, screenX: 50, screenY: 30, screenW: 940, screenH: 2020, screenR: 122},
  heure: '9:41',
  date: 'samedi 14 mars',
  maintenant: 'maintenant',
} as const;

/**
 * Découpage des plans (secondes). Calé sur la voix off mesurée (34,4 s) :
 * chaque phrase est placée au début du plan correspondant (voir AUDIO.clips).
 */
export const SCENES = {
  intro: {start: 0, end: 4.0},
  message: {start: 4.0, end: 9.0},
  logo: {start: 9.0, end: 10.8},
  extraction: {start: 10.8, end: 15.6},
  facture: {start: 15.6, end: 20.0},
  paiement: {start: 20.0, end: 25.8},
  frise: {start: 25.8, end: 30.0},
  multi: {start: 30.0, end: 33.2},
  stats: {start: 33.2, end: 36.2},
  outro: {start: 36.2, end: 42.0},
} as const;

export const AUDIO = {
  voix: 'voiceover.mp3',
  musique: 'music.mp3',
  volumeVoix: 1,
  volumeMusique: 0.25,
  /**
   * Morceaux de la voix off : `at` = moment dans la vidéo (s),
   * `from`/`to` = extrait de voiceover.mp3 (s). Mesuré par transcription.
   */
  clips: [
    {at: 0.15, from: 0.0, to: 3.4}, // « Vos clients vous écrivent ? Et vous recopiez tout à la main ? »
    {at: 4.1, from: 3.7, to: 8.75}, // « Un message arrive. 20 robes wax taille M, livrées samedi à Bonapriso. »
    {at: 9.25, from: 8.8, to: 10.35}, // « Avec Genesis Studio, »
    {at: 12.7, from: 10.45, to: 11.85}, // « tout se remplit tout seul. »
    {at: 15.85, from: 12.0, to: 14.8}, // « La facture se crée. En une seconde. »
    {at: 20.05, from: 14.95, to: 20.75}, // « Votre cliente paie… 575 dollars. Reçu. »
    {at: 26.0, from: 21.0, to: 23.8}, // « La livraison se planifie. La relance aussi. »
    {at: 30.15, from: 24.1, to: 25.95}, // « Et ça, pour chaque client. »
    {at: 33.35, from: 26.1, to: 28.15}, // « Moins de saisie, plus de ventes. »
    {at: 36.25, from: 28.3, to: 34.05}, // « Genesis Studio. Du message au paiement… Écrivez-nous sur WhatsApp. »
  ],
} as const;

export const TEXTES = {
  intro1: 'Vos clients\nvous écrivent…',
  intro2: 'et vous recopiez\n[*tout*] ?',
  extraction: 'Tout se remplit\n*tout seul.*',
  facture: 'La facture se crée.\n*En une seconde.*',
  frise: 'La livraison\nse planifie.\n*La relance aussi.*',
  multi: 'Et ça, pour\n*chaque* client.',
  stats: 'Moins de saisie.\n*Plus de ventes.*',
  outro: 'Automatisez\nvotre business\n[*dès*] *aujourd’hui.*',
} as const;

export const BOUTIQUE = 'Boutique Élégance';

export const MESSAGE = {
  expediteur: BOUTIQUE,
  canal: 'WhatsApp',
  titreNotif: 'Nouveau message',
  texte: 'Bonjour, je veux 20 robes wax taille M livrées samedi à Bonapriso.',
  /**
   * Même message découpé en lignes pour la grande carte.
   * `cle` = index du champ de commande vers lequel le segment s'envole.
   * Les segments-clés doivent commencer une ligne.
   */
  lignes: [
    [{t: 'Bonjour, je veux'}],
    [{t: '20 robes', cle: 0}, {t: ' wax'}],
    [{t: 'taille M', cle: 1}, {t: ' livrées'}],
    [{t: 'samedi', cle: 2}, {t: ' à'}],
    [{t: 'Bonapriso', cle: 3}, {t: '.'}],
  ] as {t: string; cle?: number}[][],
};

export const COMMANDE = {
  titre: 'Nouvelle commande',
  sousTitre: BOUTIQUE,
  champs: [
    {label: 'Article', valeur: '20 robes wax'},
    {label: 'Taille', valeur: 'M'},
    {label: 'Livraison', valeur: 'Samedi 21 mars'},
    {label: 'Adresse', valeur: 'Bonapriso, Douala'},
  ],
};

export const FACTURE = {
  titre: 'Facture',
  numero: 'N° 2026-0187',
  date: '14 mars 2026',
  client: BOUTIQUE,
  lignes: [
    {libelle: 'Robes wax · taille M', detail: `20 × ${prix(25)}`, montant: 500},
    {libelle: 'Livraison · Bonapriso', detail: 'Samedi 21 mars', montant: 50},
    {libelle: 'Frais de service', detail: 'Genesis Studio', montant: 25},
  ],
  total: 575,
  totalLabel: 'Total',
};

export const PAIEMENT = {
  marchand: BOUTIQUE,
  reference: `Facture ${FACTURE.numero}`,
  montant: FACTURE.total,
  bouton: `Payer ${prix(FACTURE.total)}`,
  securise: 'Paiement sécurisé',
  traitement: 'Traitement…',
  paye: 'Payé',
  infos: [
    {label: 'Livraison', valeur: 'Samedi 21 mars · Bonapriso'},
    {label: 'Moyen de paiement', valeur: 'Mobile Money'},
  ],
  pastilleTitre: 'Paiement reçu',
  pastilleSous: `+${prix(FACTURE.total)}`,
};

export const FRISE = {
  etapes: [
    {titre: 'Commande', sous: 'Reçue à 9:41'},
    {titre: 'Livraison samedi', sous: 'Bonapriso'},
    {titre: 'Facture', sous: FACTURE.numero},
    {titre: 'Paiement', sous: `+${prix(FACTURE.total)}`},
    {titre: 'Relance', sous: 'Automatique'},
  ],
};

export const MULTI = {
  clients: ['Boutique Élégance', 'Maison Ndolo', 'Chez Clarisse', 'Wax & Co', 'Atelier Akwa'],
  notifs: [
    {titre: 'Nouvelle commande', texte: 'Créée automatiquement'},
    {titre: 'Facture envoyée', texte: 'Par WhatsApp'},
    {titre: 'Paiement reçu', texte: 'Reçu sur votre compte'},
  ],
};

export const STATS = {
  titre: 'Commandes traitées par semaine',
  mois: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin'],
  valeurs: [12, 17, 23, 31, 39, 48],
  pastille: '×4 en 6 mois',
};

export const OUTRO = {
  contact: `${MARQUE.whatsappLabel} ${MARQUE.whatsapp}`,
};
