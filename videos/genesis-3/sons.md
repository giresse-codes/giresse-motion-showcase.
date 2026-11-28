# Genesis #3 — feuille de sons

**Musique :** `trap-sombre.mp3` (152 BPM, mesuré avec `outils/tempo.py`), lue à partir de 4,54 s du morceau. Démarre à l'image 0 (fondu d'entrée 0,3 s), fondu de sortie 0,8 s sur l'image finale (22,40 → 23,20 s).
- **Drop** du morceau (20,94 s, après 1,15 s de basses coupées) = **logo Genesis Studio** (16,40 s). Le riser remplit la coupure.
- Le retour de basse précédent (17,77 s du morceau) tombe sur la coupe vers le portable (13,24 s).
- **Toutes les coupes sont sur un temps** de la grille 152 BPM ancrée sur le drop : 3,37 · 5,74 · 7,32 · 10,87 · 13,24 · 16,40 · 17,58 · 20,74 s, choisies dans les silences de la voix.
- Volume : 35 % sans voix, 18 % sous la voix, rampes de 0,2 s.

**Mixage :** voix 100 % · effets 45-75 % · normalisation finale −14 LUFS (true peak −1 dBFS).

| Temps | Effet | Volume | Ce qui se passe |
|---|---|---|---|
| 0.00 s | `swoosh-texte` | 50 % | « PAS DE CAMÉRA. » entre |
| 0.98 s | `swoosh-texte` | 50 % | « PAS DE STUDIO. » |
| 2.12 s | `swoosh-texte` | 50 % | « JUSTE DU CODE. » |
| 3.37 s | `clic` | 75 % | la touche G s'enfonce et s'allume |
| 3.80 s | `whoosh-lent` | 60 % | la caméra plonge dans la touche |
| 3.85 s | `glitch-doux` (1,9 s) | 60 % | tunnel de code qui tourne |
| 4.50 s | `swoosh-texte` | 45 % | « LA MACHINE ÉCRIT. » |
| 5.74 s | `whoosh-rapide` | 65 % | coupe : point blanc → fil de fer |
| 5.85 s | `glitch-doux` (1,2 s) | 50 % | le fil de fer se construit |
| 6.42 s | `pop` | 55 % | les cotes apparaissent |
| 7.32 s | `whoosh-rapide` | 65 % | coupe : la matière remplit le fil de fer |
| 7.62 s | `whoosh-lent` | 55 % | gros plan sur l'étiquette |
| 8.94 s | `scintillement` | 65 % | la lumière balaie la bouteille |
| 9.90 s | `whoosh-lent` | 60 % | la bouteille fait un tour complet |
| 10.87 s | `whoosh-rapide` | 65 % | coupe : la caméra recule |
| 11.00 s | `scintillement` | 50 % | anneaux lumineux qui s'allument |
| 12.26 s | `impact` | 60 % | « VOTRE PUB. » |
| 13.24 s | `whoosh-rapide` | 65 % | coupe : le portable la nuit (retour de basse) |
| 13.40 s | `swoosh-texte` | 50 % | « LIVRÉE EN 24 H » |
| 14.68 s | `swoosh-texte` | 50 % | « SANS TOURNAGE. » |
| 16.40 s | `riser` (3,0 s) | 60 % | montée 1,5 s avant le logo (pic à 16,40 s) |
| 16.40 s | `impact` | 75 % | logo Genesis Studio |
| 16.40 s | `bass-drop` | 60 % | drop de la musique sur le logo |
| 17.58 s | `whoosh-rapide` | 65 % | coupe : bloc d'offre |
| 17.70 s | `swoosh-texte` | 50 % | « JE CRÉE VOTRE PUB » |
| 18.96 s | `pop` | 60 % | le prix apparaît |
| 20.74 s | `whoosh-rapide` | 65 % | coupe : carte de fin |
| 20.95 s | `pop` | 60 % | pastille WhatsApp |

Le temps indiqué est celui du pic de l'effet (table `PIC` dans `src/audio/Sfx.tsx`) ; le riser commence donc environ 1,8 s plus tôt.
