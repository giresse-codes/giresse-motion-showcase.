// Génère public/iphone.png (cadre, écran transparent).
// Le logo public/logo-genesis.png est fourni par la marque.
// Usage : node scripts/generate-assets.mjs  (nécessite Playwright + Chromium)
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
import path from 'node:path';

const out = (f) => path.resolve('public', f);

// Géométrie du cadre (doit rester synchronisée avec IPHONE dans src/config.ts)
const W = 1040, H = 2080;          // PNG
const BX = 20, BW = 1000;          // corps
const BEZEL = 30, R_BODY = 150, R_SCREEN = 122;

const iphone = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="ti" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#4a4a4d"/><stop offset="0.04" stop-color="#1c1c1e"/>
      <stop offset="0.5" stop-color="#2b2b2e"/><stop offset="0.96" stop-color="#1c1c1e"/>
      <stop offset="1" stop-color="#4a4a4d"/>
    </linearGradient>
    <linearGradient id="btn" x1="0" x2="1"><stop offset="0" stop-color="#555558"/><stop offset="1" stop-color="#1e1e20"/></linearGradient>
    <mask id="m">
      <rect x="${BX}" y="0" width="${BW}" height="${H}" rx="${R_BODY}" fill="#fff"/>
      <rect x="${BX + BEZEL}" y="${BEZEL}" width="${BW - 2 * BEZEL}" height="${H - 2 * BEZEL}" rx="${R_SCREEN}" fill="#000"/>
    </mask>
  </defs>
  <!-- boutons -->
  <rect x="6" y="330" width="22" height="90" rx="6" fill="url(#btn)"/>
  <rect x="6" y="500" width="22" height="160" rx="6" fill="url(#btn)"/>
  <rect x="6" y="690" width="22" height="160" rx="6" fill="url(#btn)"/>
  <rect x="${W - 28}" y="560" width="22" height="250" rx="6" fill="url(#btn)"/>
  <!-- corps -->
  <g mask="url(#m)">
    <rect x="${BX}" y="0" width="${BW}" height="${H}" rx="${R_BODY}" fill="url(#ti)"/>
    <rect x="${BX + 9}" y="9" width="${BW - 18}" height="${H - 18}" rx="${R_BODY - 9}" fill="#050505"/>
  </g>
  <rect x="${BX + 1.5}" y="1.5" width="${BW - 3}" height="${H - 3}" rx="${R_BODY - 1.5}" fill="none" stroke="#6a6a6e" stroke-width="3" opacity="0.7"/>
  <!-- Dynamic Island -->
  <rect x="${W / 2 - 125}" y="${BEZEL + 34}" width="250" height="74" rx="37" fill="#000"/>
  <circle cx="${W / 2 + 80}" cy="${BEZEL + 71}" r="13" fill="#0d0d10"/>
</svg>`;

const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: W, height: H}});
await page.setContent(`<html><body style="margin:0;background:transparent">${iphone}</body></html>`);
await page.locator('svg').screenshot({path: out('iphone.png'), omitBackground: true});

await browser.close();
console.log('ok');
