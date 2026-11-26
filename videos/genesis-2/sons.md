# Genesis #2 — feuille de sons

**Musique :** `minimal-tech.mp3` (117,5 BPM), lue à partir de 36,25 s du morceau. Démarre à l'image 0 (fondu d'entrée 0,3 s), fondu de sortie 0,8 s sur l'image finale (31,15 → 31,95 s).
- Le **drop** du morceau (62,6 s) tombe sur la **révélation du logo final** (26,45 s). La cassure qui le précède (≈ 24,4 → 26,4 s dans la vidéo) est remplie par le riser.
- Les coupes sont calées sur la voix (images inchangées) ; le décalage de la musique a été choisi pour que les coupes clés tombent sur un temps : « Voici » 8,62 s, logo 9,14 s, bureau 17,55 s, « Nous » 24,86 s, logo final 26,45 s (0 à 3 images d'écart).
- Volume : 35 % sans voix, 18 % sous la voix, rampes de 0,2 s.

**Mixage :** voix 100 % · effets 45-75 % · normalisation finale −14 LUFS (true peak −1 dBFS).

| Temps | Effet | Volume | Ce qui se passe |
|---|---|---|---|
| 0.00 s | `swoosh-texte` | 45 % | « Vous » géant entre |
| 1.10 s | `pop` | 60 % | pastille taupe « quelque chose » |
| 2.10 s | `whoosh-rapide` | 65 % | coupe → « Un business » |
| 2.30 s | `pop` | 55 % | icônes 3D qui apparaissent |
| 2.75 s | `whoosh-lent` | 55 % | l'iPhone monte et s'incline |
| 3.25 s | `whoosh-rapide` | 65 % | coupe → « Une idée » |
| 3.35 s | `pop` | 55 % | cartes photos (1) |
| 3.55 s | `pop` | 55 % | cartes photos (2) |
| 5.12 s | `swoosh-texte` | 45 % | « connue. » dans son bloc |
| 5.95 s | `whoosh-rapide` | 65 % | coupe → « Maintenant » |
| 6.55 s | `whoosh-lent` | 55 % | « Maintenant » traverse l'écran |
| 6.85 s | `pop` | 55 % | sphère et étiquettes en orbite |
| 8.62 s | `whoosh-rapide` | 65 % | coupe → « Voici » |
| 9.14 s | `riser` (3,1 s) | 55 % | montée 1,5 s avant le logo |
| 9.14 s | `impact` | 60 % | logo Genesis Studio |
| 9.47 s | `clavier` (0,62 s, ×1.5) | 60 % | « genesis-studio » se tape |
| 10.45 s | `whoosh-rapide` | 65 % | coupe → liste des services |
| 10.55 s | `pop` | 55 % | maquette Motion design |
| 11.60 s | `pop` | 55 % | maquette Sites web |
| 12.36 s | `pop` | 55 % | maquette Applications |
| 13.26 s | `pop` | 55 % | maquette Automatisation |
| 13.50 s | `succes` | 55 % | étape « Nouvelle commande » validée |
| 13.70 s | `succes` | 55 % | étape « Facture envoyée » validée |
| 13.90 s | `succes` | 55 % | étape « Message au client » validée |
| 14.10 s | `succes` | 55 % | étape « Stock mis à jour » validée |
| 14.25 s | `whoosh-rapide` | 65 % | coupe → « Tout ce qu'il faut » |
| 14.40 s | `pop` | 55 % | tuiles des 4 services |
| 15.80 s | `swoosh-texte` | 45 % | « marque » dans son bloc |
| 16.70 s | `pop` | 60 % | carte Genesis Studio « au même endroit » |
| 17.55 s | `whoosh-rapide` | 65 % | coupe → bureau « Le jour » |
| 18.48 s | `whoosh-lent` | 60 % | la pièce passe à « La nuit » |
| 19.45 s | `whoosh-rapide` | 65 % | coupe → pilote automatique |
| 19.62 s | `toggle` | 70 % | interrupteur sur ON |
| 20.20 s | `succes` | 55 % | ✓ Créer une pub |
| 20.55 s | `succes` | 55 % | ✓ Publier sur les réseaux |
| 21.08 s | `succes` | 55 % | ✓ Répondre aux clients |
| 21.50 s | `succes` | 55 % | ✓ Envoyer les factures |
| 21.90 s | `succes` | 55 % | ✓ Relancer les paniers |
| 22.30 s | `succes` | 55 % | ✓ Suivre les ventes |
| 22.42 s | `whoosh-rapide` | 65 % | coupe → grille de visuels |
| 22.95 s | `whoosh-lent` | 55 % | la grille explose |
| 23.22 s | `whoosh-rapide` | 65 % | coupe → « Vous gérez votre business » |
| 23.29 s | `tick` (1,35 s, ×2) | 55 % | le chiffre compte (s'arrête avec lui à 24,64 s) |
| 24.66 s | `impact` | 60 % | 48 750 $ s'arrête |
| 24.86 s | `whoosh-rapide` | 65 % | coupe → « Nous, » |
| 25.95 s | `scintillement` | 60 % | éclat qui balaie « briller. » |
| 26.45 s | `riser` (3,0 s) | 55 % | montée 1,5 s avant le logo final (cassure de la musique) |
| 26.45 s | `impact` | 75 % | logo Genesis Studio final |
| 26.45 s | `bass-drop` | 60 % | drop de la musique sur le logo |
| 27.72 s | `swoosh-texte` | 55 % | « Votre studio digital, à Douala. » |
| 30.00 s | `pop` | 60 % | pastille WhatsApp |

Le pic de chaque effet est calé sur l'événement (table `PIC` dans `src/ui/Son.tsx`). Les whooshes longs sont placés dans les silences de la voix (2,75 s · 6,55 s · 18,48 s · 22,95 s).
