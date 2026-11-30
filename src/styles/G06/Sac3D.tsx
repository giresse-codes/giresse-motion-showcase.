import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useVideoConfig } from "remotion";
import { G06 } from "./theme";

/* Sac de livraison posé sur une table en bois, sous un spot chaud. */

const bois = () => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(0, 0, 1024, 1024);
  let s = 3;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  // planches
  for (let p = 0; p < 6; p++) {
    const y0 = p * 171;
    const teinte = 30 + r() * 25;
    ctx.fillStyle = `hsl(${24 + r() * 6}, 45%, ${teinte}%)`;
    ctx.fillRect(0, y0, 1024, 168);
    for (let k = 0; k < 90; k++) {
      ctx.strokeStyle = `rgba(${40 + r() * 30},${20 + r() * 15},${8},${0.15 + r() * 0.25})`;
      ctx.lineWidth = 1 + r() * 2.5;
      ctx.beginPath();
      const yy = y0 + r() * 168;
      ctx.moveTo(0, yy);
      for (let x = 0; x <= 1024; x += 64) ctx.lineTo(x, yy + Math.sin(x / 120 + k) * 4 * r());
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(0, y0 + 168, 1024, 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1.5, 1.5);
  return t;
};

const face = () => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#151210";
  ctx.fillRect(0, 0, 512, 640);
  ctx.strokeStyle = G06.or;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 250, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = G06.or;
  ctx.font = "italic 400 120px 'Instrument Serif', serif";
  ctx.textAlign = "center";
  ctx.fillText("M", 256, 290);
  ctx.font = "800 46px Inter, sans-serif";
  ctx.fillStyle = "#F6EFE4";
  ctx.fillText("LE MBOA GRILL", 256, 430);
  ctx.font = "500 24px Inter, sans-serif";
  ctx.fillStyle = "rgba(246,239,228,0.6)";
  ctx.fillText("LIVRAISON · DOUALA", 256, 476);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

export const Sac3D: React.FC<{ pos: [number, number, number]; cible: [number, number, number]; rotation?: number }> = ({ pos, cible, rotation = 0 }) => {
  const { width, height } = useVideoConfig();
  const texBois = useMemo(() => bois(), []);
  const texFace = useMemo(() => face(), []);
  const geo = useMemo(() => new RoundedBoxGeometry(1.6, 2.0, 1.0, 6, 0.08), []);
  const matCote = useMemo(() => new THREE.MeshStandardMaterial({ color: "#151210", roughness: 0.7 }), []);
  const matFace = useMemo(() => new THREE.MeshStandardMaterial({ map: texFace, roughness: 0.6 }), [texFace]);
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 35, near: 0.1, far: 50 }} shadows>
      <color attach="background" args={[G06.fond]} />
      <Camera pos={pos} cible={cible} />
      <ambientLight intensity={0.08} />
      <spotLight position={[0.6, 6, 2.2]} angle={0.42} penumbra={0.65} intensity={70} distance={14} color="#ffcf8a" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-3, 2, -2]} intensity={3} distance={8} color={G06.or} />
      {/* table */}
      <mesh rotation={[-Math.PI / 2, 0, 0.2]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial map={texBois} roughness={0.55} />
      </mesh>
      <group rotation={[0, rotation, 0]} position={[0, 1.0, 0]}>
        <mesh geometry={geo} castShadow material={matCote} />
        {/* face avant imprimée */}
        <mesh position={[0, 0, 0.502]}>
          <planeGeometry args={[1.45, 1.82]} />
          <primitive object={matFace} attach="material" />
        </mesh>
        {/* poignée */}
        <mesh position={[0, 1.12, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.32, 0.045, 12, 40, Math.PI]} />
          <meshStandardMaterial color="#0d0b09" roughness={0.5} />
        </mesh>
        {/* liseré doré */}
        <mesh position={[0, -0.6, 0.505]}>
          <planeGeometry args={[1.45, 0.03]} />
          <meshBasicMaterial color={G06.or} toneMapped={false} />
        </mesh>
      </group>
    </ThreeCanvas>
  );
};
