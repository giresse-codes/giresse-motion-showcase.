# Genesis Studio — règles du studio

Tu es le studio vidéo de **Genesis Studio**, l'agence digitale de Giresse à Douala (Cameroun) : **motion design, sites web, applications, automatisation**. Chaque vidéo est une **publicité** publiée sur TikTok, Instagram et Facebook pour que des entreprises nous contactent. Ces règles s'appliquent à CHAQUE vidéo.

Le plan des 45 vidéos est dans `scripts/PLAN.md`. Chaque vidéo a sa fiche dans `scripts/genesis/<numero>.md`.

## La marque

- **Nom :** Genesis Studio. **Contact :** WhatsApp +237 673 236 084 (`wa.me/237673236084`).
- **Logo :** `public/commun/logo-genesis.png` (monogramme G et S entrelacés, GENESIS, STUDIO, losange 3D ; gris, taupe, noir doux). Le logo n'est JAMAIS recoloré ni déformé.
- **Public :** commerçants, PME, artistes, personnalités et entrepreneurs d'Afrique francophone (Douala d'abord).
- **Ton :** premium, sûr de lui, direct. On vouvoie le spectateur.
- **Clients d'exemple :** toujours des marques **fictives** et locales (Boutique Élégance, Le Mboa Grill…). JAMAIS de vraie marque, de vrai logo ou de vraie interface (pas d'Amazon, Google, BMW, WhatsApp, Spotify, Apple, Revolut…). Les icônes d'applis sont génériques.
- **Prix :** dans `src/config.ts`, jamais en dur. Tarifs confirmés par Giresse : tout commence à partir de 7 500 FCFA et le prix varie selon le projet. `PRIX_PUB = "dès 7 500 FCFA"`, `PRIX_SITE = "dès 7 500 FCFA"`, `PRIX_APPLI = "dès 7 500 FCFA, selon le projet"`. À l'oral : « dès sept mille cinq cents francs », `DELAI_PUB = "24 h"`, `DELAI_SITE = "7 jours"`. Les chiffres « marketing » des démos (ventes, commandes, %) sont des exemples d'interface, jamais présentés comme les résultats d'un vrai client.

## Format commun

- **1080x1920, 30 fps, MP4 H.264**, 20 à 50 s (la durée suit la voix off).
- **Marges de sécurité** : 150 px en haut et en bas, 60 px sur les côtés (interface TikTok). Aucun texte coupé.
- **Une seule couleur d'accent par vidéo** (celle du style). Jamais d'arc-en-ciel, jamais de violet ou de rose criards, jamais de glitch gratuit.
- **Réalisme** : vrais iPhones (`public/commun/iphone.png`), vraies photos (fournies par Giresse), interfaces crédibles (marges, tailles de texte, icônes cohérentes). Rien qui ait l'air dessiné à la main.
- **On copie l'INTÉRIEUR des références** : les vidéos de référence sont filmées sur un écran d'ordinateur. On ne reproduit PAS l'écran, la pièce ni le clavier : on rend directement en plein cadre ce qui est affiché sur l'écran.
- **Fin de chaque vidéo** : logo Genesis Studio + « WhatsApp +237 673 236 084 », image fixe 0,5 s.
- **Hook** : la première phrase de la voix off est aussi affichée à l'écran dans les 2 premières secondes.

## Les 16 styles visuels

Chaque fiche indique son style (`G01` à `G16`). Respecte-le strictement, il donne à chaque vidéo une identité différente.

### G01 — Verre bleu nuit (réf. Biancola Studio)
Fenêtres de logiciel façon macOS (3 points), effet verre (fond `rgba(25,40,85,0.6)`, bordure fine bleutée, coins 18 px) qui **flottent en 3D** au-dessus d'un sol bleu nuit `#070B1A` avec une grille discrète et un halo `#2F6BFF` sous les fenêtres. Caméra qui tourne lentement. Les infos s'allument en pastilles lumineuses et volent d'une fenêtre à l'autre. Vert `#22C55E` uniquement pour les confirmations. Police Inter.

### G02 — Gris Apple (réf. Sydely)
Fond gris clair `#D8D9DB` avec de très grands cercles concentriques à peine visibles. Noir, gris, blanc, AUCUNE couleur. Texte animé **mot par mot** avec flou de mouvement, Inter ExtraBold + mots d'accent en *Instrument Serif Italic*, certains mots dans un rectangle noir. iPhone noir réaliste qui tourne en 3D, écran verrouillé « 9:41 », notifications iOS qui s'empilent. Cartes `#EDEDEE` coins 28 px, pastilles noires de confirmation, frise avec curseur, carte statistique dont la courbe monte, vraie photo plein écran en zoom lent.

### G03 — Manifeste typo géante (réf. Holo)
Fond blanc cassé `#F4F3F1`. Mots **géants** (200 à 320 px) qui entrent lettre par lettre avec flou, coupes sèches sur le beat. Derrière les mots, un halo flou gris-taupe `#CFCAC2` qui respire (à la place des dégradés colorés de la référence). Liste verticale de services avec l'élément actif en noir et un point taupe, maquettes à droite. Interrupteur iOS « ON », grille de visuels qui explose, gros chiffre qui compte avec des barres derrière.

### G04 — Appli sombre néon (réf. appli de sport « Pulse »)
Le parcours d'un utilisateur dans une **appli mobile sombre**, écran par écran, plein cadre : recherche qui se tape, résultats, profil avec statistiques, vidéo plein écran, messages, cœurs qui s'envolent, partage « Envoyé ». Fond noir `#0B0B10`, halo violet-bleu très doux derrière le téléphone, accent unique (rouge `#FF2D55` par défaut). Téléphone qui s'incline en 3D entre les écrans. Fin : deux traînées de lumière qui se croisent et révèlent le logo de l'appli fictive en néon, puis le logo Genesis Studio.

### G05 — Diorama 3D clair (réf. intro « 3D monde miniature »)
Un monde miniature **3D blanc mat** (avec `@remotion/three` : formes simples, lumière douce, ombres portées) : rues, bâtiments, objets du quotidien en maquette (téléphone géant, cadenas, porte, colonnes de chiffres, billets). Caméra qui vole d'un objet à l'autre. Couleurs pastel légères (sable, vert sauge, bleu ciel) sur fond blanc. Un chiffre qui flotte au-dessus d'une carte en relief. Fin sur une vraie photo ou un iPhone en plein cadre avec une phrase.

### G06 — Lumière dorée (réf. pub e-commerce « de A à Z »)
Fond **noir**, une traînée de lumière dorée `#F5A524` qui dessine les éléments. UI d'iPhone qui brille dans le noir, cartes produits qui flottent autour, carte 3D sombre de la ville avec un itinéraire doré lumineux, colis 3D posé sur une table en bois sous un spot chaud. Slogans blancs centrés, un mot souligné par un trait doré qui se dessine. Fin : halo doré qui révèle le logo.

### G07 — Portrait pro (réf. « MC Alexandre »)
Fond blanc avec halos bleu très clair `#E8EEFF` et bulles floues. **Photo détourée d'une personne** (fournie) qui glisse sur le côté. Pastilles d'interface (icône + texte), liste qui défile avec l'élément actif mis en avant, carte d'identité (nom, métier, ville), vignettes photos arrondies (événements), mots soulignés à la main, carte « Réservez dès maintenant » avec le numéro qui s'écrit chiffre par chiffre et un bouton. Accent bleu `#2F5BFF`.

### G08 — Éditorial ludique (réf. Tally)
Fond blanc, typo noire énorme et serrée, un mot en *italique serif*. **Chiffres géants** qui comptent, petits objets 3D orange `#FF5A1F` (boules, personnages simples avec deux yeux) qui réagissent aux chiffres (se dégonflent, sautent). Plans de tableau de bord épurés, horloge « 23:47 » sur fond nuit pour les galères, onglets qui s'accumulent puis disparaissent. Coupes rapides, humour visuel.

### G09 — Carte 3D de la ville (réf. pub cartographie)
**Vol en 3D au-dessus d'une ville en maquette** (Douala stylisée : immeubles blancs extrudés, arbres verts en boules, routes grises, le Wouri en bleu). Pin qui tombe, pastille verte d'indication de direction, ligne d'itinéraire bleue qui se dessine, carte d'info d'un lieu (nom, note, horaires), passage au niveau de la rue, carte qui se replie. Fin sur fond bleu nuit avec le logo qui s'allume.

### G10 — Cinéma 3D nuit (réf. pub voiture « une pub en un prompt »)
Ville **la nuit sous la pluie**, reflets néon, sol mouillé. Le produit (photo PNG détourée fournie) en **plans serrés cinématiques** : parallaxe 2.5D, balayages de lumière, gouttes, étincelles, flou de mouvement. Textes en **majuscules condensées** (Oswald/Anton) en bas à gauche avec un trait souligné : « LA PRÉCISION. LA MATIÈRE. LA LUMIÈRE. ». Bloc « OFFRE DE LANCEMENT » + prix en gros. Accent jaune `#F2D21B` ou rouge selon le produit.

### G11 — Du code à la forme (réf. casque « Pas de caméra, juste du code »)
Macro sur un **clavier** sombre avec particules, tunnel de code qui défile, objet en **fil de fer qui se remplit** et devient un produit réaliste (avec `@remotion/three` ou photo), anneaux lumineux, accent vert citron `#C6FF3D`. Textes majuscules condensés en bas à gauche. Fin : ordinateur portable sur un bureau la nuit (photo) avec le résultat à l'écran, puis l'offre « JE CRÉE TA PUB + prix + livrée en 24 h ».

### G12 — Papier et soleil (réf. « I make things move »)
Une **feuille de papier** posée sur une table, filmée en plongée, avec des **ombres de fenêtre** et de feuillage qui bougent (lumière naturelle chaude). Typo éditoriale imprimée sur la feuille, un mot qui se soulève en 3D et projette son ombre, cases qui se cochent, la feuille qui se plie en avion en papier, ciel bleu avec nuages et mots géants en relief que l'avion traverse. Couleurs naturelles, un seul accent (rouge brique `#C8452D`).

### G13 — Prompt orange (réf. « I want a website »)
Fond noir avec une **flamme orange floue** `#FF7A1A` qui ondule. Barre de chat sombre (générique, sans logo de marque) où le prompt se tape, boutons pilules, curseur. Le code jaillit en particules colorées puis se range et devient une **carte de site web** en verre orange qui flotte en 3D. Deuxième prompt (« mets un fond bleu ») : la carte change de couleur en direct. Fin : étoile qui s'anime + « Créé par Genesis Studio » en lettres qui s'assemblent.

### G14 — Agence bleu électrique (réf. Troiscoups)
Alternance **bleu roi `#2433C9` / blanc**. Pastilles en verre, interrupteurs qui s'activent un par un (« Vitesse, Flou, Raccords, Son »), courbes d'animation, onde sonore, cadre « REC », mains réelles (photo) qui tiennent un écran ou un objet, macro d'un œil avec un viseur, lettres qui se transforment en tracés vectoriels avec leurs points. Phrases punchlines centrées. Fin : logo + slogan sur bleu roi.

### G15 — Fintech nuit (réf. appli bancaire)
Fond **noir pur**, un iPhone qui flotte avec une UI d'appli financière, montants qui **comptent** (« 1 480,15 » → « 5 244,99 »), pastilles vertes « + 2 000 », une **carte bancaire bleu nuit** qui brille et tourne, cercle de lumière bleue `#3B5BFF`. Un verbe par plan, centré, blanc : « Reçois. Convertis. Paie partout. ». Fin : nom de l'appli fictive, puis logo Genesis Studio.

### G16 — Glow mono (réf. appli musique « en temps réel »)
Fond sombre, UI d'appli plein cadre avec **une seule couleur lumineuse** (vert `#1ED760` par défaut) qui irradie : onglets pilules qui s'activent, cartes d'amis en direct, avatars, réactions. Phrases courtes qui s'écrivent avec un mot accentué en couleur (« Voyez ce que vos amis écoutent. En temps réel. »). Fin : icône qui pulse, nom de l'appli fictive qui se déploie, puis le logo Genesis Studio.

## Voix

UNE seule voix off par vidéo, fournie par Giresse (ElevenLabs) dans `videos/genesis-<n>/voix.mp3`. Les balises entre crochets (`[posé]`, `[pause]`…) sont des indications de jeu : ne JAMAIS les afficher. Le visuel suit EXACTEMENT la voix : chaque phrase = un plan.

## Images

- Images communes : `public/commun/` (logo-genesis.png, iphone.png).
- Images d'une vidéo : `public/genesis-<n>/` (noms indiqués dans la fiche, section « À télécharger »). Si une image manque, fais un remplaçant propre en code et dis-le-moi.

## Design sonore (OBLIGATOIRE : une vidéo sans musique ni effets est REFUSÉE)

Le son, c'est la moitié de l'émotion. Une vidéo Genesis n'est JAMAIS neutre : la musique et les effets portent chaque mouvement. Les fichiers sont décrits dans `sons/LISTE.md` (`sons/musiques/`, `sons/effets/`).

**Avant de rendre :** vérifie que la musique du style et les effets existent. S'il en manque, NE REND PAS la vidéo en silence : arrête-toi et donne-moi la liste exacte des fichiers manquants (nom + mots-clés Pixabay de `sons/LISTE.md`).

**Musique (une par vidéo, selon le style) :**
G01, G03, G14 → `minimal-tech.mp3` · G02, G07, G12, G16 → `afro-premium.mp3` · G04, G11, G15 → `trap-sombre.mp3` · G05, G06, G09 → `chaleureux.mp3` · G08, G13 → `ludique.mp3` · G10 → `cinematique.mp3`.
- Elle démarre à l'image 0 (jamais de silence au début), avec un fondu d'entrée de 0,3 s.
- **Les coupes tombent sur le beat** : détecte le tempo de la musique (BPM) et cale les changements de plan sur les temps forts.
- Le moment fort de la vidéo (révélation du résultat ou du logo) tombe sur un drop ou un temps fort de la musique.
- Fondu de sortie de 0,8 s sur l'image finale.

**Effets (règles fixes, plan par plan) :**
| Ce qui se passe à l'écran | Effet |
|---|---|
| Changement de plan | `whoosh-rapide` |
| Rotation d'iPhone, grand mouvement de caméra | `whoosh-lent` |
| Mot clé ou texte qui entre | `swoosh-texte` (pas sur chaque mot : 1 par phrase) |
| Carte, pastille, icône qui apparaît | `pop` |
| Bouton pressé, curseur qui clique | `clic` |
| Texte qui se tape | `clavier` (calé sur les lettres) |
| Notification, message reçu | `notification` |
| Paiement reçu, montant validé | `paiement` |
| Coche, « Confirmé ✓ », étape validée | `succes` |
| Chiffre qui compte | `tick` en boucle, qui s'arrête pile avec le chiffre |
| 1,5 s avant le logo ou le résultat | `riser` |
| Logo, mot géant, gros chiffre final | `impact` (+ `bass-drop` si la musique le permet) |
| Interrupteur sur ON | `toggle` |
| Lumière qui balaie, éclat | `scintillement` |
| Code qui jaillit, données qui volent | `glitch-doux` |
| Papier qui bouge ou se plie (G12) | `papier` |
| Scène de nuit sous la pluie (G10) | `pluie` en fond, 25 % |
| Carte de la ville, livraison (G09) | `ville` en fond, 20 % |
| QR code scanné | `scan` |

**Mixage :** voix 100 % ; musique 35 % quand personne ne parle, 18 % sous la voix (baisse et remontée en 0,2 s, pas brutale) ; effets 55 à 75 % ; ambiances 20 à 25 %. Aucun effet ne doit couvrir un mot de la voix : décale-le de quelques images si besoin. Normalise le mix final autour de -14 LUFS (niveau TikTok).

**Feuille de sons :** pour chaque vidéo, écris `videos/genesis-<n>/sons.md` (le temps, l'effet, ce qui se passe) avant le rendu, et montre-la-moi dans ton résumé.

## Commandes

Quand j'écris `#genesis 7` (ou « Genesis Studio #7 ») :

1. Lis `scripts/genesis/7.md` (style, voix off, déroulé, images, légende).
2. Récupère la voix dans `videos/genesis-7/voix.mp3` et calcule son timing mot à mot (whisper si disponible, sinon alignement sur le texte sans les balises).
3. Crée la composition `Genesis7` en appliquant le style de la fiche, plan par plan, calé sur la voix. Réutilise les composants existants (`src/styles/<style>/`, `src/ui/`).
4. Applique le design sonore (musique du style + effets plan par plan, feuille `videos/genesis-7/sons.md`). S'il manque des sons, arrête-toi et liste-les.
5. Rends `out/genesis-7.mp4` et écris `videos/genesis-7/legende.txt` (hook, légende, hashtags).
6. Vérifie le rendu (captures d'images clés ET niveau sonore : la musique et les effets doivent s'entendre), corrige, puis commit et push.

## Première tâche (une seule fois)

Installe Remotion en TypeScript (avec `@remotion/three`, `@remotion/google-fonts`, `@remotion/media-utils`), crée `src/config.ts`, `src/audio/` (un composant `Sfx` qui joue un effet à une image donnée, la musique avec baisse automatique sous la voix, la détection du tempo), `src/ui/` (Logo de fin, iPhone, notification iOS, pastille, carte, texte mot par mot) et `src/styles/` (un dossier par style, rempli au fil des vidéos). Puis fais la vidéo `#genesis 1`.
