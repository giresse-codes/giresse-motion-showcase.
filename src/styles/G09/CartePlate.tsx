import React, { useMemo } from "react";
import { G09, ITI, pointIti } from "./Ville3D";

/* Version 2D (vue de dessus) de la même maquette, pour l'écran de l'appli. */

const alea = (graine: number) => {
  let s = graine;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};

export const CartePlate: React.FC<{
  largeur: number;
  hauteur: number;
  p: number;
  centre?: [number, number]; // centre de la vue (coordonnées maquette)
  echelle?: number; // px par unité
  f?: number;
}> = ({ largeur, hauteur, p, centre = [0, 0], echelle = 22, f = 0 }) => {
  const X = (x: number) => largeur / 2 + (x - centre[0]) * echelle;
  const Y = (z: number) => hauteur / 2 + (z - centre[1]) * echelle;
  const blocs = useMemo(() => {
    const r = alea(5);
    const out: { x: number; z: number; w: number; d: number }[] = [];
    for (let gx = -6; gx <= 5; gx++)
      for (let gz = -6; gz <= 6; gz++) {
        const cx = gx * 3 + 1.5;
        const cz = gz * 3 + 1.5;
        if (cx > -2.2 && cx < 6.2) continue;
        out.push({ x: cx, z: cz, w: 1.9 + r() * 0.3, d: 1.9 + r() * 0.3 });
      }
    return out;
  }, []);
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const [x, , z] = pointIti((i / 120) * p);
    pts.push(`${X(x)},${Y(z)}`);
  }
  const [px, , pz] = pointIti(p);
  const [ax, az] = ITI[0];
  const [bx, bz] = ITI[ITI.length - 1];
  const pulse = (f % 30) / 30;
  return (
    <svg width={largeur} height={hauteur} style={{ display: "block", background: "#EEF1F4" }}>
      {/* routes */}
      {Array.from({ length: 15 }).map((_, i) => {
        const v = (i - 7) * 3;
        return (
          <g key={i}>
            <line x1={X(v)} y1={0} x2={X(v)} y2={hauteur} stroke="#ffffff" strokeWidth={0.7 * echelle} />
            <line x1={0} y1={Y(v)} x2={largeur} y2={Y(v)} stroke="#ffffff" strokeWidth={0.7 * echelle} />
          </g>
        );
      })}
      {/* fleuve */}
      <rect x={X(-0.6)} y={0} width={5.2 * echelle} height={hauteur} fill={G09.eau}  />
      {/* pont */}
      <line x1={X(-2.2)} y1={Y(0)} x2={X(6.2)} y2={Y(0)} stroke="#d7dbe0" strokeWidth={0.84 * echelle} />
      {/* îlots */}
      {blocs.map((b, i) => (
        <rect key={i} x={X(b.x - b.w / 2)} y={Y(b.z - b.d / 2)} width={b.w * echelle} height={b.d * echelle} rx={0.2 * echelle} fill="#DDE2E7" />
      ))}
      {/* parcs */}
      <circle cx={X(-7.5)} cy={Y(-4.5)} r={0.8 * echelle} fill="#BDE5C3" />
      <circle cx={X(10.5)} cy={Y(4.5)} r={0.9 * echelle} fill="#BDE5C3" />
      {/* itinéraire */}
      {p > 0 && <polyline points={pts.join(" ")} fill="none" stroke={G09.bleu} strokeWidth={0.32 * echelle} strokeLinecap="round" strokeLinejoin="round" />}
      <circle cx={X(ax)} cy={Y(az)} r={0.35 * echelle} fill={G09.vert} stroke="#fff" strokeWidth={0.12 * echelle} />
      <circle cx={X(bx)} cy={Y(bz)} r={0.35 * echelle} fill={G09.rouge} stroke="#fff" strokeWidth={0.12 * echelle} />
      <circle cx={X(px)} cy={Y(pz)} r={(0.5 + pulse * 0.8) * echelle} fill={G09.bleu} opacity={0.25 * (1 - pulse)} />
      <circle cx={X(px)} cy={Y(pz)} r={0.42 * echelle} fill={G09.bleu} stroke="#fff" strokeWidth={0.15 * echelle} />
    </svg>
  );
};
