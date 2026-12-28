# Genesis Studio 2027

Série en cours : **g28**, 10 vidéos. Les voix off et les prompts de la série g27 sont abandonnés. Seule g27-01 (le burger), déjà rendue, reste valable. Ne refais pas les autres.

## Règles

- Durée : 45 secondes à 1 minute environ, 1080 x 1920, 30 i/s. Deux par jour.
- Langue : **uniquement le français**. On tutoie.
- Ce sont des **publicités pour Genesis Studio** : un problème clair, le coupable, la différence qui se voit, puis la solution. Pour les sites web, on montre un avant et un après précis.
- L'ouverture peut être un rire d'adulte, un « Ho ho ho », un « Oh, oh, oh », un compte rythmé, des coups à la porte. Jamais deux fois la même de suite.
- Les chiffres dits dans les voix ont une source, affichée en petit à l'écran.
- **Aucun prix**, ni à l'écran, ni dans la voix, ni dans la légende. N'importe jamais `PRIX_*` ni `DELAI_*`.
- Image 0 : déjà du mouvement, jamais de logo. L'accroche doit surprendre et se comprendre sans le son.
- Quatre mots maximum par écran, sauf l'accroche. Rien d'important dans les 150 px du haut ni les 380 px du bas.
- Chaque vidéo a sa mise en scène et ses couleurs. Couleurs franches et propres, jamais une seule qui écrase tout.
- Fin naturelle, **sur TikTok** : on invite à écrire en DM, en message privé ou en commentaire. Aucun numéro et aucune mention de WhatsApp dans la vidéo ni dans la légende : on y passe seulement ensuite, dans la conversation privée. Jamais de formule robotique.
- Aucune vraie marque, aucun faux résultat, aucun faux témoignage. Vrais clients : seulement avec leur accord.
- Voix : Google AI Studio. Les balises entre crochets ne s'affichent jamais.
- Sons : `sons/banque/`. Mix à -14 LUFS. Toujours rendre aussi une version sans musique, pour poser un son TikTok autorisé aux comptes pro.
- Légende courte, 3 à 5 hashtags précis (TikTok bloque à cinq).

## Veo

Quota limité : seuls V009, V014, V016 et V021 sont prioritaires. Si un plan manque, on anime l'image Gemini du même numéro, ou on refait la scène en 3D dans le code, comme indiqué dans chaque prompt. Le code ajoute les textes, les écrans et les logos. Chaque plan est rangé dans `public/banque-veo/` et inscrit dans `public/banque-veo/BANQUE.md` avec son prompt. **Avant de demander un nouveau plan, cherche s'il en existe un qui convient.**

## Commande `#genesis N`

1. Lis la section « Vidéo N ». Si elle n'existe pas encore, dis-le et arrête-toi.
2. Vérifie les fichiers demandés. Voix manquante : arrête-toi. Plan Veo manquant : utilise le repli indiqué dans le prompt.
3. Composition `G28NN` dans `src/videos/g28/vNN/`, calée sur la voix. Fichiers dans `videos/g28-NN/`.
4. Rends `out/g28-NN.mp4` et `out/g28-NN-sans-musique.mp4`, écris `videos/g28-NN/legende.txt`.
5. Vérifie les images à 0, 0,5, 1, 2 et 3 s, puis une planche de toute la vidéo. Corrige, commit, push sur `genesis-2027`.

## Programme

| N | Jour | Heure | Sujet | Accroche | Idée |
|---|---|---|---|---|---|
| 1 | Mardi 29 | 13:00 | Publicité vidéo | Regarde cette image. | La qualité d'abord, comme le burger. On fait admirer, puis on demande : tu veux la même chose pour ton entreprise ? |
| 2 | Mardi 29 | 20:00 | Site web | J'écris n'importe quoi, et je suis dans ton site. | La sécurité PHP, montrée en direct sur un faux site : on entre, on supprime, on installe, on met une chèvre en page d'accueil. |
| 3 | Mercredi 30 | 13:00 | Publicité vidéo | Qui a tué la vente ? | Une enquête : bon produit, zéro commande. On interroge les suspects jusqu'au vrai coupable, la photo. |
| 4 | Mercredi 30 | 20:00 | Site web | Je devine ton site sans l'ouvrir. | Une fausse voyante décrit le site fait par l'IA toute seule : violet, trois cartes, phrase vide. Puis la vraie différence. |
| 5 | Jeudi 31 | 13:00 | Affiche | Ho ho ho ! C'est quoi, ça ? | Le Père Noël essaie de lire une affiche de réveillon surchargée. On enlève, on enlève, et tout devient clair. |
| 6 | Jeudi 31 | 18:00 | Site web | Waouh. Ça, c'est un site web. | On fait défiler un site 3D : un casque s'ouvre, on entre dedans. Puis on montre un site resté en 2015. |
| 7 | Vendredi 1er | 13:00 | Tous les services | Oh, oh, oh, oh ! Bonne année, patron ! | La vidéo enjaillée : appel et réponse, tout ce que fait Genesis, et comment ça se passe. |
| 8 | Vendredi 1er | 20:00 | Site web | Aïe, mes yeux ! | Le site multicolore qui n'a aucun sens. On éteint tout, puis chaque couleur reçoit un travail. |
| 9 | Samedi 2 | 15:00 | Site web | Et un, et deux, et trois… il est parti. | Le site lent. Un compte rythmé, un client qui s'en va, et un site qui court avec un frigo sur le dos. |
| 10 | Samedi 2 | 20:00 | Site web | Toc toc toc. C'est le plugin. | Les plugins WordPress comme des visiteurs à qui on donne ses clés. Conte drôle, chiffres vrais. |

## Vidéo 1 : Regarde cette image.

### Voix off
```
[grand rire franc d'adulte] Ha ha ha ! Attends, attends. [calme] Regarde cette image.

[gourmand] Regarde le fromage. Regarde la goutte qui descend. Regarde les graines sur le pain.

[impressionné] Approche. Encore. [pause] Encore ! Et ça reste net.

[admiratif] Deuxième image. Des tresses. Suis la lumière qui passe dessus. Tu peux presque les toucher.

[direct] Maintenant, ouvre la page de ton entreprise. Regarde ta dernière photo. [pause] [petit rire] Voilà. On ne dit rien.

[sérieux] Ton client non plus, il ne dit rien. Il passe.

[franc] Pourtant, ton produit est bon. C'est son image qui le trahit.

[chaleureux] Alors, tu veux cette qualité pour ton entreprise ? Un plat, une coiffure, une robe, une paire de chaussures : Genesis Studio s'en occupe.

[complice] Envoie-nous une photo de ton produit en DM. On te montre ce qu'on peut en faire.
```
### Consigne de voix
Voix d'homme, 30 ans, français naturel, très proche du micro. Il commence par un vrai rire d'adulte, franc, puis il devient presque hypnotisé par l'image. Il tutoie, il taquine sans humilier.

### Légende
```
Zoome. Vas-y, zoome 👀
Envoie-nous ton produit en DM, on te montre.

#publicite #videopub #entrepreneur #photoproduit #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 1 de la série g28, « Regarde cette image. ».

FICHIERS
- videos/g28-01/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/g27-01/V001-vertical.mp4
- public/g27-01/V002-vertical.mp4
- public/g27-02/tour.mp4
- public/g27-02/macro.mp4
- public/banque-veo/V008-robe-corail.mp4
- public/banque-veo/V003-basket-couleur.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V008 absent : pars de I008-robe-corail.png, puis ondule seulement le bas de la robe (déformation douce), lumière qui glisse sur les plis. Si l'image manque aussi, arrête-toi et dis-le-moi.
- V003 absent : pars de I004-basket-menthe.png, puis découpe la basket, fais-la tourner légèrement, tomber et rebondir une fois, ombre recalculée. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2801, dossier src/videos/g28/v01/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Ha ha ha » : V001 plein écran dès l'image 0, la caméra tremble avec le rire. Texte : ATTENDS, ATTENDS.
2. « Regarde cette image » : arrêt net sur le burger complet (V001, dernière image). Silence visuel, rien d'autre. Texte : REGARDE.
3. « le fromage, la goutte, les graines » : trois coupes franches, une par mot, sur des détails nets de V001 et V002.
4. « Approche. Encore. Encore ! » : trois sauts vers l'avant. Pars de V001 en plan large, puis passe à V002, qui est un vrai gros plan. Change de plan au lieu de grossir le fichier : si l'image devient floue, la phrase devient fausse.
5. « Des tresses » : le jaune est balayé par le rose, tour.mp4 puis macro.mp4.
6. « ouvre la page de ton entreprise » : page générique, la dernière photo est un carré gris flou. Un pouce hésite dessus.
7. « On ne dit rien » : deux secondes sans texte ni musique. Un seul ping gêné.
8. « Il passe » : le pouce chasse la photo.
9. « ton produit est bon » : le carré flou devient net d'un coup, on découvre un beau plat dedans (V001, dernière image).
10. « Un plat, une coiffure » : quatre plans plein écran, un par mot : V001, tour.mp4, V008, V003. Puis un cadre vide. Texte : ET LE TIEN ?
11. « Envoie-nous » : logo Genesis Studio + texte de fin.

COULEURS
Jaune du burger, rose des tresses, puis fond blanc cassé propre pour la fin.

SON
Pioche seulement dans sons/banque/. Rire de la voix à découvert, sans musique. ludique.mp3 à partir de « Des tresses ». ping.mp3 sur le silence gêné. Mix final à -14 LUFS. Rends deux fichiers : out/g28-01.mp4 (complet) et out/g28-01-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « ÉCRIS-NOUS EN DM », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-01/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 2 : J'écris n'importe quoi, et je suis dans ton site.

### Voix off
```
[chuchoté] Chut. [concentré] Nom : toto. Mot de passe : n'importe quoi. [pause] Entrée. [rire incrédule] Ha ! Je suis dans ton site.

[moqueur] « Bonjour, administrateur. » Bonjour !

[joueur] Alors, qu'est-ce qu'on a ici ? Tes produits. Supprimés. Ton numéro ? Je mets le mien. Ta belle photo d'accueil ? Tiens, une chèvre.

[plus bas] Et j'installe un petit plugin. Comme ça, même si tu changes ton mot de passe, je reviens.

[calme] Respire. C'est une démonstration, sur un faux site. Mais ce genre de faille, elle existe pour de vrai.

[sérieux] Cette année, au Cameroun, cent cinquante sites ont été analysés. On y a trouvé plus de cinq mille failles.

[explicatif] Souvent, le coupable, c'est un formulaire PHP qui croit tout ce qu'on lui écrit.

[assuré] Chez Genesis Studio, on ferme la porte avant de peindre la maison. Formulaires vérifiés, accès protégés, sauvegardes.

[chaleureux] Tu ne sais pas si ton site est solide ? Laisse-nous un message privé, on le regarde avec toi. [clin d'œil] La chèvre reste dehors.
```
### Consigne de voix
Voix d'homme, 30 ans, complice, un peu voyou au début : il chuchote, il s'amuse, il rit de surprise. Il redevient calme et sûr de lui à « Respire ».

### Légende
```
Mot de passe : n'importe quoi. Et ça marche 🐐
Un doute sur ton site ? Nos DM sont ouverts.

#siteweb #cybersecurite #php #entrepreneur #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 2 de la série g28, « J'écris n'importe quoi, et je suis dans ton site. ».

FICHIERS
- videos/g28-02/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V009-chevre-studio.mp4
- public/banque-veo/V010-coffre-ouvert.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V009 absent : pars de I009-chevre-studio.png, puis mâchoire et oreille découpées en calques, inclinaison de la tête, zoom lent. Si l'image manque aussi, arrête-toi et dis-le-moi.
- V010 absent : refais la porte de coffre en 3D dans le code, d'après l'image : volant, verrous, ouverture, lumière menthe. Image facultative : I010-coffre-ouvert.png.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2802, dossier src/videos/g28/v02/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Chut » : écran de connexion géant dans le noir bleu, une main gantée tape déjà à l'image 0. Texte : CHUT.
2. « n'importe quoi » : les touches sautent en l'air. Dans le champ, on lit seulement des points. N'écris JAMAIS une vraie formule d'attaque à l'écran ni dans le code affiché.
3. « Je suis dans ton site » : V010 plein écran, la porte de coffre s'ouvre et on plonge dans la lumière menthe. Texte : JE SUIS DEDANS.
4. « Bonjour, administrateur » : tableau de bord générique d'une boutique fictive, « Chez Ondine ».
5. « Supprimés » : les produits tombent un par un dans un trou. Les chiffres du numéro de la boutique se remplacent (numéros masqués par des ronds).
6. « une chèvre » : V009 remplace la photo d'accueil, d'abord dans la page, puis plein écran. Elle mâche et nous fixe.
7. « un petit plugin » : une petite boîte noire se branche sous le tableau de bord, une lumière rouge s'allume.
8. « Respire » : lumière du plateau, on voit que le site est un décor de cinéma. Pancarte : FAUX SITE, VRAIE FAILLE.
9. « cent cinquante sites » : 150 petites façades de sites en 3D. À « cinq mille », des fissures lumineuses s'ouvrent partout. Petit texte : Source : bilan publié par Cameroon Tribune, sept. 2026.
10. « un formulaire PHP » : le formulaire est un portier qui dit oui à tout le monde, même à la chèvre.
11. « on ferme la porte » : trois verrous claquent, un par mot : FORMULAIRES, ACCÈS, SAUVEGARDES.
12. « Écris-nous » : logo Genesis Studio + texte de fin. La chèvre (V009) nous regarde derrière une vitre, dehors.

COULEURS
Bleu nuit et vert menthe pour l'intrusion, puis plateau de tournage clair et orangé dès « Respire ».

SON
Pioche seulement dans sons/banque/. clavier.mp3 et touche.mp3 bien audibles. trap-sombre.mp3 bas, coupé net à « Respire ». impact.mp3 sur chaque verrou, minimal-tech.mp3 à la fin. Mix final à -14 LUFS. Rends deux fichiers : out/g28-02.mp4 (complet) et out/g28-02-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « LAISSE UN MESSAGE PRIVÉ », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-02/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 3 : Qui a tué la vente ?

### Voix off
```
[commissaire, grave] Bon. Qui a tué la vente ?

[enquêteur] La victime : une basket toute neuve. Trois semaines en ligne. Zéro commande.

[interrogatoire] Premier suspect : le produit. [pause] Innocent. Il est impeccable.

[interrogatoire] Deuxième suspect : les clients. [pause] Innocents. Ils achètent tous les jours. [sec] Ailleurs.

[suspense] Troisième suspect… Approche. Approche dans la lumière. [éclat de rire] Ha ha ! C'est lui !

[accusateur] La photo ! Floue. Prise la nuit, sur le carrelage, avec ton pied dans le cadre.

[ironique] Et elle avait un complice : la légende qui dit « disponible », et puis c'est tout.

[élan] On reprend la même basket. On l'éclaire. On la fait bouger. On dit à qui elle va plaire, et comment la commander.

[satisfait] Là, tu t'arrêtes. Tu regardes.

[chaleureux] Ton produit est bon et personne n'achète ? Ne change pas le produit. Raconte-nous l'affaire en DM. Chez Genesis Studio, on adore les enquêtes.
```
### Consigne de voix
Voix d'homme, 45 ans, commissaire de vieux film policier, sérieux au point d'être drôle. Il rit d'un coup quand il trouve le coupable. Il finit chaleureux.

### Légende
```
Trois suspects. Un seul coupable 🔎
Avoue : ta photo produit, tu l'as prise où ?

#publicite #vendreenligne #photoproduit #entrepreneur #boutiqueenligne
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 3 de la série g28, « Qui a tué la vente ? ».

FICHIERS
- videos/g28-03/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V003-basket-couleur.mp4
- public/banque-veo/I004-basket-menthe.png
- public/banque-veo/I007-basket-photo-ratee.png
- public/banque-veo/V011-lampe-interrogatoire.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V003 absent : pars de I004-basket-menthe.png, puis découpe la basket, fais-la tourner légèrement, tomber et rebondir une fois, ombre recalculée. Si l'image manque aussi, arrête-toi et dis-le-moi.
- V011 absent : refais la lampe, la table et la chaise en 3D dans le code : balancement et ombres réelles. Image facultative : I011-lampe-interrogatoire.png.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2803, dossier src/videos/g28/v03/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Qui a tué la vente ? » : V011 plein écran dès l'image 0, la lampe se balance. Un ticket de caisse vide, ajouté en code, est posé sur la table et suit la lumière. Texte : QUI A TUÉ LA VENTE ?
2. « La victime » : I004 sous une bâche transparente qu'on soulève. Un compteur affiche 0.
3. « Premier suspect » : mur d'identification avec des lignes de taille. La basket avance, lumière franche. Tampon : INNOCENT.
4. « les clients » : une rangée de silhouettes avec des sacs de courses pleins. Tampon : INNOCENTS.
5. « Troisième suspect » : V011 encore, la lampe ralentit. Une silhouette rectangulaire avance dans l'ombre.
6. « C'est lui ! » : projecteur en pleine figure, c'est I007. Texte : LA PHOTO !
7. « Floue, la nuit, le carrelage » : trois ficelles rouges relient les défauts sur un tableau d'enquête.
8. « un complice » : une petite bulle « disponible » essaie de sortir du cadre sur la pointe des pieds.
9. « On reprend » : le bureau du commissaire s'ouvre comme un décor et devient un studio menthe. V003 plein écran.
10. « à qui elle va plaire » : deux courtes phrases se posent près de la basket : POUR CEUX QUI MARCHENT. / ÉCRIS TA POINTURE.
11. « Là, tu t'arrêtes » : une foule de pouces s'arrête en même temps.
12. « Raconte-nous l'affaire » : dossier refermé, tampon AFFAIRE CLASSÉE, logo Genesis Studio + texte de fin.

COULEURS
Ambre et brun de vieux commissariat, puis menthe, corail et cobalt dès que la basket est bien filmée.

SON
Pioche seulement dans sons/banque/. tick.mp3 lent, impact-grave-1.mp3 sur chaque tampon, cinematique.mp3 bas pendant l'enquête, ludique.mp3 dès le studio. Mix final à -14 LUFS. Rends deux fichiers : out/g28-03.mp4 (complet) et out/g28-03-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « RACONTE-NOUS EN DM », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-03/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 4 : Je devine ton site sans l'ouvrir.

### Voix off
```
[voyante, mystérieuse] Ne me montre pas ton site. Je vais le deviner. [inspire] Mmmh…

[théâtrale] Je vois… du violet. Un dégradé violet ! [rire] Ha ha ! J'ai raison ?

[les yeux fermés] Je vois trois cartes, avec trois petites icônes. Et un grand titre : « Transformez votre activité dès aujourd'hui. »

[curieuse] Et ton activité, c'est quoi ? [pause] Tu vends du poisson braisé ! [rire] C'est écrit nulle part.

[voix normale] Je ne suis pas voyante. Quand on laisse l'IA faire un site toute seule, elle fait presque le même à tout le monde.

[sérieuse] Et derrière, il y a parfois pire. Cette année, des chercheurs ont examiné deux cents applications faites avec l'IA. Neuf sur dix avaient au moins une faille.

[franche] Il manquait quelqu'un pour poser les questions. Qui achète chez toi ? Qu'est-ce qu'il cherche ? Il commande comment ?

[fière] Le même restaurant, pensé par Genesis Studio. Tu vois la braise, tu vois la carte, tu commandes.

[voyante] Je vois… un message de toi, dans nos DM. [rire] Allez, écris-nous.
```
### Consigne de voix
Voix de femme, 40 ans, fausse voyante de fête foraine, grands airs et petits rires. Elle retrouve une voix normale et franche à « Je ne suis pas voyante ».

### Légende
```
Violet, trois cartes, une phrase vide. J'ai deviné ? 🔮
Mets ton métier en commentaire, on devine le reste.

#siteweb #creationsiteweb #intelligenceartificielle #restaurant #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 4 de la série g28, « Je devine ton site sans l'ouvrir. ».

FICHIERS
- videos/g28-04/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V012-boule-violette.mp4
- public/banque-veo/V013-poisson-braise.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V012 absent : pars de I012-boule-violette.png, puis garde l'image, ajoute la brume violette en code à l'intérieur de la boule, puis éteins-la. Si l'image manque aussi, arrête-toi et dis-le-moi.
- V013 absent : pars de I013-poisson-braise.png, puis garde l'image, glisse lentement dessus, ajoute vapeur, étincelles et braises qui pulsent. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2804, dossier src/videos/g28/v04/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Ne me montre pas » : V012 plein écran dès l'image 0, la boule est claire et vide. Un écran retourné glisse derrière elle. Texte : JE DEVINE TON SITE.
2. « du violet » : la brume violette de V012 monte, puis le dégradé déborde sur tout l'écran. C'est le SEUL moment de toute la série où le violet est permis.
3. « trois cartes » : trois cartes identiques sortent de la boule comme des cartes de tarot. On les retourne : la même icône trois fois.
4. « un grand titre » : la phrase vide s'affiche. Le décor recule : cinquante sites identiques alignés à l'infini.
5. « poisson braisé » : V013 déchire la page et les trois cartes, plein écran, avec son grésillement. Texte : ET LE POISSON ?
6. « Je ne suis pas voyante » : la boule de V012 s'éteint d'un clic. Lumière normale.
7. « deux cents applications » : 200 petites fenêtres, neuf sur dix s'allument en rouge corail. Petit texte : Source : audit de 200 applis publié sur arXiv, 2026.
8. « poser les questions » : trois questions écrites à la main sur un carnet, une par phrase.
9. « Le même restaurant » : la page se reconstruit autour de V013, qui tourne en fond d'accueil : braises en mouvement, carte lisible, gros bouton COMMANDER. Restaurant fictif « Le Quai 12 ». Montre l'avant et l'après côte à côte pendant une seconde.
10. « Je vois un message » : la boule se rallume, le logo Genesis Studio + texte de fin apparaît dedans.

COULEURS
Violet pendant dix secondes seulement, puis charbon chaud, orange braise et bleu mer.

SON
Pioche seulement dans sons/banque/. magie-lumiere.mp3 et scintillement.mp3 au début, silence quand le poisson tombe (impact.mp3), afro-premium.mp3 pour le nouveau site. Mix final à -14 LUFS. Rends deux fichiers : out/g28-04.mp4 (complet) et out/g28-04-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « NOS DM SONT OUVERTS », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-04/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 5 : Ho ho ho ! C'est quoi, ça ?

### Voix off
```
[Père Noël, tonitruant] Ho ho ho ! Ho ho… ho ? [perplexe] C'est quoi, ça ?

[il lit en forçant] « Grande soirée… ambiance assurée… venez nombreux… » Attends. Il y a huit écritures différentes ! Même ma barbe est mieux rangée.

[essoufflé] Le numéro, il est où ? En bas ? C'est écrit petit comme une fourmi ! Et la date ? Derrière le ballon !

[indigné] J'ai livré le monde entier en une nuit, et je ne trouve pas ton adresse !

[voix normale] Une affiche, on la regarde deux ou trois secondes. Si tu mets tout dedans, on ne retient rien.

[vif] Alors on enlève. Encore. Une image. Une phrase. Un numéro qu'on lit de l'autre côté de la route.

[Père Noël, émerveillé] Oooh ! Là, j'ai compris. C'est ce soir. Et j'ai faim.

[chaleureux] Ta fête, ton ouverture, ta promo : Genesis Studio te fait l'affiche, et la version qui bouge pour ton statut.

[Père Noël] Écris-leur en DM. Moi, je rentre dormir. Ho ho ho !
```
### Consigne de voix
Voix d'homme, grosse voix de Père Noël, joyeuse puis exaspérée, très drôle. Il fait aussi le narrateur avec sa voix normale, plus posée, comme s'il retirait la barbe.

### Légende
```
Même le Père Noël ne trouve pas l'adresse 🎅
Montre-nous l'affiche la plus chargée que tu connais.

#affiche #flyer #graphisme #reveillon #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 5 de la série g28, « Ho ho ho ! C'est quoi, ça ? ».

FICHIERS
- videos/g28-05/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V014-pere-noel-perplexe.mp4
- public/banque-veo/V015-table-reveillon.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V014 absent : pars de I014-pere-noel-perplexe.png, puis calques : sourcils, lunettes, barbe et corps séparés, rire en secousses, puis il se penche, neige en code. Si l'image manque aussi, arrête-toi et dis-le-moi.
- V015 absent : pars de I015-table-reveillon.png, puis garde l'image, ajoute la vapeur et le vacillement des bougies en boucle. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2805, dossier src/videos/g28/v05/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Ho ho ho ! » : V014 plein écran dès l'image 0, il éclate de rire, puis se fige. Cale son changement de visage sur le troisième « ho ». Sa bouche ne parle pas : la voix est sa pensée. Texte : HO HO… HO ?
2. « C'est quoi, ça ? » : contrechamp, une affiche monstrueuse : huit polices, ballons, flammes, étoiles, photos découpées. Fête fictive « Le Réveillon de Tonton Max ».
3. « huit écritures » : les huit polices se disputent et se poussent. Compteur : 8.
4. « comme une fourmi » : une loupe balaie l'affiche. Le numéro est porté par une vraie fourmi. Le numéro reste illisible.
5. « Derrière le ballon » : il pousse le ballon, la date tombe.
6. « J'ai livré le monde » : globe qui tourne, traîneau en surchauffe, retour devant le mur, toujours perdu.
7. « deux ou trois secondes » : un passant traverse, un chrono s'arrête à 2,6 s. Il n'a rien retenu.
8. « on enlève » : à chaque « encore », une couche de l'affiche s'arrache avec un vrai bruit de papier.
9. « Une image, une phrase, un numéro » : trois éléments se posent, un par mot. Nouvelle affiche superbe, avec V015 en fond et le texte dans son espace vide : CE SOIR, 20 H, un faux numéro lisible.
10. « C'est ce soir » : retour sur V014, la fin du plan, avec une fourchette dessinée au premier plan.
11. « la version qui bouge » : l'affiche était figée sur la première image de V015. Le plan démarre, la vapeur monte : elle devient une vidéo.
12. « Écris-leur en DM » : logo Genesis Studio + texte de fin. En fond, le traîneau repart de travers.

COULEURS
Rouge de Noël en petite touche seulement. Nuit bleu pétrole, affiche ratée multicolore, nouvelle affiche crème et vert sapin.

SON
Pioche seulement dans sons/banque/. papier.mp3 pour chaque couche arrachée, tick.mp3 pour le chrono, carillon.mp3 pour le traîneau, ludique.mp3 dès « on enlève ». Mix final à -14 LUFS. Rends deux fichiers : out/g28-05.mp4 (complet) et out/g28-05-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « ÉCRIS-NOUS EN DM », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-05/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 6 : Waouh. Ça, c'est un site web.

### Voix off
```
[souffle] Waouh. [pause] Non mais… waouh.

[guide, doucement] Pose ton doigt. Fais défiler. Le casque s'ouvre. Chaque pièce se détache et flotte. Continue… Tu passes à l'intérieur.

[émerveillée] Et là, tu te dis : belle vidéo. [amusée] Sauf que c'est un site web.

[pause] [petit rire] Maintenant, regarde le tien. Un menu. Un bloc. Un autre bloc. « Bienvenue sur notre site. » Depuis 2015.

[franche] Ton client ouvre les deux le même soir. À ton avis, il se souvient duquel ?

[explicative] La 3D, ça sert à montrer ce qu'une photo ne montre pas. L'intérieur d'une montre. Une maison pas encore construite. Une voiture sous tous les angles.

[honnête] Et si ton activité n'en a pas besoin, on te le dit.

[élan] Genesis Studio construit ces sites, et on les teste sur un téléphone normal. Pas seulement sur un gros ordinateur.

[chaleureuse] Tu vends quoi ? Dis-le en commentaire. On te répond avec ce qu'on ferait tourner.
```
### Consigne de voix
Voix de femme, 28 ans, émerveillée, presque à voix basse comme dans un musée. Un petit rire en voyant le vieux site, puis franche et simple.

### Légende
```
Tu croyais que c'était une vidéo ? 😮
Dis-nous ce que tu vends, on te dit ce qu'on ferait tourner.

#siteweb #site3d #webdesign #creationsiteweb #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 6 de la série g28, « Waouh. Ça, c'est un site web. ».

FICHIERS
- videos/g28-06/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V016-casque-eclate.mp4
- public/banque-veo/V017-montre-mecanisme.mp4
- public/banque-veo/V018-maison-construction.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V016 absent : refais le casque en 3D dans le code, d'après l'image, avec les six pièces qui s'écartent. Image facultative : I016-casque-eclate.png.
- V017 absent : refais la montre en 3D dans le code : le cadran s'ouvre sur des engrenages dorés. Image facultative : I017-montre-mecanisme.png.
- V018 absent : refais la maison en 3D dans le code : murs, vitres, toit et lumière arrivent l'un après l'autre. Image facultative : I018-maison-construction.png.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2806, dossier src/videos/g28/v06/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Waouh » : V016, le casque entier, fonce vers nous (zoom léger) dès l'image 0. Texte : WAOUH.
2. « Pose ton doigt » : un doigt apparaît, une fine barre de défilement à droite. Sors V016, V017 et V018 en suites d'images et fais-les avancer avec la position du doigt, comme sur un vrai site : s'il s'arrête, tout s'arrête ; s'il remonte, l'image recule.
3. « le casque s'ouvre » : V016 s'ouvre pièce par pièce avec le doigt, trois petites étiquettes : MOUSSE, AIMANT, MEMBRANE.
4. « à l'intérieur » : sur la dernière image de V016, on avance dans la membrane, puis tunnel de lumière en code. Le son devient sourd, puis immense.
5. « c'est un site web » : zoom arrière, tout cela se passait dans un navigateur générique, sur un téléphone. Texte : C'EST UN SITE.
6. « le tien » : un vieux site gris de 2015 : menu serré, photo étirée, blocs. Le doigt fait défiler, rien ne se passe. Boutique fictive « Horizon Déco ».
7. « les deux le même soir » : les deux téléphones côte à côte sur une table de nuit. L'un éclaire toute la chambre, l'autre s'éteint.
8. « une montre, une maison, une voiture » : V017 puis V018, un par phrase, chacun avance avec le doigt. La voiture est faite en 3D par le code et tourne avec le doigt.
9. « on te le dit » : un interrupteur 3D : OUI / NON. Il se pose sur NON, puis un clin d'œil.
10. « un téléphone normal » : le même site tourne sur un téléphone à l'écran rayé.
11. « Tu vends quoi ? » : un socle vide tourne avec le doigt. Logo Genesis Studio + texte de fin.

COULEURS
Casque blanc et orange sur fond vert d'eau. Vieux site gris. Montre dorée, maison terre cuite, voiture bleue. Aucun fond noir.

SON
Pioche seulement dans sons/banque/. whoosh-lent.mp3 calé sur le doigt, magie-lumiere.mp3 dans le tunnel, silence plat sur le vieux site, cinematique.mp3 dès les trois objets. Mix final à -14 LUFS. Rends deux fichiers : out/g28-06.mp4 (complet) et out/g28-06-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « TU VENDS QUOI ? COMMENTE », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-06/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 7 : Oh, oh, oh, oh ! Bonne année, patron !

### Voix off
```
[chante, ambiance de fête] Oh, oh, oh, oh ! [plus fort] Oh, oh, oh, oh !

[enjaillé] Bonne année, patron ! Bonne année, patronne !

[rythmé] Ta boutique a besoin d'une affiche ? Oh, oh ! T'inquiète, on a ça.

[rythmé] Il te faut une vidéo qui donne envie ? Oh, oh ! T'inquiète, on a ça.

[rythmé] Un site ? Une application ? Une boutique en ligne ? [rire] Oh, oh ! T'inquiète, on a ça aussi.

[posé, complice] Tu ne sais pas par où commencer ? C'est normal. Toi, tu couds, tu cuisines, tu répares, tu livres. Nous, on fait en sorte que ça se sache.

[simple] Tu nous racontes ton activité. On t'écrit noir sur blanc ce qu'on va faire, et pour quelle date. Tu valides, on fabrique.

[ça remonte] Et cette année, quand on te demandera « c'est qui, qui t'a fait ça ? », tu répondras…

[chante] Genesis ! Oh, oh, oh, oh !

[chaleureux] Nos DM sont ouverts. Passe nous dire bonne année.
```
### Consigne de voix
Voix d'homme, 28 ans, ambianceur de fête, rythmée, qui chante presque. Laisse un petit temps après chaque « Oh, oh ! » pour que la foule réponde. Au milieu il se pose et parle vrai.

### Légende
```
Oh oh oh ! Il te manque quoi pour 2027 ? 🎉
Affiche, vidéo ou site : réponds en un mot.

#bonneannee #entrepreneur #publicite #siteweb #cameroun
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 7 de la série g28, « Oh, oh, oh, oh ! Bonne année, patron ! ».

FICHIERS
- videos/g28-07/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V019-rue-reveil.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V019 absent : refais la rue en 3D dans le code : quatre rideaux, quatre stores, confettis et ballons. Image facultative : I019-rue-reveil.png.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2807, dossier src/videos/g28/v07/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Oh, oh, oh, oh ! » : trois enseignes de boutiques sautent en rythme à l'image 0, une par « oh ». Texte géant qui rebondit : OH OH OH !
2. « Bonne année » : V019 plein écran, les rideaux se lèvent en rythme avec la voix. 2027 en ballons ajouté en code.
3. « une affiche » : une affiche se déroule du ciel sur une façade. Texte : T'INQUIÈTE.
4. « une vidéo » : un mur entier devient un écran, un plat fume dedans.
5. « Un site, une application, une boutique » : trois portes claquent en rythme : page web, téléphone, panier.
6. « par où commencer ? » : la musique baisse, la rue ralentit. Un patron devant sa porte se gratte la tête.
7. « tu couds, tu cuisines, tu répares, tu livres » : quatre gestes en gros plan, un par verbe, illustrés.
8. « Tu nous racontes » : trois étapes sur une nappe de papier : un message, une feuille signée, un colis.
9. « c'est qui, qui t'a fait ça ? » : toute la rue se tourne vers nous et tend l'oreille.
10. « Genesis ! » : la foule lève les bras, les ballons éclatent, les lettres G E N E S I S tombent en rythme.
11. « Nos DM sont ouverts » : logo Genesis Studio + texte de fin, la fin de V019 et ses confettis derrière.

COULEURS
Une couleur par boutique : jaune, vert, corail, bleu ciel. Ciel clair du matin, confettis de papier.

SON
Pioche seulement dans sons/banque/. afro-premium.mp3 forte pendant les « Oh, oh », baissée au milieu. foule.mp3 répond à chaque « Oh, oh ! ». pop.mp3 pour les ballons. Mix final à -14 LUFS. Rends deux fichiers : out/g28-07.mp4 (complet) et out/g28-07-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « NOS DM SONT OUVERTS », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-07/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 8 : Aïe, mes yeux !

### Voix off
```
[cri de douleur comique] Aïe ! Aïe aïe aïe ! Mes yeux !

[rire] Attends. Je mets mes lunettes de soleil. Bon. On y retourne.

[grimace] Du rouge, du vert, du jaune, du rose, et le texte qui clignote. Un bouton bleu. Un bouton orange. Un bouton… c'est un bouton, ça ? [clic] Non. C'est une photo.

[perdue] Moi, je voulais juste un rendez-vous chez le dentiste ! J'ai trouvé un compteur de visites et un perroquet.

[explicative] Une couleur, ça doit servir. Celle-ci dit : « clique ici ». Celle-là dit : « attention ». Si elles crient toutes ensemble, on n'entend plus rien.

[doucement] Regarde. On éteint tout. Du blanc. Un bleu calme. Un seul bouton orange. [long soupir] Aaah.

[maligne] Tu l'as vu tout de suite, hein ? « Prendre rendez-vous. »

[chaleureuse] Si ton site fatigue les yeux, envoie le lien à Genesis Studio en message privé. On te dit franchement ce qu'on enlèverait. [rire] On a déjà les lunettes.
```
### Consigne de voix
Voix de femme, 30 ans, comédienne, elle surjoue la douleur, se perd, s'énerve gentiment, puis soupire de vrai soulagement. Très vivante.

### Légende
```
Trouve le bouton. Bon courage 🕶️
Ton site pique les yeux ? Envoie le lien en DM.

#siteweb #webdesign #refontesite #creationsiteweb #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 8 de la série g28, « Aïe, mes yeux ! ».

FICHIERS
- videos/g28-08/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V020-perroquet-lunettes.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V020 absent : pars de I020-perroquet-lunettes.png, puis garde l'image, hoche la tête en calque, fais tomber les lunettes de soleil en code. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2808, dossier src/videos/g28/v08/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Aïe ! » : un site criard explose plein écran à l'image 0. Les couleurs tremblent mais ne clignotent pas plus de deux fois par seconde (sécurité pour les personnes sensibles). Texte : AÏE MES YEUX !
2. « mes lunettes de soleil » : des lunettes tombent devant la caméra, tout devient plus sombre.
3. « Du rouge, du vert » : la caméra se faufile entre les blocs, chaque couleur la bouscule au moment du mot.
4. « c'est un bouton, ça ? » : le curseur clique partout, rien ne répond. erreur.mp3.
5. « un perroquet » : V020 sort d'un cadre à paillettes, posé sur un compteur de visites. Cabinet fictif « Docteur Sourire ».
6. « Une couleur, ça doit servir » : les couleurs deviennent des petits personnages qui crient tous dans des mégaphones.
7. « On éteint tout » : une main baisse un gros interrupteur. Noir une demi-seconde, puis blanc très doux.
8. « Un bleu calme. Un seul bouton orange » : les deux couleurs reviennent, posent leur mégaphone et prennent leur place.
9. « Aaah » : la page respire, rien ne bouge pendant deux secondes.
10. « Tu l'as vu tout de suite » : retour rapide sur l'ancien site, avant et après, puis le bouton PRENDRE RENDEZ-VOUS seul.
11. « envoie le lien » : logo Genesis Studio + texte de fin. Fin de V020 : le perroquet porte les lunettes.

COULEURS
Première moitié volontairement criarde, seconde moitié blanche, bleu doux, un seul orange.

SON
Pioche seulement dans sons/banque/. glitch-1.mp3 et glitch-2.mp3 au début, toutes les pistes trop fortes ensemble, puis silence complet sur l'interrupteur. chaleureux.mp3 ensuite. Mix final à -14 LUFS. Rends deux fichiers : out/g28-08.mp4 (complet) et out/g28-08-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « ENVOIE TON LIEN EN DM », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-08/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 9 : Et un, et deux, et trois… il est parti.

### Voix off
```
[rythmé, il claque des doigts] Et un ! Et deux ! Et trois ! [pause] Il est parti.

[commentateur] Qui ça ? Ton client. Il a cliqué sur ton site. Il a vu une page blanche, et un petit rond qui tourne. [endormi] Tourne… tourne… [bâillement]

[direct] Une étude de Google l'a mesuré : si une page met plus de trois secondes sur téléphone, plus d'une personne sur deux s'en va.

[enquêteur] Et ton site, il fait quoi pendant ce temps ? Il porte. Une vidéo énorme. Des photos prévues pour un panneau de bord de route. Douze gadgets que personne n'utilise.

[hilare] Il arrive en courant avec un frigo sur le dos !

[vif] Alors on pose le frigo. On allège les photos. On enlève les gadgets. On teste sur un petit téléphone, avec une petite connexion.

[rythmé] On recommence. Et un ! [surpris] Ah. C'est déjà ouvert.

[chaleureux] Genesis Studio allège ton site, ou t'en construit un neuf. Fais le test : ouvre ton site et compte. [complice] Si tu arrives à quatre, mets ton chiffre en commentaire, on s'en occupe.
```
### Consigne de voix
Voix d'homme, 35 ans, prof de danse qui compte les temps, énergique et drôle. Il bâille vraiment. Il est sincèrement surpris à la fin.

### Légende
```
Ouvre ton site. Compte. Tu arrives à combien ? ⏱️
Réponds avec un chiffre.

#siteweb #vitessesite #creationsiteweb #entrepreneur #boutiqueenligne
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 9 de la série g28, « Et un, et deux, et trois… il est parti. ».

FICHIERS
- videos/g28-09/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V021-coureur-frigo.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V021 absent : pars de I021-coureur-frigo.png, puis calques : corps, jambes et frigo séparés, course sur place, piste qui défile en code. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2809, dossier src/videos/g28/v09/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Et un ! Et deux ! Et trois ! » : chiffres géants qui frappent le sol, un par temps, dès l'image 0. Au trois, un bonhomme saute hors du cadre. Texte : IL EST PARTI.
2. « une page blanche » : la caméra entre dans son téléphone : désert blanc, un rond qui tourne au loin.
3. « Tourne… tourne » : le rond ralentit, une toile d'araignée s'y accroche.
4. « plus d'une personne sur deux » : une file de dix personnes sur un quai, plus de la moitié descend. Petit texte : Source : Google, 2017.
5. « Il porte » : le site devient le petit coureur jaune. Des objets en code lui tombent dessus : une télé, un panneau géant, douze gadgets.
6. « un frigo » : V021 plein écran, il court avec le frigo, au ralenti, héroïque. Texte : AVEC UN FRIGO.
7. « on pose le frigo » : un objet enlevé par phrase, il se redresse à chaque fois.
8. « un petit téléphone » : essai en haut d'une colline avec une seule barre de réseau.
9. « Et un ! » : même plan que le 1. Le chiffre 1 n'a pas fini de tomber que la page est ouverte.
10. « ouvre ton site et compte » : chrono vide face à nous. Texte : À TOI. COMPTE.
11. « mets ton chiffre » : le coureur franchit une ligne d'arrivée avec le logo Genesis Studio + texte de fin.

COULEURS
Piste d'athlétisme brique et ciel bleu, coureur jaune, frigo menthe.

SON
Pioche seulement dans sons/banque/. frappe.mp3 sur chaque chiffre, silence total après « trois ». Le bâillement reste à découvert. ludique.mp3 pour la course, succes.mp3 à l'arrivée. Mix final à -14 LUFS. Rends deux fichiers : out/g28-09.mp4 (complet) et out/g28-09-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « TON CHIFFRE EN COMMENTAIRE », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-09/legende.txt, puis commit et push sur genesis-2027.
```

## Vidéo 10 : Toc toc toc. C'est le plugin.

### Voix off
```
[il frappe à la porte] Toc, toc, toc. [voix mielleuse] Bonjour ! C'est le plugin. Je viens pour le petit bouton de partage.

[conteur] Tu lui ouvres. Il est gentil. Il pose son petit bouton. [plus bas] Et il garde un double de tes clés.

[accélère] Un deuxième arrive, pour les photos. Un troisième, pour la météo. [stop] La météo ? Tu vends des chaussures !

[compte] Vingt plugins. Vingt doubles de tes clés. Et celui de 2019 ? Plus personne ne le surveille.

[sérieux] En 2025, dans l'univers WordPress, neuf nouvelles failles sur dix venaient des plugins. Et pour les plus graves, les attaques démarrent parfois en quelques heures.

[rassurant] Un plugin n'est pas un voleur. Mais on choisit qui entre chez soi.

[vif] Genesis Studio fait le tour de la maison. On garde les utiles. On les met à jour. On raccompagne les autres. Ou on te construit un site sur mesure, avec juste les portes qu'il faut.

[il frappe] Toc, toc, toc. [rire chaleureux] T'inquiète, cette fois, c'est nous. Ouvre-nous en DM.
```
### Consigne de voix
Voix d'homme, 40 ans, conteur. Il joue le plugin avec une voix mielleuse et trop polie. Il accélère quand la maison se remplit. Fin souriante.

### Légende
```
Combien de plugins ont tes clés ? 🔑
Donne le chiffre en commentaire.

#wordpress #siteweb #cybersecurite #creationsiteweb #entrepreneur
```
### Prompt
```
Tu travailles dans le dépôt giresse-motion-showcase., branche genesis-2027.
Lis CLAUDE.md puis GENESIS-2027.md. Produis la vidéo n° 10 de la série g28, « Toc toc toc. C'est le plugin. ».

FICHIERS
- videos/g28-10/voix.wav : la voix off (texte exact dans GENESIS-2027.md)
- public/banque-veo/V022-porte-jaune.mp4
- public/banque-veo/V023-maison-poupee.mp4
S'il manque la voix, arrête-toi et dis-le-moi.

SI UN PLAN VEO MANQUE (limite atteinte)
Ne t'arrête pas. Prends son image dans public/banque-veo/ et anime-la toi-même, ou refais la scène en 3D si c'est indiqué, avec profondeur, lumière et ombres. Le résultat doit rester aussi soigné que le reste. Dis-moi à la fin quels plans tu as remplacés.
- V022 absent : refais la porte en 3D dans le code : trois secousses, puis ouverture sur une lumière dorée. Image facultative : I022-porte-jaune.png.
- V023 absent : pars de I023-maison-poupee.png, puis garde l'image éteinte et allume les pièces une par une en code, puis zoome vers la cave. Si l'image manque aussi, arrête-toi et dis-le-moi.
Les plans Veo présents sont les images fortes de la vidéo : montre-les plein écran, nets, avec leur propre son quand il est bon. Vérifie leur format. S'ils sont en paysage, recadre-les en 9:16 sans les déformer. Tous les textes, écrans et logos sont ajoutés en code par-dessus.

FORMAT
1080 x 1920, 30 images par seconde, durée = la voix + 1,5 s.
Composition G2810, dossier src/videos/g28/v10/. Tout est en français.

DÉROULÉ, calé sur les mots de la voix (jamais sur des secondes fixes)
1. « Toc, toc, toc » : V022 plein écran dès l'image 0. Cale les trois coups de la porte sur les trois « toc » (ajuste la vitesse, pas la voix). Texte : TOC TOC TOC.
2. « C'est le plugin » : V022 s'ouvre. Dans l'embrasure, ajoutée en code : une petite boîte souriante en cravate, avec une prise électrique à la place des pieds.
3. « un double de tes clés » : il sort en reculant, on voit la clé briller dans son dos.
4. « pour les photos, pour la météo » : ils arrivent en file, l'un avec un appareil photo, l'autre avec son nuage de pluie personnel.
5. « Tu vends des chaussures ! » : il pleut dans la boutique de chaussures.
6. « Vingt plugins » : V023, la maison s'allume pièce par pièce, pleine à craquer, vingt clés pendent au mur. Compteur : 20.
7. « celui de 2019 » : la fin de V023 avance vers la cave, fenêtre grande ouverte. Le vieux plugin y dort, ajouté en code.
8. « neuf sur dix » : dix fenêtres s'ouvrent, neuf ont une clé de plugin. Petit texte : Source : Patchstack, 2026.
9. « en quelques heures » : une horloge fait cinq tours, des ombres approchent du jardin. Reste drôle, pas effrayant.
10. « le tour de la maison » : une lampe torche passe de pièce en pièce. Les utiles reçoivent un badge, les autres leur manteau.
11. « juste les portes qu'il faut » : la maison se replie et devient petite, claire, solide.
12. « cette fois, c'est nous » : V022 de nouveau. La lumière dorée s'ouvre sur le logo Genesis Studio + texte de fin.

COULEURS
Maison de poupée en jaune, bleu canard et brique. Nuit étoilée douce dehors.

SON
Pioche seulement dans sons/banque/. frappe.mp3 pour les coups à la porte, pop.mp3 pour chaque arrivée, pluie.mp3 une seconde, ludique.mp3 bas, vent-doux.mp3 pour la cave. Mix final à -14 LUFS. Rends deux fichiers : out/g28-10.mp4 (complet) et out/g28-10-sans-musique.mp4 (voix + bruitages).

RÈGLES
- C'est une publicité pour Genesis Studio. Le problème se comprend dans les 3 premières secondes, la différence se VOIT, puis on invite à écrire en DM ou en commentaire, sur TikTok.
- Rendu soigné, au niveau des vidéos g27-01 et g27-02 : vraies matières, vraie lumière, ombres, profondeur. Pas de dessin plat ni de formes pauvres.
- Aucun prix, nulle part. N'importe aucune constante PRIX_ ou DELAI_.
- Quatre mots maximum par écran, sauf l'accroche et les textes écrits dans le déroulé. Aucun texte dans les 380 pixels du bas ni les 150 du haut.
- Sous-titres mot à mot, petits. N'affiche jamais les balises entre crochets.
- Un changement visible au moins toutes les 2 secondes, sauf pendant les silences voulus.
- Décor, typographie et transitions propres à cette vidéo. Aucune vraie marque, aucune vraie interface.
- Fin sur TikTok : le nom Genesis Studio et le texte « ÉCRIS-NOUS EN DM », fixes pendant la dernière seconde. Aucun numéro de téléphone ni autre application, à l'écran comme dans la légende. N'utilise pas FinGenesis tel quel s'il affiche le numéro. Pas de copie du logo ni des boutons de TikTok : une simple bulle de message dessinée par nous.

AVANT DE ME LA DONNER
Regarde les images à 0 s, 0,5 s, 1 s, 2 s et 3 s, puis une planche de toute la vidéo. L'accroche doit se comprendre sans le son. Corrige, écris videos/g28-10/legende.txt, puis commit et push sur genesis-2027.
```

## Sources des chiffres

- Les sites camerounais sont fragiles : Bilan de septembre 2026 : 5 369 failles relevées sur 150 sites publics et privés analysés depuis janvier. Cela fait environ 36 par site. C'est l'argument de la vidéo 2. https://cameroon-tribune.cm/article.html/81162/fr.html/lutte-contre-la-cybercriminalite-la-riposte-nationale-s-organise
- Les plugins sont la porte d'entrée : 91 % des nouvelles failles WordPress de 2025 étaient dans des plugins. Pour les plus attaquées, l'attaque de masse commence en cinq heures (médiane). C'est la vidéo 10. https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/, https://www.swif.ai/blog/wordpress-security-statistics
- Le site fait par l'IA toute seule se reconnaît : Dégradé violet, trois cartes, une promesse vague : plusieurs agences françaises décrivent exactement les mêmes signes. Côté sécurité, 91 % de 200 applications faites avec l'IA avaient au moins une faille. C'est la vidéo 4. https://falia.co/perspectives/conception-de-site-web/reconnaitre-site-fait-avec-ia/, https://bracaval.fr/site-fait-avec-ia/, https://zemorait.com/is-vibe-coding-safe/
- Le site 3D au défilement attire : Sur TikTok, les vidéos sur les sites 3D plaisent : plusieurs dépassent 10 000 mentions J'aime, et l'une atteint 181 500. C'est la vidéo 6. https://www.tiktok.com/discover/Web-design?lang=en, https://www.tiktok.com/discover/scrolller-website
- La lenteur et l'apparence font fuir : 53 % des gens quittent une page mobile qui met plus de 3 secondes (Google, 2017). Et 46 % des remarques sur la crédibilité d'un site portent sur son apparence (Stanford, 2002). Ces études sont anciennes mais restent la référence. Vidéos 8 et 9. https://searchlab.nl/fr/statistiques/statistiques-webdesign-premiere-impression-2026
- L'image décide de l'achat : 75 % des acheteurs en ligne disent s'appuyer sur les photos du produit. Vidéos 1 et 3. https://www.photoroom.com/fr/industry-trends/the-product-visuals-playbook
- Une affiche a 2 à 3 secondes : Au-delà, le regard part ailleurs. Vidéo 5. https://graphiste.com/blog/construire-une-affiche-publicitaire
- Le début : un son, un problème : Les guides publicitaires de 2026 mettent en tête l'effet de surprise (image ou son dans la première demi-seconde) et le problème dit tout de suite. Le rire, le « Ho ho ho » et le « Oh, oh, oh » vont dans ce sens. https://tikadtools.com/blog/tiktok-ads-hooks/, https://video.scryptool.space/blog/tiktok-ad-hooks
- La semaine du Nouvel An : Les formats qui montent parlent de 2027 et du bilan de l'année. La vidéo 7 prend ce moment. https://www.takema-studio.com/marques/trends-tiktok-decembre-2026, https://virlo.ai/trends
