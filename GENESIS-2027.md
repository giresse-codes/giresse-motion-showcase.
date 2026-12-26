# Genesis Studio 2027

Nouveau départ. Ce fichier remplace tous les anciens plans et toutes les anciennes fiches. On écrit le prompt d'une vidéo au moment de la produire, une semaine à la fois, d'après les tendances du moment.

## Règles

- Grandes vidéos : environ une minute, 1080 x 1920, 30 i/s. Deux par jour.
- Langues en rotation : français, anglais, français et anglais.
- **Aucun prix**, ni à l'écran, ni dans la voix, ni dans la légende. N'importe jamais `PRIX_*` ni `DELAI_*`.
- Image 0 : déjà du mouvement, jamais de logo. L'accroche doit surprendre et se comprendre sans le son.
- Quatre mots maximum par écran, sauf l'accroche. Rien d'important dans les 150 px du haut ni les 380 px du bas.
- Chaque vidéo a sa mise en scène et ses couleurs. Couleurs franches et propres, jamais une seule qui écrase tout.
- Fin naturelle, vers WhatsApp : +237 673 236 084. Jamais de formule robotique.
- Aucune vraie marque, aucun faux résultat, aucun faux témoignage. Vrais clients : seulement avec leur accord.
- Voix : Google AI Studio. Les balises entre crochets ne s'affichent jamais.
- Sons : `sons/banque/`. Mix à -14 LUFS. Toujours rendre aussi une version sans musique, pour poser un son TikTok autorisé aux comptes pro.
- Légende courte, 3 à 5 hashtags précis (TikTok bloque à cinq).

## Veo

Seulement quand la vidéo en a besoin. Chaque plan est rangé dans `public/banque-veo/` et inscrit dans `public/banque-veo/BANQUE.md` avec son prompt. **Avant de demander un nouveau plan, cherche s'il en existe un qui convient.**

## Commande `#genesis N`

1. Lis la section « Vidéo N ». Si elle n'existe pas encore, dis-le et arrête-toi.
2. Vérifie les fichiers demandés. S'il en manque un, dis lequel et arrête-toi.
3. Composition `G27NN` dans `src/videos/g27/vNN/`, calée sur la voix. Fichiers dans `videos/g27-NN/`.
4. Rends `out/g27-NN.mp4` et `out/g27-NN-sans-musique.mp4`, écris `videos/g27-NN/legende.txt`.
5. Vérifie les images à 0, 0,5, 1, 2 et 3 s, puis une planche de toute la vidéo. Corrige, commit, push sur `genesis-2027`.

## Semaine du 28 décembre 2026

| N | Jour | Heure | Langue | Accroche | Idée | Son | Veo |
|---|---|---|---|---|---|---|---|
| 1 | Lundi 28 | 13:00 | FR | Ce burger n'existe pas. Vous avez faim quand même. | Un burger magnifique s'efface sous vos yeux. Puis on refait l'envie en trois gestes : lumière, mouvement, son. | Voix + grésillement. Écran noir de 2 secondes au milieu. | Veo : V001 et V002 |
| 2 | Lundi 28 | 20:00 | EN | Your ad has 3 seconds. You spent them on your logo. | Deux pubs du même salon de coiffure jouent côte à côte. À gauche le logo tourne, et les pouces glissent. À droite, une coupe se transforme dès la première image. | Beat net. Le côté gauche sonne creux, le droit claque. | Sans Veo |
| 3 | Mardi 29 | 13:00 | MIX | She asked at 9:02 pm. Vous avez répondu le lendemain. | Une bulle de message attend dans une boutique vide. L'horloge s'emballe, la bulle vieillit, puis une autre boutique répond. On montre la page qui répond toute seule la nuit. | Tic-tac qui accélère, puis silence. | Sans Veo |
| 4 | Mardi 29 | 20:00 | FR | Il y a une erreur dans cette pub. Elle fait fuir vos clients. | Une pub de baskets superbe, vraiment superbe. On la rejoue trois fois avant de révéler l'erreur : personne ne sait comment commander. | Effet jeu télé, buzzer, puis révélation. | Veo : V003, basket en couleur |
| 5 | Mercredi 30 | 13:00 | EN | This shop closed at 6. It sold until midnight. | Une rue en 3D. Les rideaux tombent partout, sauf une vitrine qui reste allumée : son site. Les commandes sortent par la fenêtre. | Ambiance de rue, notifications espacées. | Sans Veo |
| 6 | Mercredi 30 | 20:00 | MIX | We made an ad for a brand that doesn't exist. Devinez ce qu'elle vend. | Couleurs, matière, éclaboussures : le public devine avant la fin. Le produit n'apparaît qu'à la dernière image, un jus de mangue. | Percussions liquides, montée, coupure. | Veo : V004, jus et éclaboussure |
| 7 | Jeudi 31 | 13:00 | FR | Citez une seule de vos publications de 2026. | Un an de publications défile à toute vitesse sur un mur, puis tout s'arrête. Il n'en reste qu'une, celle qui bougeait. | Son de bilan d'année, défilement de papier. | Sans Veo |
| 8 | Jeudi 31 | 18:00 | EN | Two stands. Same product. Only one has a queue. | Deux stands identiques vus du ciel, une foule miniature en 3D. On change une seule chose sur le stand vide et la foule traverse. | Foule qui change de côté dans les écouteurs. | Sans Veo |
| 9 | Vendredi 1er | 13:00 | MIX | New year. Même flyer ? | Le flyer de l'an dernier est collé au mur. Il se décolle, se plie, sort du cadre et devient une pub qui marche toute seule. | Papier, puis beat de fête. | Sans Veo |
| 10 | Vendredi 1er | 20:00 | FR | Coupez le son. Maintenant, remettez-le. | La même scène deux fois, muette puis sonore. Le public joue avec son propre téléphone. | Tout le sujet est là : bruitages très proches. | Réutilise V002 et V004 |
| 11 | Samedi 2 | 15:00 | EN | Watch a website build itself in 40 seconds. | Un écran blanc. Les blocs tombent, s'empilent, prennent couleur, et on finit par commander sur le site terminé. | Chaque bloc tombe sur un temps. | Sans Veo |
| 12 | Samedi 2 | 20:00 | MIX | Everybody saw it. Personne ne s'en souvient. | On donne un nom au problème : la pub fantôme. Elle traverse les écrans, transparente, jusqu'à ce qu'on lui rende un corps. | Ambiance de maison hantée, drôle, pas sombre. | Réutilise V003 |
| 13 | Dimanche 3 | 9:00 | FR | Votre client vous cherche. Il vient de trouver votre voisin. | Un point avance sur une carte en 3D, passe devant votre porte et entre chez le concurrent, parce que lui apparaît dans la recherche. | Pas dans la rue, puis clochette de porte. | Sans Veo |
| 14 | Dimanche 3 | 20:00 | EN | Give us the most boring object you own. | Un seau en plastique reçoit une bande-annonce de cinéma. On finit par demander l'objet suivant en commentaire : la semaine d'après part de leurs réponses. | Bande-annonce épique pour un seau. | Veo : V005, le seau |

## Vidéo 1

### Voix off
```
[confiant, presque un secret] Vous avez faim, là ? [amusé] Dommage. Ce burger n'existe pas.

[calme] Personne ne l'a cuisiné. Personne ne l'a filmé. Et pourtant, votre bouche a déjà réagi.

[curieux] Alors expliquez-moi un truc. Si un faux burger vous donne faim… pourquoi le vrai, celui que vos clients adorent, ne fait réagir personne sur votre page ?

[pause] [direct] Regardez. Même burger. Photo prise en vitesse, sous un néon, assiette coupée. [petit rire] Vous alliez déjà scroller.

[plus vif] On change la lumière. [gourmand] Là, il a l'air chaud.

[ça monte] On le fait bouger. Le fromage s'étire, la vapeur monte, et vous attendez la suite.

[tout bas] Maintenant, fermez les yeux. [pause] Écoutez. [murmuré] Ça grille.

[posé] La recette est la même depuis le début. C'est votre envie qui a changé.

[chaleureux] Et ça, on vient de le faire avec un burger imaginaire. [sourire] Alors imaginez avec un produit qui existe. Le vôtre.

[complice] Envoyez-nous sa photo sur WhatsApp. Même une photo ratée. On s'occupe du reste.
```
### Consigne de voix
Voix d'homme, 30 ans environ, français naturel, proche du micro. Il parle à un ami commerçant, il sourit dans la voix, jamais ton de présentateur télé. Rythme vif au début, il ralentit vraiment sur « fermez les yeux ». Il respecte les pauses.

### Légende
```
Ce burger n'existe pas. Et vous avez faim quand même 🍔
Quel produit on rend irrésistible en premier ?

#publicite #motiondesign #restaurant #entrepreneur #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 1, « Ce burger n'existe pas ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-01/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V001-burger-couches-jaune.mp4
- public/banque-veo/V002-burger-fromage-corail.mp4
- public/banque-veo/I003-burger-photo-ratee.png
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2701, dossier src/videos/g27/v01/.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Vous avez faim » : V001 plein écran dès l'image 0, déjà en mouvement (démarre le clip à 1 s, quand les couches se séparent). Aucun fondu, aucun logo. Texte géant : VOUS AVEZ FAIM ?
2. « n'existe pas » : le burger se désagrège en petits carrés de couleur qui tombent. Il reste le socle jaune vide, refait en code avec le même jaune et la même ombre. Texte : CE BURGER N'EXISTE PAS.
3. « Personne ne l'a cuisiné » : les carrés remontent et reforment le burger. Aucun texte.
4. « Alors expliquez-moi un truc » : le jaune bascule en bleu cobalt. Texte : ET LE VÔTRE ?
5. « Regardez. Même burger » : I003 arrive comme une publication dans un fil générique. Au moment de « scroller », un pouce la chasse vers le haut. Son : glissement sec.
6. « On change la lumière » : la même photo revient. Un faisceau passe de gauche à droite et révèle V001, burger complet (clip à partir de 6,5 s, puis arrêt sur image). Texte : LUMIÈRE.
7. « On le fait bouger » : V002 plein écran, fond corail. Texte : MOUVEMENT.
8. « fermez les yeux » : noir complet jusqu'à la fin de « Ça grille ». Seul le grésillement de V002 monte. Petit texte blanc au centre : MONTEZ LE SON.
9. « La recette est la même » : retour brutal de la couleur, trois bandes verticales (I003, V001, V002) côte à côte.
10. « un produit qui existe » : le socle vide revient, fond vert vif, un projecteur l'éclaire. Texte : LE VÔTRE.
11. « Envoyez-nous sa photo » : une photo floue se pose sur le socle et devient nette. Logo Genesis Studio + WhatsApp +237 673 236 084, fixe pendant la dernière seconde.

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, en dehors du texte 2. Rien dans les 380 pixels du bas ni les 150 du haut, sauf images de fond.
- Sous-titres mot à mot, petits, au-dessus de la zone des boutons. N'affiche jamais les balises entre crochets.
- Couleurs franches et propres : jaune, cobalt, corail, vert. Pas de fond noir en dehors du plan 8. Pas de violet, pas de néon, pas de verre flou.
- Un changement visible au moins toutes les 2 secondes, sauf au plan 8.
- Aucune vraie marque, aucune vraie interface.

SON
Pioche seulement dans sons/banque/. Pas de musique avant « On change la lumière », puis ludique.mp3 très bas sous la voix. Silence total de musique au plan 8. Impact sur « n'existe pas » et sur le retour de la couleur. Mix final à -14 LUFS.
Rends deux fichiers : out/g27-01.mp4 (complet) et out/g27-01-sans-musique.mp4 (voix + bruitages), pour que je puisse poser un son TikTok dessous.

AVANT DE ME LE DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. Le burger doit occuper l'écran dès la première image, chaque texte se lire en une seconde, et rien ne doit passer sous les boutons TikTok. Corrige, écris videos/g27-01/legende.txt, puis commit et push sur genesis-2027.
```
