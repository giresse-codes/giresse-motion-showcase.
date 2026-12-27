# Genesis Studio 2027

Nouveau départ. Ce fichier remplace tous les anciens plans et toutes les anciennes fiches. On prépare une semaine à la fois, d'après les tendances du moment.

## Règles

- Grandes vidéos : environ une minute, 1080 x 1920, 30 i/s. Deux par jour.
- Langues : français, ou français et anglais mélangés. Jamais de vidéo entièrement en anglais, le public est francophone.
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
| 2 | Lundi 28 | 20:00 | FR | Votre pub a 3 secondes. Vous les avez données à votre logo. | Deux pubs du même salon de coiffure jouent côte à côte. À gauche le logo tourne, et les pouces glissent. À droite, une coupe se transforme dès la première image. | Beat net. Le côté gauche sonne creux, le droit claque. | Sans Veo |
| 3 | Mardi 29 | 13:00 | MIX | She asked at 9:02 pm. Vous avez répondu le lendemain. | Une bulle de message attend dans une boutique vide. L'horloge s'emballe, la bulle vieillit, puis une autre boutique répond. On montre la page qui répond toute seule la nuit. | Tic-tac qui accélère, puis silence. | Sans Veo |
| 4 | Mardi 29 | 20:00 | FR | Il y a une erreur dans cette pub. Elle fait fuir vos clients. | Une pub de baskets superbe, vraiment superbe. On la rejoue trois fois avant de révéler l'erreur : personne ne sait comment commander. | Effet jeu télé, buzzer, puis révélation. | Veo : V003, basket en couleur |
| 5 | Mercredi 30 | 13:00 | FR | Cette boutique a fermé à 18 h. Elle a vendu jusqu'à minuit. | Une rue en 3D. Les rideaux tombent partout, sauf une vitrine qui reste allumée : son site. Les commandes sortent par la fenêtre. | Ambiance de rue, notifications espacées. | Sans Veo |
| 6 | Mercredi 30 | 20:00 | MIX | We made an ad for a brand that doesn't exist. Devinez ce qu'elle vend. | Couleurs, matière, éclaboussures : le public devine avant la fin. Le produit n'apparaît qu'à la dernière image, un jus de mangue. | Percussions liquides, montée, coupure. | Veo : V004 et V006, le jus |
| 7 | Jeudi 31 | 13:00 | FR | Citez une seule de vos publications de 2026. | Un an de publications défile à toute vitesse sur un mur, puis tout s'arrête. Il n'en reste qu'une, celle où il se passait quelque chose. | Son de bilan d'année, défilement de papier. | Sans Veo |
| 8 | Jeudi 31 | 18:00 | FR | Deux stands. Les mêmes beignets. Une seule file d'attente. | Deux stands identiques vus du ciel, une foule miniature en 3D. On déplace un beignet géant et la foule traverse. | Foule qui change de côté dans les écouteurs. | Sans Veo |
| 9 | Vendredi 1er | 13:00 | MIX | New year. Même flyer ? | Le flyer de l'an dernier est collé au mur. Il se décolle, se plie, sort du cadre et devient une pub qui marche toute seule. | Papier, puis beat de fête. | Sans Veo |
| 10 | Vendredi 1er | 20:00 | FR | Coupez le son. Maintenant, remettez-le. | La même scène deux fois, muette puis sonore. Le public joue avec son propre téléphone. | Tout le sujet est là : bruitages très proches. | Réutilise V002 et V004 |
| 11 | Samedi 2 | 15:00 | FR | Regardez un site se construire en 40 secondes. | Un écran blanc. Les blocs tombent, s'empilent, prennent couleur, et on finit par commander sur le site terminé. | Chaque bloc tombe sur un temps. | Sans Veo |
| 12 | Samedi 2 | 20:00 | MIX | Everybody saw it. Personne ne s'en souvient. | On donne un nom au problème : la pub fantôme. Elle traverse les écrans, transparente, jusqu'à ce qu'on lui rende un corps. | Ambiance de maison hantée, drôle, pas sombre. | Réutilise V003 |
| 13 | Dimanche 3 | 9:00 | FR | Votre client vous cherche. Il vient de trouver votre voisin. | Un point avance sur une carte en 3D, passe devant votre porte et entre chez le concurrent, parce que lui apparaît dans la recherche. | Pas dans la rue, puis clochette de porte. | Sans Veo |
| 14 | Dimanche 3 | 20:00 | FR | Donnez-nous l'objet le plus ennuyeux que vous ayez. | Un seau en plastique reçoit une bande-annonce de cinéma. On finit par demander l'objet suivant en commentaire : la semaine d'après part de leurs réponses. | Bande-annonce épique pour un seau. | Veo : V005, le seau |

## Vidéo 1 : Ce burger n'existe pas. Vous avez faim quand même.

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

## Vidéo 2 : Votre pub a 3 secondes. Vous les avez données à votre logo.

### Voix off
```
[pince-sans-rire] Votre pub a trois secondes. Vous venez de les donner à votre logo.

[joueuse] Regardez. Deux pubs. Le même salon de coiffure, la même musique, le même jour. À gauche, un logo tourne. Il brille. Il tourne encore. [plat] Et… tout le monde est parti.

[plus vite] À droite, pas de logo. Juste une femme devant le miroir, coiffée d'un seul côté. [chuchoté] Vous êtes encore là, vous. Vous voulez voir l'autre moitié.

[chaleureuse] On reste quand quelque chose n'est pas fini. Votre logo, lui, il est fini. Depuis des années.

[curieuse] Alors on répare celle de gauche. Le logo, on le met à la fin. [petit rire] Il s'en remettra. Et on ouvre sur le désordre : l'avant, le raté, le truc qui va tomber.

[sûre d'elle] Voilà le même pouce qui revient. Il ralentit. Il s'arrête.

[lentement, satisfaite] Et voilà l'autre moitié.

[amicale] Maintenant, montrez votre logo. Cette fois, on va le lire.

[chaleureuse] Envoyez-nous votre pub sur WhatsApp. On vous dit où sont ses trois premières secondes.
```
### Consigne de voix
Voix de femme, 30 ans, français naturel, humour pince-sans-rire, proche du micro. On dirait une amie qui regarde l'écran par-dessus votre épaule. Rapide, puis un vrai ralenti sur le passage chuchoté.

### Légende
```
Votre logo peut attendre. Votre client, non ⏱️
Vous avez regardé quel côté ?

#publicite #videopub #salondecoiffure #entrepreneur #motiondesign
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 2, « Votre pub a 3 secondes. Vous les avez données à votre logo. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-02/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2702, dossier src/videos/g27/v02/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « trois secondes » : écran coupé en deux dès l'image 0, les deux pubs jouent déjà. Un chrono 3, 2, 1 énorme au centre. Texte : VOTRE PUB A 3 SECONDES.
2. « à votre logo » : le logo de gauche (salon fictif « Maison Lila ») grossit jusqu'à écraser le chrono.
3. « Il tourne encore » : à gauche, des dizaines de pouces glissent vers le haut, la moitié gauche se vide et devient grise.
4. « une femme devant le miroir » : la moitié droite prend tout l'écran. Femme illustrée vue de dos, le visage n'est jamais visible. La moitié gauche de sa coiffure est défaite, l'autre est en tresses parfaites. La caméra tourne lentement.
5. « Vous voulez voir » : elle commence à se retourner, arrêt net. Texte : ATTENDEZ…
6. « On reste quand » : une barre de chargement bloquée à 90 %, un puzzle auquel il manque une pièce, une tasse au bord d'une table. Un objet par moitié de phrase.
7. « Le logo, on le met » : on revient à la pub de gauche vue comme une ligne de montage. Une main attrape le bloc logo et le dépose à la fin.
8. « le même pouce » : le pouce arrive, ralentit, s'arrête, se pose.
9. « l'autre moitié » : la coiffure terminée apparaît en entier, tour complet de la caméra. C'est la plus belle image de la vidéo.
10. « montrez votre logo » : le logo du salon, petit et propre. Texte : LÀ, ON LE LIT.
11. « Envoyez-nous » : logo Genesis Studio + WhatsApp.

COULEURS
Rose vif et crème pour le salon, vert sapin pour la ligne de montage. La moitié gauche perd sa couleur au plan 3.

SON
Pioche seulement dans sons/banque/. minimal-tech.mp3. À gauche, le son est étouffé comme derrière un mur. À droite, il est clair. Musique coupée sur le chuchotement. Mix final à -14 LUFS. Rends deux fichiers : out/g27-02.mp4 (complet) et out/g27-02-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-02/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 3 : She asked at 9:02 pm. Vous avez répondu le lendemain.

### Voix off
```
[low, intriguing] She asked at nine-oh-two pm. [sec] Vous avez répondu le lendemain.

[conteuse] Vingt et une heures deux. Elle est dans son canapé. Elle a vu votre robe, elle la veut pour samedi. Elle écrit : « Bonsoir, vous l'avez en bleu ? »

[quiet] Nine ten. Nothing. Nine twenty-five. She checks again. Still nothing.

[amusée] Vous, vous dormez. C'est normal, vous avez travaillé toute la journée.

[tense] Nine thirty-one. She opens another page. [vite] Et là, quelqu'un répond. « Oui, en bleu. Quelle taille ? »

[flat] Nine thirty-four. Sold. Just not by you.

[grimace] Le matin, vous écrivez « Bonjour, oui, disponible ». Et elle vous laisse en vu.

[brighter] So here's what we build: a page that knows your sizes, your colours and your stock. It answers while you sleep.

[chaleureuse] On rejoue la scène. Vingt et une heures deux : « Vous l'avez en bleu ? » Vingt et une heures deux : « Oui. Je vous la garde ? »

[smiling] Good night.

[complice] Dites-nous sur WhatsApp ce que vos clients demandent le plus souvent. [rire] Promis, on répond.
```
### Consigne de voix
Voix de femme, 30 ans, parfaitement bilingue, sans accent marqué dans les deux langues. Elle raconte une petite histoire du soir, avec de l'humour. Elle change de langue sans changer de voix.

### Légende
```
21 h 02, elle voulait l'acheter 💙
Vous répondez en combien de temps, honnêtement ?

#boutiqueenligne #siteweb #entrepreneur #smallbusiness #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 3, « She asked at 9:02 pm. Vous avez répondu le lendemain. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-03/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2703, dossier src/videos/g27/v03/. Textes à l'écran : dans la langue de la phrase dite à ce moment.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. "She asked" : boutique de robes en 3D, la nuit, vue à travers la vitrine. Une bulle de message lumineuse frappe la vitre dès l'image 0. Texte : 9:02 PM.
2. « le lendemain » : le soleil se lève d'un coup, la bulle est couverte de poussière. Texte : 9 H 14.
3. « Elle est dans son canapé » : retour à la nuit. Coupe d'un salon façon maison de poupée, silhouette de dos, robe bleue sur son écran.
4. "Nothing" : une grande horloge murale tourne, la bulle attend sur le comptoir et tape du pied.
5. « Vous dormez » : l'étage au-dessus de la boutique, une couette qui monte et descend.
6. "another page" : la rue pivote, une deuxième boutique s'allume. La réponse part comme un avion en papier.
7. "Sold" : un panneau SOLD tombe sur la robe bleue de l'autre boutique.
8. « elle vous laisse en vu » : deux petites coches, puis une mouche se pose dessus.
9. "what we build" : la vitrine devient une page de boutique. Tailles, couleurs et stock se rangent comme sur des cintres.
10. « On rejoue » : même plan que le 1. Cette fois la bulle entre, une réponse sort dans la même seconde. Texte : 21:02 ET 21:02.
11. "Good night" : la lampe de chevet s'éteint, la vitrine reste allumée.
12. « Dites-nous » : logo Genesis Studio + WhatsApp.

COULEURS
Bleu nuit chaud, lumière ambre, robe bleu électrique. Le matin est rose pâle. Bulles de message génériques.

SON
Pioche seulement dans sons/banque/. Aucune musique jusqu'à "what we build", seulement tick.mp3 qui accélère. Ensuite chaleureux.mp3, très bas. Mix final à -14 LUFS. Rends deux fichiers : out/g27-03.mp4 (complet) et out/g27-03-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-03/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 4 : Il y a une erreur dans cette pub. Elle fait fuir vos clients.

### Voix off
```
[défi, sourire] Il y a une erreur dans cette pub. Elle fait fuir vos clients. Vous avez trois essais.

[jeu télé] Premier passage. Regardez bien. [pause] La basket tourne, la lumière glisse, la semelle rebondit. [taquin] Alors ? La couleur ? Non.

[plus vite] Deuxième passage. Oubliez la chaussure, regardez autour. [pause] La musique ? Non plus. Le montage ? Il est propre.

[suspense] Dernier passage. Cette fois, imaginez que vous la voulez. Vous connaissez déjà votre pointure. [pause] Et maintenant ? Vous faites quoi ?

[silence] [sec] Voilà. Vous ne savez pas.

[direct] Aucun numéro, aucune adresse, même pas un « écrivez-nous ». La pub vous a donné envie, et elle est partie sans vous dire où aller.

[vif] On corrige ? Une phrase, à la fin. Trois secondes. [pause] Là. Maintenant, vous savez.

[chaleureux] Allez voir votre dernière publication. Si l'erreur y est, envoyez-la-nous sur WhatsApp.

[clin d'œil] Vous voyez ? Une phrase, et vous savez où aller.
```
### Consigne de voix
Voix d'homme, 35 ans, animateur de jeu qui s'amuse vraiment. Il taquine, il laisse le temps de chercher. Sur « Et maintenant ? », il redevient calme.

### Légende
```
Vous l'avez trouvée au combientième passage ? 👟
Soyez honnête en commentaire.

#publicite #videopub #marketingdigital #sneakers #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 4, « Il y a une erreur dans cette pub. Elle fait fuir vos clients. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-04/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V003-basket-couleur.mp4
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2704, dossier src/videos/g27/v04/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Il y a une erreur » : V003 plein écran dès l'image 0, avec un cadre rouge qui cherche partout sur l'image. Texte : TROUVEZ L'ERREUR.
2. « trois essais » : trois gros points jaunes en haut, sous la zone de sécurité.
3. « Premier passage » : V003 en entier, sans rien par-dessus. À « Non », buzzer, un point s'éteint.
4. « Deuxième passage » : V003 recadré plus large, dans un décor de rue en code. Des loupes inspectent la musique, puis le montage. Buzzer, deuxième point éteint.
5. « Dernier passage » : V003 au ralenti. La basket avance vers nous jusqu'à être à portée de main.
6. « Vous faites quoi ? » : la pub se termine, image vide couleur menthe. On reste devant le vide pendant le silence. Un petit curseur clignote.
7. « Aucun numéro » : trois formes vides en pointillés apparaissent là où il devrait y avoir un numéro, une adresse, une phrase.
8. « On corrige » : la fin de la pub se rejoue. Une phrase s'écrit : « Écrivez-nous, on vous garde votre pointure. » Les trois points se rallument en vert.
9. « Allez voir » : un fil de publications génériques, le cadre du début les scanne une à une.
10. « envoyez-la-nous » : logo Genesis Studio + WhatsApp, bien visible, jusqu'à la fin.

COULEURS
Menthe, corail et jaune. Le cadre qui cherche est rouge et disparaît dès que l'erreur est trouvée.

SON
Pioche seulement dans sons/banque/. ludique.mp3. erreur.mp3 pour les buzzers, succes.mp3 à la correction. Silence total au plan 6. Mix final à -14 LUFS. Rends deux fichiers : out/g27-04.mp4 (complet) et out/g27-04-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-04/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 5 : Cette boutique a fermé à 18 h. Elle a vendu jusqu'à minuit.

### Voix off
```
[conteur] Cette boutique a fermé à dix-huit heures. Elle a vendu jusqu'à minuit.

[curieux] Personne n'est resté. Les lumières sont éteintes, le rideau est baissé, et la patronne dîne avec ses enfants.

[joueur] Dix-neuf heures quinze. Un homme dans le bus achète une lampe. Vingt heures quarante. Quelqu'un, dans un autre pays, en commande deux. Vingt-deux heures cinq. Une femme qui n'arrive pas à dormir prend la dernière en vert.

[tout bas] Et la rue ? Vide. Les autres boutiques se sont éteintes à dix-huit heures, et elles sont restées éteintes.

[chaleureux] Celle-ci a juste une deuxième vitrine. Un site. Vous voyez la lampe. Vous la tournez. Vous choisissez la couleur, vous payez, et vous reprenez votre soirée.

[doux] Le matin, elle ouvre la porte. Les commandes l'attendent sur le comptoir. [sourire] Elle se fait d'abord un café.

[curieux] Et vous, qu'est-ce que vous vendriez cette nuit, si votre boutique n'était pas obligée de fermer ?

[chaleureux] Dites-le-nous sur WhatsApp. La vitrine, on s'en occupe.
```
### Consigne de voix
Voix d'homme, 45 ans, conteur chaleureux, français naturel. Le calme d'une histoire du soir, avec le sourire. Il savoure chaque petit détail.

### Légende
```
Le rideau était baissé. Pas les commandes 🌙
Vous vendriez quoi cette nuit ?

#boutiqueenligne #siteweb #commercant #entrepreneur #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 5, « Cette boutique a fermé à 18 h. Elle a vendu jusqu'à minuit. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-05/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2705, dossier src/videos/g27/v05/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « a fermé » : rue miniature en 3D, vue de face. Tous les rideaux de fer tombent l'un après l'autre dès l'image 0, comme des dominos. Texte : FERMÉ À 18 H.
2. « jusqu'à minuit » : une seule vitrine se rallume, orange vif. Texte : VENDU JUSQU'À MINUIT.
3. « dîne avec ses enfants » : la caméra monte à l'étage, une famille en silhouettes autour d'une table.
4. « dans le bus » : un bus traverse, une lampe jaune sort de la vitrine et saute par la fenêtre du bus.
5. « un autre pays » : la rue se plie comme une carte postale, deux lampes s'envolent avec un timbre.
6. « en vert » : une chambre sombre en haut d'un immeuble, une lampe verte s'y allume.
7. « Et la rue ? » : plan très large, toute la rue noire, une seule fenêtre orange.
8. « Un site » : la caméra entre dans la vitrine, qui devient une page de boutique. On tourne la lampe, on change trois fois sa couleur, on commande.
9. « Le matin » : lumière du matin, la porte s'ouvre, une pile de commandes attend. Une tasse se pose à côté.
10. « cette nuit » : toute la rue dans la nuit, une vitrine vide au centre. Texte : ET LA VÔTRE ?
11. « Dites-le-nous » : la vitrine s'allume avec le logo Genesis Studio + WhatsApp.

COULEURS
Rue en bleu et prune, vitrine orange, lampes jaune, corail et verte. Le matin est pêche et ciel clair.

SON
Pioche seulement dans sons/banque/. ambiance-ville.mp3 basse, paiement.mp3 pour chaque vente, chaleureux.mp3 à partir du plan 8. Mix final à -14 LUFS. Rends deux fichiers : out/g27-05.mp4 (complet) et out/g27-05-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-05/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 6 : We made an ad for a brand that doesn't exist. Devinez ce qu'elle vend.

### Voix off
```
[mysterious, smiling] We made an ad for a brand that doesn't exist. [joueuse] Devinez ce qu'elle vend.

[slow] First clue. It's cold. [frisson] Très froid. Vous voyez les gouttes ?

[curious] Second clue. It's orange. [taquine] Non, pas une orange. Ce serait trop facile.

[plus vite] Troisième indice. Ça coule, ça colle aux doigts, et quand on était petits, on en avait partout sur le tee-shirt.

[whispering] Someone in the comments already knows.

[ça monte] Dernier indice. Écoutez. [pause] [joyful] Mango! Du jus de mangue !

[amused] You just watched a whole ad… for a brand that doesn't exist. [rire] Et personne ne vous a forcé.

[confident] You stayed for the answer.

[chaleureuse] Votre produit aussi peut se faire deviner. Envoyez-nous une photo sur WhatsApp, et on cache la réponse.

[playful] And the brand name? Pick one in the comments.
```
### Consigne de voix
Voix de femme, 25 ans, bilingue, joueuse, elle s'amuse à faire deviner. Elle rit vraiment sur la fin. Même énergie en anglais et en français.

### Légende
```
Vous aviez deviné avant la fin ? 🥭
Name this brand in the comments.

#motiondesign #videopub #juice #branding #publicite
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 6, « We made an ad for a brand that doesn't exist. Devinez ce qu'elle vend. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-06/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V004-jus-eclaboussure.mp4
- public/banque-veo/V006-jus-matiere.mp4
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2706, dossier src/videos/g27/v06/. Textes à l'écran : dans la langue de la phrase dite à ce moment.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. "We made an ad" : V006 plein écran dès l'image 0, matière orange en mouvement, impossible à identifier. Texte : THIS BRAND DOESN'T EXIST.
2. « Devinez » : la matière se referme en un rond au centre d'un fond turquoise, comme un trou de serrure. Texte : DEVINEZ.
3. "It's cold" : le trou de serrure montre un très gros plan des gouttes sur le verre (recadrage serré de V004). Texte : INDICE 1.
4. "It's orange" : tout l'écran devient orange. Une orange en 3D arrive, un gros X la barre, elle roule dehors.
5. « Ça coule » : V006 de nouveau, plus serré. Un tee-shirt blanc dessiné reçoit trois taches.
6. "in the comments" : des bulles de réponses défilent : ABRICOT ? MIEL ? PEINTURE ? Aucune n'est juste.
7. « Écoutez » : écran turquoise vide, on entend seulement le liquide et les glaçons.
8. "Mango!" : V004 en entier, plein écran, éclaboussure au moment exact du mot. Texte : JUS DE MANGUE !
9. "You just watched" : la vidéo se rembobine en accéléré jusqu'au premier plan.
10. « Votre produit aussi » : le trou de serrure revient, sur une forme cachée sous un tissu.
11. « Envoyez-nous » : logo Genesis Studio + WhatsApp, puis une étiquette vide. Texte : NAME IT.

COULEURS
Turquoise et orange, avec un peu de blanc. Rien d'autre.

SON
Pioche seulement dans sons/banque/. Percussions légères tirées de ludique.mp3, coupées net au plan 7. Le son de V004 passe au premier plan au plan 8. Mix final à -14 LUFS. Rends deux fichiers : out/g27-06.mp4 (complet) et out/g27-06-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-06/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 7 : Citez une seule de vos publications de 2026.

### Voix off
```
[direct, sourire] Citez une seule de vos publications de 2026. [pause] Une seule. Prenez votre temps.

[faussement gentil] Allez, je vous aide. Il y a eu la photo du produit sur la table. Et la photo du produit… sur l'autre table. Il y a eu « Bonne fête à toutes les mamans ». Et « Nous sommes ouverts ».

[accélère] Janvier, février, mars, ça défile, avril, mai, l'été, la rentrée, décembre. [stop] Attendez.

[doux] Revenez en arrière. Celle-là.

[curieux] Quinze secondes, un peu floues. Quelqu'un rit derrière la caméra. Vous emballez une commande trop vite, et le ruban vous explose dans les mains.

[amusé] Vous aviez hésité à la publier. Et c'est la seule dont vos clients vous ont reparlé.

[posé] Il s'y passait quelque chose. On voulait voir la suite.

[élan] Alors en 2027, gardez le ruban. Et laissez les tables tranquilles. [rire] Elles ont eu leur année.

[chaleureux] Pour vos prochaines vidéos, on est sur WhatsApp. Et dites-nous en commentaire : la vôtre, c'était laquelle ?
```
### Consigne de voix
Voix d'homme, 30 ans, copain un peu moqueur mais tendre. Il parle vite pendant le défilé des mois, puis s'arrête net et s'adoucit.

### Légende
```
La photo du produit sur la table. Encore. 🎀
Votre seule publication mémorable de 2026, c'était laquelle ?

#bilan2026 #entrepreneur #communitymanager #publicite #marketing
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 7, « Citez une seule de vos publications de 2026. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-07/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2707, dossier src/videos/g27/v07/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Citez une seule » : un mur immense couvert de centaines de petites publications génériques, la caméra le survole déjà à toute vitesse à l'image 0. Texte : CITEZ-EN UNE.
2. « Prenez votre temps » : arrêt brutal. Toutes les vignettes sont floues. Un point d'interrogation pousse au milieu.
3. « sur la table » : une vignette grandit : un pot sur une table. Puis une autre, le même pot, une autre table. Coupe comique, exactement le même cadrage.
4. « Bonne fête » : deux affiches tièdes, fleurs et police fatiguée, puis un panneau OUVERT.
5. « Janvier, février » : un éphéméride géant s'effeuille, une page par mois, les vignettes tombent comme de la pluie de papier.
6. « Attendez » : tout se fige en l'air. Une seule vignette bouge encore, tout au fond.
7. « Celle-là » : la caméra traverse les papiers suspendus jusqu'à elle.
8. « le ruban » : la scène prend tout l'écran, illustrée : un comptoir, deux mains, un ruban rose qui part comme un ressort et envahit l'image.
9. « vos clients » : des petites bulles de rire entourent la scène.
10. « gardez le ruban » : le ruban s'échappe et écrit 2027 en 3D, d'un seul trait.
11. « Pour vos prochaines vidéos » : le ruban fait un nœud autour du logo Genesis Studio + WhatsApp.

COULEURS
Mur beige et gris bleu, volontairement fade. Le ruban est fuchsia et apporte toute la couleur.

SON
Pioche seulement dans sons/banque/. papier.mp3 pour les feuilles, tick.mp3 pour les mois. Pas de musique avant « Celle-là », puis afro-premium.mp3 bas. Mix final à -14 LUFS. Rends deux fichiers : out/g27-07.mp4 (complet) et out/g27-07-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-07/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 8 : Deux stands. Les mêmes beignets. Une seule file d'attente.

### Voix off
```
[commentateur, à voix basse] Deux stands. Les mêmes beignets. Une seule file d'attente.

[amusé] La même recette, je précise. Elles sont sœurs.

[observateur] À gauche, onze personnes. À droite… un pigeon.

[curieux] Alors, qu'est-ce qui se passe ? L'odeur ? C'est la même. Le sourire ? Franchement, le sien est plus beau.

[il se penche] Descendez au niveau de la rue. À droite, vous voyez une table, une nappe, une boîte. C'est à manger ? C'est des chargeurs de téléphone ? Personne ne sait, donc personne ne s'arrête.

[impressionné] À gauche : un beignet géant, qui tourne au-dessus du stand et qui lâche du sucre comme de la neige.

[vite] On teste. On prend le gros beignet. On le met à droite. [pause]

[excité] Les voilà. Un. Trois. Oh, ils traversent la route ! [rire] Même le pigeon est perdu.

[chaleureux] Sur internet, votre page, c'est le stand. Les gens passent vite. Ils s'arrêtent quand ils comprennent d'un seul regard.

[chaleureux] Montrez-nous le vôtre sur WhatsApp. On accroche le beignet.
```
### Consigne de voix
Voix d'homme, 45 ans, commentateur sportif qui chuchote comme au golf, puis perd son calme. Français naturel. C'est drôle parce qu'il prend tout au sérieux.

### Légende
```
Même le pigeon est perdu 🍩
Votre page ressemble à quel stand ?

#entrepreneur #marketingdigital #restauration #animation3d #publicite
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 8, « Deux stands. Les mêmes beignets. Une seule file d'attente. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-08/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2708, dossier src/videos/g27/v08/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Deux stands » : place vue du ciel en 3D, foule miniature déjà en marche à l'image 0. Deux stands, une seule file. Texte : LES MÊMES BEIGNETS.
2. « Elles sont sœurs » : les deux vendeuses, même tablier, se regardent de côté.
3. « un pigeon » : zoom brutal sur le pigeon, seul devant le stand de droite. Texte : 11 CONTRE 1 PIGEON.
4. « L'odeur ? » : deux nuages d'odeur identiques, puis deux sourires, celui de droite est plus grand.
5. « au niveau de la rue » : la caméra plonge à hauteur de passant. On marche devant le stand de droite : une nappe, une boîte fermée.
6. « des chargeurs » : au-dessus de la boîte, des points d'interrogation, un chargeur, un poisson, une chaussette.
7. « un beignet géant » : à gauche, un beignet rose géant tourne et lâche du sucre qui tombe devant l'objectif.
8. « On le met à droite » : retour vue du ciel. Une grue de chantier miniature transporte le beignet. Silence, la foule lève la tête.
9. « Les voilà » : la foule se retourne d'un bloc et traverse. Compteur géant : 1, 3, 9, 20.
10. « le pigeon » : le pigeon reste au milieu de la route et regarde des deux côtés.
11. « c'est le stand » : le stand se plie et devient un écran de téléphone, la foule passe devant.
12. « Montrez-nous » : la grue accroche le logo Genesis Studio + WhatsApp.

COULEURS
Place jaune paille, un stand bleu ciel, un stand vert, beignet rose vif. Foule multicolore.

SON
Pioche seulement dans sons/banque/. foule.mp3 qui passe d'une oreille à l'autre avec la file. Pas de musique avant la grue, puis ludique.mp3. Mix final à -14 LUFS. Rends deux fichiers : out/g27-08.mp4 (complet) et out/g27-08-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-08/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 9 : New year. Même flyer ?

### Voix off
```
[teasing] New year. [sec] Même flyer ?

[le flyer, fatigué] Bonjour. C'est moi, le flyer. Je suis collé ici depuis mars.

[tired] I've seen rain. I've seen sun. Someone put gum on my phone number.

[las] Les gens passent. Ils me regardent comme on regarde un mur.

[curious] But last night, something happened. Minuit. Le feu d'artifice. Et là… mon coin s'est décollé.

[amazed] I moved! [stupéfait] J'ai bougé !

[ça monte] Alors j'ai tiré. One arm. Un deuxième. Le poisson que j'ai sur le ventre depuis mars s'est mis à griller pour de vrai.

[proud] And people stopped! Une dame a sorti son téléphone. Un petit a crié : « Maman, regarde ! »

[tendre] Même papier, même poisson. Same number, minus the gum.

[smiling] They call me a video now.

[voix normale, chaleureuse] Vous avez un flyer qui s'ennuie ? Envoyez-le-nous sur WhatsApp. On le réveille.

[wink] Happy New Year.
```
### Consigne de voix
Voix d'homme, 45 ans, bilingue. Il joue un flyer fatigué, grognon et attachant, puis de plus en plus vivant. Sur la dernière phrase en français, il reprend sa voix normale.

### Légende
```
Il est collé là depuis mars 😅
Montrez-nous votre plus vieux flyer.

#bonneannee #flyer #motiondesign #restaurant #smallbusiness
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 9, « New year. Même flyer ? ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-09/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2709, dossier src/videos/g27/v09/. Textes à l'écran : dans la langue de la phrase dite à ce moment.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. "New year" : explosion de feu d'artifice plein écran à l'image 0, puis zoom arrière brutal : ce n'est qu'un reflet sur un vieux mur. Texte : NEW YEAR.
2. « Même flyer ? » : un flyer délavé de restaurant de poisson (nom fictif « Chez Mado »), un peu déchiré. Texte : MÊME FLYER ?
3. « C'est moi » : le flyer cligne des yeux, deux plis du papier. Il ne bouge que ça.
4. "rain, sun" : la pluie, le soleil, le chewing-gum rose s'écrasent dessus, trois plans d'une seconde.
5. « Les gens passent » : des ombres de passants, vues depuis le mur. Aucune ne s'arrête.
6. « mon coin » : très gros plan, le coin du papier se soulève. Lumière du feu d'artifice dessous.
7. "I moved!" : le papier se cambre, se plie en bonhomme, tire sur ses bras.
8. « Le poisson » : le poisson imprimé gonfle, sort du papier en relief, grille, fume. Les couleurs reviennent.
9. "people stopped" : les ombres s'arrêtent, se retournent, des téléphones se lèvent.
10. "minus the gum" : le chewing-gum saute, un numéro fictif caché derrière un pli apparaît à moitié.
11. "a video now" : le flyer sort du mur et du cadre, il danse devant un fond jaune.
12. « Envoyez-le-nous » : il se replie en enveloppe et s'ouvre sur le logo Genesis Studio + WhatsApp.

COULEURS
Mur gris vert et papier délavé, puis bleu mer, citron et rouge vif dès que le flyer bouge.

SON
Pioche seulement dans sons/banque/. papier.mp3 pour chaque mouvement, feu d'artifice avec bass-drop.mp3, afro-premium.mp3 à partir du plan 7. Mix final à -14 LUFS. Rends deux fichiers : out/g27-09.mp4 (complet) et out/g27-09-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-09/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 10 : Coupez le son. Maintenant, remettez-le.

### Voix off
```
[complice] Coupez le son. Oui, vous. Coupez.

[tout près] Vous revoilà. [chuchoté] Vous entendez ? Ça grille juste à côté de vous.

[calme] Il y a quelques secondes, c'était la même image. Le même fromage. Vous avez regardé poliment.

[gourmand] Maintenant, écoutez la plaque. [pause] Votre ventre a compris avant vous.

[joueur] On recommence. Un verre. [pause] Muet, c'est un verre. [pause] Avec les glaçons, c'est l'été.

[amusé] Et ça ? Aucune image. [pause] Un clavier. Une notification. [soupir] Vous venez de voir un bureau, un lundi matin. Je n'ai rien montré.

[posé] Votre produit a une voix, lui aussi. Souvent, on met une musique par-dessus, et on ne l'entend plus.

[curieux] Le vôtre, il fait quel bruit ? Un zip, un bouchon, des ciseaux, un moteur ?

[chaleureux] Dites-le en commentaire. Ou enregistrez-le et envoyez-le-nous sur WhatsApp. On construit la pub autour.
```
### Consigne de voix
Voix d'homme, 30 ans, très proche du micro, presque dans l'oreille. Calme, joueur. Il chuchote sans forcer et laisse de vrais silences.

### Légende
```
Remettez le son. Maintenant. 🔊
Votre produit, il fait quel bruit ?

#sounddesign #videopub #motiondesign #asmr #publicite
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 10, « Coupez le son. Maintenant, remettez-le. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-10/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V002-burger-fromage-corail.mp4
- public/banque-veo/V004-jus-eclaboussure.mp4
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2710, dossier src/videos/g27/v10/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Coupez le son » : V002 plein écran dès l'image 0. Texte immense : COUPEZ LE SON.
2. Après « Coupez. », insère 6 secondes de silence total dans la voix. V002 continue, muet. Textes seuls, l'un après l'autre : ENCORE UN PEU. / C'EST JOLI, NON ? / REMETTEZ LE SON.
3. « Vous revoilà » : le grésillement de V002 revient d'un coup, très proche. Une onde sonore corail part du fromage.
4. « La même image » : l'écran se coupe en deux, V002 deux fois. À gauche MUET, à droite SONORE. Seul le côté droit vibre avec le son.
5. « écoutez la plaque » : zoom très lent dans le fromage, rien d'autre.
6. « Un verre » : V004 muet, image un peu terne. À « l'été », le son arrive et les couleurs deviennent franches.
7. « Aucune image » : écran bleu uni. Chaque bruit dessine une seule ligne blanche : des touches, une cloche, une tasse. La pièce apparaît peu à peu, au trait.
8. « une voix, lui aussi » : une nappe de musique épaisse recouvre l'écran comme une couverture et étouffe le petit son. Puis on la retire.
9. « quel bruit ? » : zip, bouchon, ciseaux, moteur, un objet par mot, chacun trace son onde.
10. « envoyez-le-nous » : une onde vocale devient le logo Genesis Studio + WhatsApp.

COULEURS
Corail, puis turquoise, puis bleu uni. Une couleur par son.

SON
Pioche seulement dans sons/banque/. Aucune musique, sauf au plan 8. Tout repose sur le son de V002 et V004, clavier.mp3, notification.mp3 et papier.mp3. Pas de version sans musique : un seul fichier. Mix final à -14 LUFS. Rends un seul fichier : out/g27-10.mp4.

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-10/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 11 : Regardez un site se construire en 40 secondes.

### Voix off
```
[excité, rapide] Regardez un site se construire en quarante secondes. Chrono !

[vif] Page blanche. Rien. Premier bloc : la photo. Boum. En grand, parce qu'on regarde avant de lire.

[rapide] Une phrase. Ce que vous vendez, et où vous êtes. [pince-sans-rire] Personne n'est venu lire votre biographie.

[vif] Un bouton. Non, plus gros. Voilà. Un pouce doit l'attraper dans un bus qui secoue.

[joueur] Les couleurs : les vôtres, celles de l'enseigne. Les lettres : lisibles, s'il vous plaît.

[plus vite] Les produits tombent. Un, deux, six. Vous touchez, ça s'ouvre. Taille, couleur, panier.

[rapide] On écrase tout pour le téléphone. [satisfait] Regardez-moi ça. Rien n'a cassé.

[tendu] Dix secondes. Le paiement ? C'est bon. La carte ? C'est bon. Les horaires ? C'est bon.

[souffle] Et… ouvert.

[rire, détendu] Bon, honnêtement ? Le vôtre nous prendra plus de quarante secondes. On pose des questions d'abord. On teste sur de vieux téléphones.

[doux] Mais votre première commande qui arrive ? Là, c'est exactement comme ça.

[chaleureux] Dites-nous ce que vous vendez. On est sur WhatsApp.
```
### Consigne de voix
Voix d'homme, 28 ans, rapide et joyeux, français naturel, comme un cuisinier qui court contre la montre. Il se détend complètement après « ouvert ».

### Légende
```
40 secondes, chrono en main ⏱️
Votre site, il vendrait quoi ?

#siteweb #creationsiteweb #entrepreneur #developpeurweb #motiondesign
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 11, « Regardez un site se construire en 40 secondes. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-11/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2711, dossier src/videos/g27/v11/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Regardez un site » : une page blanche en relief tombe du ciel et claque au sol, image 0. Un chrono énorme affiche 40. Texte : 40 SECONDES.
2. « Chrono ! » : le chrono part. C'est un vrai chrono, en secondes réelles. Il doit atteindre 0 sur le mot « ouvert ». Règle les silences de la voix pour y arriver. Si l'écart dépasse 4 secondes, préviens-moi.
3. « la photo » : une photo de plante en pot dessinée en code tombe et rebondit, la page tremble. Le site est celui d'une jardinerie fictive, « Racine ».
4. « Une phrase » : la phrase s'emboîte : DES PLANTES QUI VOUS SURVIVENT. Un long paragraphe essaie d'entrer, il est éjecté.
5. « Un bouton » : un bouton minuscule gonfle deux fois. Un pouce tente de l'atteindre dans un bus qui saute.
6. « Les couleurs » : un seau de vert et un seau de rose se renversent sur la page.
7. « Les produits tombent » : six plantes tombent dans leurs cases, une s'ouvre, tourne, change de pot.
8. « On écrase tout » : deux mains compriment la page comme un accordéon, elle devient un téléphone, tout se range.
9. « Dix secondes » : écran rouge clair, trois pièces s'enclenchent sur les trois « C'est bon ».
10. « ouvert » : tout s'arrête. Le site brille, un ruban tombe. Texte : OUVERT.
11. « honnêtement » : l'envers du décor : une table, un vieux téléphone rayé, une liste de questions cochées.
12. « première commande » : une seule notification, au centre, dans le silence.
13. « Dites-nous » : logo Genesis Studio + WhatsApp.

COULEURS
Blanc, vert plante, rose et terre. Rouge clair seulement pendant les dix dernières secondes.

SON
Pioche seulement dans sons/banque/. minimal-tech.mp3, chaque bloc tombe sur un temps. tick.mp3 pour les dix dernières secondes. Silence avant la notification. Mix final à -14 LUFS. Rends deux fichiers : out/g27-11.mp4 (complet) et out/g27-11-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-11/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 12 : Everybody saw it. Personne ne s'en souvient.

### Voix off
```
[spooky, playful] Everybody saw it. [chuchoté] Personne ne s'en souvient.

[conteuse] On l'appelle… la pub fantôme.

[low] She walks through your screen every day. Vous l'avez croisée ce matin, entre un chat et une recette. [taquine] C'était pour quelle marque ? [pause] Voilà.

[funny] She has a nice photo. A nice font. « Qualité et satisfaction. » And nobody home.

[enquêtrice] Pour la reconnaître, cachez le logo. If it could be selling shoes, or insurance, or yoghurt… c'est un fantôme.

[tendre] La pauvre. Elle aimerait bien qu'on la voie.

[brighter] So let's give her a body. Une basket. Un geste : elle saute dans une flaque. And one line only she could say: « J'ai fait trois mariages et un déménagement. »

[amazed] Look! On la voit !

[chaleureuse] Ce soir, faites le test sur votre dernière pub. Cachez le logo.

[smiling] And if you see a ghost… écrivez-nous sur WhatsApp. On n'a pas peur.
```
### Consigne de voix
Voix de femme, 35 ans, bilingue. Elle raconte une histoire de fantôme à des enfants : mystérieuse, drôle, jamais effrayante. Elle s'attendrit pour le fantôme.

### Légende
```
Cachez le logo de votre dernière pub. On reconnaît encore ? 👻
Dites-nous la vérité.

#publicite #branding #marketingdigital #videopub #smallbusiness
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 12, « Everybody saw it. Personne ne s'en souvient. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-12/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V003-basket-couleur.mp4
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2712, dossier src/videos/g27/v12/. Textes à l'écran : dans la langue de la phrase dite à ce moment.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. "Everybody saw it" : un fantôme en drap, mignon et transparent, traverse l'écran vers nous à l'image 0. Une foule le regarde passer. Texte : EVERYBODY SAW IT.
2. « Personne ne s'en souvient » : la foule se retourne vers nous et hausse les épaules, toute ensemble.
3. « la pub fantôme » : titre façon générique de dessin animé, lettres qui se cachent derrière un arbre. Texte : LA PUB FANTÔME.
4. "every day" : un fil de publications génériques. Un chat, une recette, et entre les deux, une case où passe le drap.
5. « quelle marque ? » : la case se vide. Trois secondes de rien, un grillon.
6. "nobody home" : on soulève le drap : en dessous, une affiche tiède. On soulève l'affiche : rien.
7. « cachez le logo » : une main pose un doigt sur le logo. L'affiche devient tour à tour chaussures, assurance, yaourt. Elle marche à chaque fois, et c'est le problème.
8. « La pauvre » : le fantôme est assis sur un banc, seul.
9. "give her a body" : le drap tombe sur V003. La basket prend forme dessous, puis le drap s'envole.
10. « une flaque » : la basket saute, éclaboussure en code au premier plan. La phrase s'affiche en petit, comme une bulle.
11. « On la voit ! » : la même foule qu'au plan 1, cette fois tous les bras en l'air.
12. « écrivez-nous » : le fantôme sort de derrière le logo Genesis Studio + WhatsApp et fait coucou.

COULEURS
Lilas pâle et bleu ciel de dessin animé pour le monde du fantôme, puis menthe et corail quand la basket arrive. Jamais noir.

SON
Pioche seulement dans sons/banque/. magie-lumiere.mp3 et vent-doux.mp3 au début, ludique.mp3 dès « give her a body ». Mix final à -14 LUFS. Rends deux fichiers : out/g27-12.mp4 (complet) et out/g27-12-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-12/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 13 : Votre client vous cherche. Il vient de trouver votre voisin.

### Voix off
```
[suspense] Votre client vous cherche. [pause] Il vient de trouver votre voisin.

[à voix basse] Il est là, le petit point. Son téléphone est cassé, il est pressé. Il a cherché « réparation téléphone, près d'ici ».

[espoir] Il descend la rue. Il vient vers vous. Cent mètres. Cinquante. Vingt.

[aïe] Il passe devant votre porte. Il ne lève même pas la tête.

[agacé, drôle] Et il entre en face. Chez celui qui a ouvert il y a trois mois.

[explicatif] Vous réparez peut-être mieux que lui. Mais sur la carte, lui, il a un nom, des horaires, des photos, un bouton pour appeler. Vous, vous êtes un rectangle gris.

[vif] On rembobine. On pose votre nom. Vos horaires. Trois photos de l'atelier. Une page qui s'ouvre vite.

[espoir] Il fait la même recherche. Il descend la même rue. Cinquante mètres. Vingt. [joyeux] Bonjour !

[complice] Faites l'essai maintenant. Cherchez votre métier et votre quartier. [pause] Vous y êtes ?

[chaleureux] Si c'est non, écrivez-nous sur WhatsApp. [clin d'œil] On ne dira rien au voisin.
```
### Consigne de voix
Voix d'homme, 40 ans, commentateur d'une course au ralenti. Il espère, il souffre, il s'agace, il jubile. Naturel et drôle, jamais professeur.

### Légende
```
Cherchez votre métier et votre quartier. Vous apparaissez ? 📍
Dites-nous ce que vous trouvez.

#siteweb #commercelocal #entrepreneur #referencement #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 13, « Votre client vous cherche. Il vient de trouver votre voisin. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-13/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.
Aucun plan Veo : toutes les images sont faites en code.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2713, dossier src/videos/g27/v13/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Votre client vous cherche » : carte en 3D en relief, un point bleu fonce déjà vers nous à l'image 0. Texte : IL VOUS CHERCHE.
2. « votre voisin » : le point tourne d'un coup sec et entre dans la porte d'en face. Texte : IL A TROUVÉ LE VOISIN.
3. « Il est là » : retour au début. Le point devient un petit bonhomme bleu avec un téléphone fissuré plus grand que lui.
4. « Il a cherché » : une barre de recherche générique se déploie dans la rue comme une banderole.
5. « Cent mètres » : compte à rebours géant peint sur la route : 100, 50, 20.
6. « devant votre porte » : ralenti. Votre boutique est un bloc gris sans enseigne. Il passe.
7. « il entre en face » : la boutique d'en face est rouge vif, avec une enseigne, une cloche et un tapis.
8. « un rectangle gris » : les deux boutiques côte à côte. Les infos du voisin poussent comme des drapeaux. Sur la vôtre, une boule de paille roule.
9. « On rembobine » : tout repart en arrière, visiblement.
10. « On pose votre nom » : le bloc gris reçoit son enseigne, ses horaires, trois photos, puis s'ouvre comme une page. Il devient vert émeraude.
11. « la même rue » : même plan qu'au 5. Le bonhomme lève la tête, sourit, pousse la porte.
12. « Vous y êtes ? » : la barre de recherche revient, vide, face à nous. Texte : ET VOUS ?
13. « écrivez-nous » : logo Genesis Studio + WhatsApp. Derrière, le voisin regarde par la fenêtre.

COULEURS
Carte sable et bleu clair, voisin rouge, votre boutique grise puis vert émeraude.

SON
Pioche seulement dans sons/banque/. Bruits de pas, ville.mp3, carillon.mp3 pour les portes. chaleureux.mp3 après « On rembobine ». Mix final à -14 LUFS. Rends deux fichiers : out/g27-13.mp4 (complet) et out/g27-13-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-13/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 14 : Donnez-nous l'objet le plus ennuyeux que vous ayez.

### Voix off
```
[normal] Donnez-nous l'objet le plus ennuyeux que vous ayez. [pause] D'accord. Un seau. [soupir] Bon.

[voix de bande-annonce, grave] La pluie est arrivée à minuit. Le toit a lâché. Les serviettes… n'ont pas suffi.

[chuchoté] Il n'en restait qu'un.

[épique] Le seau.

[grave] Dix litres. Une anse. Aucune peur.

[plus vite] Il a porté de l'eau. Il a porté du poisson. Il a été chaise, tambour… et une fois, chapeau.

[ému] Ils l'ont laissé derrière la maison. [pause] Il a attendu.

[immense] Et ce dimanche… il revient. [normal] Parce que ça fuit encore.

[rire, voix naturelle] Vous voyez ? Vous venez de regarder la bande-annonce d'un seau.

[chaleureux] On lui a donné un problème, un rôle et une voix très sérieuse. Ça lui a suffi. Ce que vous vendez est forcément plus intéressant que lui.

[défi] À vous. Mettez en commentaire l'objet le plus ennuyeux de chez vous. On en choisit un, et on lui fait sa bande-annonce.

[sourire] Et si vous le vendez pour de vrai, écrivez-nous sur WhatsApp. On le prendra très au sérieux.
```
### Consigne de voix
Voix d'homme avec du coffre, français naturel. Normal au début, puis vraie voix de bande-annonce de cinéma, grave et dramatique, totalement sérieux pour un seau. Il redevient un ami à « Vous voyez ? ».

### Légende
```
La bande-annonce la plus sérieuse du monde. Pour un seau 🪣
Et chez vous, l'objet le plus ennuyeux, c'est quoi ?

#bandeannonce #publicite #entrepreneur #motiondesign #humour
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 14, « Donnez-nous l'objet le plus ennuyeux que vous ayez. ».

FICHIERS QUE J'AI DÉPOSÉS
- videos/g27-14/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V005-seau-cinema.mp4
- public/banque-veo/I006-seau-orange.png
S'il manque un fichier, arrête-toi et dis-moi lequel. Ne le remplace pas.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s (environ une minute).
Composition G2714, dossier src/videos/g27/v14/. Textes à l'écran : en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « le plus ennuyeux » : un tapis roulant d'objets ennuyeux défile vite à l'image 0 : éponge, cintre, tuyau, tabouret. Texte : L'OBJET LE PLUS ENNUYEUX.
2. « Un seau » : le tapis s'arrête sur un seau bleu en 3D. Il oscille un peu, tout seul. Texte : BON.
3. « La pluie est arrivée » : bandes noires de cinéma en haut et en bas. Toit de tôle, première goutte au ralenti.
4. « Les serviettes » : une pile de serviettes, plouf.
5. « Il n'en restait qu'un » : couloir, contre-jour orange, silhouette du seau au bout.
6. « Le seau » : V005 plein écran sur le mot. Titre de film immense : LE SEAU.
7. « Dix litres » : trois coupes sèches en 3D sur trois détails, un par phrase.
8. « porté de l'eau, du poisson » : montage rapide, le même seau dans cinq rôles, une seconde chacun : eau, poissons, chaise, tambour, chapeau.
9. « Il a attendu » : I006, travelling arrière très lent, une feuille tombe dedans.
10. « il revient » : V005 au ralenti, la caméra tremble. Texte : CE DIMANCHE.
11. « ça fuit encore » : les bandes noires s'ouvrent. Le même seau, dans une cuisine jaune, sous une fuite. Ploc.
12. « À vous » : le tapis roulant repart, avec une case vide éclairée. Texte : ET CHEZ VOUS ?
13. « écrivez-nous » : logo Genesis Studio + WhatsApp. Le seau est posé à côté.

COULEURS
Bleu du seau contre orange de coucher de soleil. Cuisine jaune à la fin. Les bandes noires ne servent que pendant la bande-annonce.

SON
Pioche seulement dans sons/banque/. cinematique.mp3 du plan 3 au plan 10, avec riser.mp3 et impact-grave-1.mp3 sur le titre, puis coupure nette. pluie.mp3 au début. Mix final à -14 LUFS. Rends deux fichiers : out/g27-14.mp4 (complet) et out/g27-14-sans-musique.mp4 (voix + bruitages).

RÈGLES
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Cette vidéo ne doit ressembler à aucune autre de la semaine : décor, typographie et transitions à elle.
- Aucune vraie marque, aucune vraie interface.
- WhatsApp à la fin : +237 673 236 084, fixe pendant la dernière seconde.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g27-14/legende.txt, puis commit et push sur genesis-2027.
```
