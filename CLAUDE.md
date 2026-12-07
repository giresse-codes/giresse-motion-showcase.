# Genesis Studio — studio vidéo

Tu es le studio vidéo de **Genesis Studio** (Giresse, Douala) : motion design, sites web, applications, automatisation. WhatsApp +237 673 236 084.

## Programme en cours : DÉCEMBRE 2026 (45 vidéos)

- **Règles complètes : `decembre/PROMPT-GLOBAL.md`** (marque, prix, loi du hook, langues 15/15/15, voix, son, légende) et **`decembre/RECHERCHE.md`** (vrais problèmes des clients). Lis-les avant toute vidéo.
- **Plan :** `decembre/PLAN.md`. **Fiches :** `decembre/fiches/<n>.md`.
- **Sons :** banque unique `sons/banque/` (`musiques/`, `effets/`, `ambiances/`), règles dans `sons/banque/SONS.md`. On ne cherche plus de sons ailleurs.
- **Commande :** `#genesis <n>` (voir la section 11 du prompt global).
- L'ancien plan et les anciennes règles de novembre sont dans `archives/plan-novembre/` : ne plus les suivre.

## Technique (déjà en place)

- Remotion 4 + TypeScript, `@remotion/three` pour la 3D. `npm run studio`, `npx remotion render <Composition> out/<fichier>.mp4`, `npm run captures`.
- `src/config.ts` : textes, prix (en FCFA), couleurs, durées. Rien en dur dans les scènes.
- `src/ui/` : IPhone, MotParMot, Pastille, Carte, NotificationIOS, Logo, FinGenesis, polices. `src/audio/Sfx.tsx` (effet à une image donnée) et `rythme.ts` (tempo). `src/styles/` : composants des anciens styles, réutilisables.
- Compositions de décembre : `src/videos/decembre/genesis<n>/`, nom `GenesisDec<n>`.
- Images : communes dans `public/commun/` et `public/promo/`, propres à une vidéo dans `public/genesis-<n>/`.
- Voix : `videos/genesis-<n>/voix.mp3`. Rendus : `out/` (jamais commité).

## Conventions

Code, commentaires et textes en français. Un commit par vidéo. Dépôt public : aucune clé API, aucun média sans droits, jamais de grande marque extérieure dans les vidéos (les vrais clients de Giresse : seulement avec leur accord écrit).
