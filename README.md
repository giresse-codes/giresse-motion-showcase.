# giresse-motion-showcase

Vidéos motion design en [Remotion](https://www.remotion.dev/) (TypeScript).

## GenesisMessagePaiement

Pub verticale 1080×1920, 30 i/s, 42 s pour **Genesis Studio** : du message WhatsApp au paiement,
sans ressaisie. Style Apple monochrome (#D8D9DB, #111111, #8A8A8E, #F2F2F3), Inter ExtraBold +
Instrument Serif Italic.

```bash
npm install
npm run dev          # Remotion Studio (aperçu)
npx remotion render GenesisMessagePaiement out/genesis-message-paiement.mp4
```

### Où modifier quoi

- `src/config.ts` : **tous les textes, prix, noms, le contact**, le découpage des plans et le calage de
  la voix off (`AUDIO.clips` : chaque phrase de `voiceover.mp3` est placée au début de son plan).
  Syntaxe des textes : `*accent*` (serif italique), `[mot]` (rectangle noir), `\n` (retour à la ligne).
- `src/scenes/` : un fichier par plan (S01 → S10).
- `src/components/` : fond, texte mot par mot, cartes 3D, pastilles, iPhone, écran verrouillé, notifications.

### Fichiers dans `public/`

| Fichier | Rôle |
| --- | --- |
| `voiceover.mp3` | voix off (34,4 s) |
| `music.mp3` | ambiance, jouée en boucle à 25 % |
| `iphone.png` | cadre iPhone (écran transparent), généré par `scripts/generate-assets.mjs` |
| `logo-genesis.png` | logo Genesis Studio (fond détouré) |
| `photo-boutique.jpg`, `photo-cliente.jpg`, `photo-robes.jpg` | photos (affichées en noir et blanc, `PHOTOS.noirEtBlanc`) |
