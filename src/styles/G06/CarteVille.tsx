import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useVideoConfig } from "remotion";
import { G06 } from "./theme";

/* Carte 3D sombre d'une ville (Douala stylisée) avec un itinéraire doré. */

const rnd = (() => {
  let s = 42;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
})();

// Itinéraire dans le plan (x, z) : du restaurant au client, rue par rue
export const ITINERAIRE: [number, number][] = [
  [-6, 6],
  [-6, 3],
  [-3, 3],
  [-3, -3],
  [3, -3],
  [3, -6],
  [6, -6],
];
const RUE = 1.5; // pas de la grille de rues

const Blocs: React.FC = () => {
  const blocs = useMemo(() => {
    const out: { x: number; z: number; w: number; d: number; h: number }[] = [];
    for (let gx = -8; gx <= 8; gx++) {
      for (let gz = -9; gz <= 8; gz++) {
        const cx = gx * RUE * 2 + RUE;
        const cz = gz * RUE * 2 + RUE;
        // quelques îlots découpés en 2 à 4 bâtiments
        const n = 1 + Math.floor(rnd() * 3);
        for (let k = 0; k < n; k++) {
          const w = 0.9 + rnd() * 1.1;
          const d = 0.9 + rnd() * 1.1;
          out.push({
            x: cx + (rnd() - 0.5) * (2.2 - w),
            z: cz + (rnd() - 0.5) * (2.2 - d),
            w,
            d,
            h: 0.25 + Math.pow(rnd(), 2.2) * 2.6,
          });
        }
      }
    }
    return out;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2b251e", roughness: 0.8, metalness: 0.15 }), []);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  return (
    <group>
      {blocs.map((b, i) => (
        <mesh key={i} geometry={geo} material={mat} position={[b.x / 1, b.h / 2, b.z / 1]} scale={[b.w * 0.5, b.h, b.d * 0.5]} />
      ))}
    </group>
  );
};

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

/** point sur l'itinéraire à la progression p (0..1) */
export const pointItineraire = (p: number): [number, number] => {
  const seg: number[] = [];
  let tot = 0;
  for (let i = 0; i < ITINERAIRE.length - 1; i++) {
    const [a, b] = [ITINERAIRE[i], ITINERAIRE[i + 1]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    seg.push(l);
    tot += l;
  }
  let d = Math.max(0, Math.min(1, p)) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const t = d / seg[i];
      const [a, b] = [ITINERAIRE[i], ITINERAIRE[i + 1]];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    d -= seg[i];
  }
  return ITINERAIRE[ITINERAIRE.length - 1];
};

const Route: React.FC<{ p: number }> = ({ p }) => {
  const pts: THREE.Vector3[] = [];
  const N = 120;
  for (let i = 0; i <= N; i++) {
    const q = (i / N) * p;
    const [x, z] = pointItineraire(q);
    pts.push(new THREE.Vector3(x, 0.06, z));
  }
  if (pts.length < 2 || p <= 0.001) return null;
  const courbe = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.0);
  return (
    <group>
      <mesh>
        <tubeGeometry args={[courbe, 200, 0.07, 8, false]} />
        <meshBasicMaterial color={G06.orClair} toneMapped={false} />
      </mesh>
      <mesh>
        <tubeGeometry args={[courbe, 200, 0.22, 8, false]} />
        <meshBasicMaterial color={G06.or} transparent opacity={0.28} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

const Marqueur: React.FC<{ x: number; z: number; couleur: string; taille?: number }> = ({ x, z, couleur, taille = 0.25 }) => (
  <group position={[x, 0.1, z]}>
    <mesh>
      <cylinderGeometry args={[taille, taille, 0.08, 32]} />
      <meshBasicMaterial color={couleur} toneMapped={false} />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[taille * 2.4, taille * 2.4, 0.02, 32]} />
      <meshBasicMaterial color={couleur} transparent opacity={0.22} toneMapped={false} />
    </mesh>
  </group>
);

export const CarteVille: React.FC<{
  p: number; // progression de l'itinéraire
  pos: [number, number, number];
  cible: [number, number, number];
}> = ({ p, pos, cible }) => {
  const { width, height } = useVideoConfig();
  const [lx, lz] = pointItineraire(p);
  const [ax, az] = ITINERAIRE[0];
  const [bx, bz] = ITINERAIRE[ITINERAIRE.length - 1];
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 40, near: 0.1, far: 120 }}>
      <color attach="background" args={[G06.fond]} />
      <fog attach="fog" args={[G06.fond, 18, 42]} />
      <Camera pos={pos} cible={cible} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[-6, 10, 4]} intensity={1.1} color="#ffe2b0" />
      <directionalLight position={[8, 6, -6]} intensity={0.5} color="#F5A524" />
      {/* sol */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#0b0a08" roughness={0.95} />
      </mesh>
      {/* le Wouri */}
      <mesh rotation={[-Math.PI / 2, 0, 0.5]} position={[-10, 0.01, -4]}>
        <planeGeometry args={[5, 60]} />
        <meshStandardMaterial color="#0a1018" roughness={0.3} metalness={0.4} />
      </mesh>
      <Blocs />
      <Route p={p} />
      {/* lueur dorée qui suit le livreur */}
      <pointLight position={[lx, 1.5, lz]} intensity={14} distance={8} color={G06.or} />
      <Marqueur x={ax} z={az} couleur={G06.or} />
      <Marqueur x={bx} z={bz} couleur="#ffffff" />
      <mesh position={[lx, 0.25, lz]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshBasicMaterial color="#fff6dc" toneMapped={false} />
      </mesh>
    </ThreeCanvas>
  );
};
