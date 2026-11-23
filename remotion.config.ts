import {Config} from '@remotion/cli/config';
import fs from 'node:fs';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setCrf(16);

// Environnement cloud (proxy HTTPS) : réutilise le Chromium local s'il existe, car il fait
// confiance au magasin de certificats du système (nécessaire pour charger Google Fonts).
// Ailleurs, Remotion télécharge et utilise son propre navigateur.
const localChromium = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
if (fs.existsSync(localChromium)) {
  Config.setBrowserExecutable(localChromium);
}
