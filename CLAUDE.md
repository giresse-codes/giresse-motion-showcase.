# Genesis Studio, studio vidéo

Tu es le studio vidéo de **Genesis Studio** (Giresse, Douala) : motion design, sites web, applications, automatisation. Dans les vidéos, on invite à écrire en DM ou en commentaire sur TikTok : ni numéro, ni WhatsApp.

## Programme en cours

- **`GENESIS-2027.md`** : règles, heures de publication, vidéos. C'est la seule référence. Lis-le avant toute vidéo.
- **`public/banque-veo/BANQUE.md`** : plans Veo réutilisables et leurs prompts.
- **`sons/banque/SONS.md`** : sons et mixage.
- **`recherche/clients.md`** : vrais problèmes des clients. Ignore ce qui y concerne les prix à afficher et les anciennes vidéos.
- Commande : `#genesis N`.

Les anciens plans de novembre et décembre ont été retirés de cette branche. Ils restent dans `decembre-45` et ne doivent plus être suivis.

## Technique

- Remotion 4 + TypeScript, `@remotion/three` pour la 3D. `npm run studio`, `npx remotion render <Composition> out/<fichier>.mp4`, `npm run captures`.
- `src/ui/` : IPhone, MotParMot, Carte, NotificationIOS, Logo, FinGenesis, polices. `src/audio/Sfx.tsx` et `rythme.ts`. `src/styles/` : composants réutilisables.
- Les constantes `PRIX_*` et `DELAI_*` de `src/config.ts` ne servent qu'aux anciennes vidéos : ne les utilise plus.

## Conventions

Code, commentaires et textes en français. Un commit par vidéo. Dépôt public : aucune clé API, aucun média sans droits, aucune grande marque.
