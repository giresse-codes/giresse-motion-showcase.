import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, random, staticFile } from "remotion";
import carres from "./carres.json";

const C = carres.taille;
const L = 1440;
const H = 2560;
const SOL = 1980; // les carrés sortent par le bas de l'écran

/**
 * Le burger (image « éclatée ») découpé en carrés de couleur.
 * sens 1 : il tombe en morceaux ; sens -1 : les morceaux remontent et le reforment.
 * t : secondes depuis le début du mouvement.
 */
export const Carres: React.FC<{ t: number; sens: 1 | -1; duree?: number }> = ({ t, sens, duree = 1.9 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [h] = useState(() => delayRender("image éclatée"));
  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = staticFile("g27-01/eclate.jpg");
  }, []);
  useLayoutEffect(() => {
    if (!img || !ref.current) return;
    const g = ref.current.getContext("2d")!;
    g.clearRect(0, 0, L, H);
    for (const [c, r, R, V, B] of carres.cases) {
      const a = random(`a${c}-${r}`);
      const b = random(`b${c}-${r}`);
      const x0 = c * C;
      const y0 = r * C;
      let x = x0;
      let y = y0;
      let rot = 0;
      let ech = 1;
      let plat = 1; // 0 = photo, 1 = carré de couleur
      if (sens === 1) {
        // le haut part en premier, avec un peu de désordre
        const dep = ((y0 - 560) / 1200) * 0.42 + a * 0.3;
        const u = t - dep;
        plat = Math.min(1, Math.max(0, (t + 0.06 - dep * 0.35) / 0.12));
        if (u > 0) {
          x = x0 + (b - 0.5) * 760 * u + (x0 - L / 2) * 0.35 * u;
          y = y0 - (260 + 520 * a) * u + 0.5 * 5200 * u * u;
          rot = (b - 0.5) * 9 * u;
          if (y > SOL + 500) continue;
        }
      } else {
        // le bas se pose en premier, puis le reste s'empile
        const dep = ((1800 - y0) / 1300) * (duree - 0.95) + a * 0.25;
        const k = Math.min(1, Math.max(0, (t - dep) / 0.7));
        const e = 1 - Math.pow(1 - k, 3);
        if (k <= 0) continue;
        const xd = L / 2 + (b - 0.5) * 1500;
        const yd = SOL + 300 + a * 300;
        const ang = (1 - e) * (b - 0.5) * 6;
        const px = xd + (x0 - xd) * e;
        x = px + Math.sin((1 - e) * 5 + a * 6) * 120 * (1 - e);
        y = yd + (y0 - yd) * e;
        rot = ang;
        ech = 1 + 0.5 * (1 - e);
        plat = 1 - Math.min(1, Math.max(0, (t - (duree - 0.25)) / 0.22));
      }
      g.save();
      g.translate(x + C / 2, y + C / 2);
      g.rotate(rot);
      g.scale(ech, ech);
      const j = rot === 0 && plat < 1 ? 0.5 : 0;
      if (plat < 1) g.drawImage(img, x0, y0, C, C, -C / 2 - j, -C / 2 - j, C + 2 * j, C + 2 * j);
      if (plat > 0) {
        g.globalAlpha = plat;
        g.fillStyle = `rgb(${R},${V},${B})`;
        g.fillRect(-C / 2, -C / 2, C - 1, C - 1);
      }
      g.restore();
    }
    continueRender(h);
  }, [img, t, sens, duree, h]);
  return <canvas ref={ref} width={L} height={H} style={{ position: "absolute", left: 0, top: 0 }} />;
};
