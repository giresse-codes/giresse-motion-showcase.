import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { G11 } from "./theme";

const CODE = [
  "const pub = new Scene({ format: '1080x1920' });",
  "pub.ajouter(produit.fil_de_fer());",
  "await rendu.matiere('verre', { reflets: 0.9 });",
  "lumiere.balayer({ de: -1, a: 1, duree: 0.8 });",
  "camera.orbite(produit, { vitesse: 0.4 });",
  "export default function Pub() {",
  "  return <Produit nom='Wouri Fresh' />;",
  "}",
  "for (const plan of storyboard) plan.caler(beat);",
  "texte.ecrire('LE CODE DEVIENT LA FORME');",
  "livraison.programmer({ delai: '24 h' });",
  "const anneaux = creerAnneaux(3, '#C6FF3D');",
];

const textureCode = () => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.font = "500 30px 'DejaVu Sans Mono', monospace";
  let y = 30;
  let i = 0;
  while (y < 1024) {
    const l = CODE[i % CODE.length];
    const vif = i % 3 === 0;
    ctx.fillStyle = vif ? G11.accent : i % 3 === 1 ? "rgba(220,230,210,0.55)" : "rgba(198,255,61,0.35)";
    ctx.fillText(l, 20 + (i * 37) % 120, y);
    y += 42;
    i++;
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 6);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

/** Tunnel de code qui tourne, jusqu'à un point blanc (`flash` 0..1). */
export const TunnelCode: React.FC<{ flash?: number }> = ({ flash = 0 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const tex = useMemo(() => textureCode(), []);
  tex.offset.set(f * 0.004, -f * 0.045);
  const point = interpolate(flash, [0, 1], [0.04, 1.6]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 70, position: [0, 0, 0], near: 0.1, far: 80 }}>
        <fog attach="fog" args={["#000", 4, 34]} />
        <mesh rotation={[Math.PI / 2, f * 0.012, 0]} position={[0, 0, -30]}>
          <cylinderGeometry args={[2.4, 2.4, 64, 48, 1, true]} />
          <meshBasicMaterial map={tex} side={THREE.BackSide} toneMapped={false} />
        </mesh>
      </ThreeCanvas>
      {/* point blanc au bout */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,1) 0%, rgba(240,255,210,0.95) ${point * 8}%, rgba(198,255,61,0.35) ${point * 18 + 2}%, rgba(0,0,0,0) ${point * 35 + 6}%)`,
        }}
      />
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(flash, [0.75, 1], [0, 1], { extrapolateLeft: "clamp" }) }} />
    </AbsoluteFill>
  );
};
