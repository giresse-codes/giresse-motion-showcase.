import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useVideoConfig } from "remotion";

/* G09 — maquette 3D claire de Douala : immeubles blancs, arbres verts, routes grises, le Wouri bleu. */
export const G09 = {
  ciel: "#EAF1F8",
  sol: "#E4E7EA",
  route: "#C9CED4",
  immeuble: "#FFFFFF",
  arbre: "#5BBF6A",
  eau: "#5AA9E6",
  bleu: "#2F7BFF",
  vert: "#22C55E",
  rouge: "#EF4444",
  nuit: "#0A1430",
};

const FLEUVE: [number, number] = [-0.6, 4.6]; // x du Wouri
export const ITI: [number, number][] = [
  [-9, 6],
  [-9, 3],
  [-3, 3],
  [-3, 0],
  [6, 0],
  [6, -3],
  [9, -3],
  [9, -6],
];

const hauteurPont = (x: number) => {
  // rampe d'accès + tablier au-dessus du fleuve
  if (x < -2.2 || x > 6.2) return 0;
  if (x < -0.6) return ((x + 2.2) / 1.6) * 0.45;
  if (x > 4.6) return ((6.2 - x) / 1.6) * 0.45;
  return 0.45;
};

export const pointIti = (p: number): [number, number, number] => {
  const seg: number[] = [];
  let tot = 0;
  for (let i = 0; i < ITI.length - 1; i++) {
    const l = Math.hypot(ITI[i + 1][0] - ITI[i][0], ITI[i + 1][1] - ITI[i][1]);
    seg.push(l);
    tot += l;
  }
  let d = Math.max(0, Math.min(1, p)) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const t = d / seg[i];
      const x = ITI[i][0] + (ITI[i + 1][0] - ITI[i][0]) * t;
      const z = ITI[i][1] + (ITI[i + 1][1] - ITI[i][1]) * t;
      return [x, z === 0 ? hauteurPont(x) : 0, z];
    }
    d -= seg[i];
  }
  const [x, z] = ITI[ITI.length - 1];
  return [x, 0, z];
};

const alea = (graine: number) => {
  let s = graine;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};

const Quartiers: React.FC = () => {
  const { blocs, arbres } = useMemo(() => {
    const r = alea(11);
    const blocs: { x: number; z: number; w: number; d: number; h: number }[] = [];
    const arbres: [number, number, number][] = [];
    for (let gx = -6; gx <= 5; gx++) {
      for (let gz = -5; gz <= 5; gz++) {
        const cx = gx * 3 + 1.5;
        const cz = gz * 3 + 1.5;
        if (cx > FLEUVE[0] - 1.6 && cx < FLEUVE[1] + 1.6) continue;
        const n = 1 + Math.floor(r() * 3);
        for (let k = 0; k < n; k++) {
          const w = 0.7 + r() * 0.9;
          const d = 0.7 + r() * 0.9;
          blocs.push({ x: cx + (r() - 0.5) * (2.2 - w), z: cz + (r() - 0.5) * (2.2 - d), w, d, h: 0.3 + Math.pow(r(), 2) * 2.2 });
        }
        if (r() > 0.35) arbres.push([cx + (r() - 0.5) * 2.2, 0, cz + (r() > 0.5 ? 1.15 : -1.15)]);
        if (r() > 0.6) arbres.push([cx + (r() > 0.5 ? 1.15 : -1.15), 0, cz + (r() - 0.5) * 2.2]);
      }
    }
    // berges plantées
    for (let z = -16; z <= 16; z += 1.4) {
      arbres.push([FLEUVE[0] - 0.35, 0, z + r() * 0.5]);
      arbres.push([FLEUVE[1] + 0.35, 0, z + r() * 0.5]);
    }
    return { blocs, arbres: arbres.filter(([x, , z]) => Math.abs(z) > 0.6 || x < -2.4 || x > 6.4) };
  }, []);
  const geoB = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const matB = useMemo(() => new THREE.MeshStandardMaterial({ color: G09.immeuble, roughness: 0.9 }), []);
  const geoT = useMemo(() => new THREE.SphereGeometry(0.28, 16, 12), []);
  const matT = useMemo(() => new THREE.MeshStandardMaterial({ color: G09.arbre, roughness: 0.8 }), []);
  return (
    <group>
      {blocs.map((b, i) => (
        <mesh key={i} geometry={geoB} material={matB} position={[b.x, b.h / 2, b.z]} scale={[b.w, b.h, b.d]} castShadow receiveShadow />
      ))}
      {arbres.map(([x, , z], i) => (
        <mesh key={`a${i}`} geometry={geoT} material={matT} position={[x, 0.3, z]} castShadow />
      ))}
    </group>
  );
};

const Routes: React.FC = () => (
  <group>
    {Array.from({ length: 13 }).map((_, i) => {
      const v = (i - 6) * 3;
      return (
        <React.Fragment key={i}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[v, 0.005, 0]}>
            <planeGeometry args={[0.7, 40]} />
            <meshStandardMaterial color={G09.route} roughness={1} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, v]}>
            <planeGeometry args={[40, 0.7]} />
            <meshStandardMaterial color={G09.route} roughness={1} />
          </mesh>
        </React.Fragment>
      );
    })}
  </group>
);

const Pont: React.FC<{ f: number }> = ({ f }) => {
  const pts = [];
  for (let x = -2.2; x <= 6.2; x += 0.1) pts.push(new THREE.Vector3(x, hauteurPont(x), 0));
  const forme = new THREE.CatmullRomCurve3(pts);
  return (
    <group>
      <mesh>
        <tubeGeometry args={[forme, 80, 0.42, 4, false]} />
        <meshStandardMaterial color="#d7dbe0" roughness={0.9} flatShading />
      </mesh>
      {/* piliers */}
      {[0.4, 2.0, 3.6].map((x, i) => (
        <mesh key={i} position={[x, 0.2, 0]} castShadow>
          <boxGeometry args={[0.18, 0.4, 0.7]} />
          <meshStandardMaterial color="#cfd4da" />
        </mesh>
      ))}
      {/* voitures stylisées */}
      {[0, 1, 2, 3].map((i) => {
        const x = -2 + (((f * 0.05 + i * 2.1) % 8.2) + 8.2) % 8.2;
        const sens = i % 2 ? 1 : -1;
        const xx = sens > 0 ? x : 4.2 - x;
        return (
          <mesh key={i} position={[xx, hauteurPont(xx) + 0.12, sens * 0.18]} castShadow>
            <boxGeometry args={[0.36, 0.14, 0.18]} />
            <meshStandardMaterial color={["#F2C94C", "#ffffff", "#9CA3AF", "#60A5FA"][i]} />
          </mesh>
        );
      })}
    </group>
  );
};

const Itineraire: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0.002) return null;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const [x, y, z] = pointIti((i / 160) * p);
    pts.push(new THREE.Vector3(x, y + 0.04, z));
  }
  const c = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0);
  return (
    <mesh>
      <tubeGeometry args={[c, 260, 0.11, 8, false]} />
      <meshBasicMaterial color={G09.bleu} toneMapped={false} />
    </mesh>
  );
};

const Pin: React.FC<{ x: number; z: number; couleur: string; chute?: number }> = ({ x, z, couleur, chute = 1 }) => {
  const y = (1 - chute) * 3;
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color={couleur} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.24, 0.6, 24]} />
        <meshStandardMaterial color={couleur} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.75, 0.3]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

export const Ville3D: React.FC<{
  f: number;
  p: number; // progression du point bleu
  pos: [number, number, number];
  cible: [number, number, number];
  pinDepart?: number;
  pinArrivee?: number;
}> = ({ f, p, pos, cible, pinDepart = 1, pinArrivee = 0 }) => {
  const { width, height } = useVideoConfig();
  const [px, py, pz] = pointIti(p);
  const [ax, az] = ITI[0];
  const [bx, bz] = ITI[ITI.length - 1];
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 38, near: 0.1, far: 120 }} shadows>
      <color attach="background" args={[G09.ciel]} />
      <fog attach="fog" args={[G09.ciel, 22, 48]} />
      <Camera pos={pos} cible={cible} />
      <hemisphereLight args={["#ffffff", "#dfe6ee", 1.35]} />
      <directionalLight position={[-8, 14, 6]} intensity={1.9} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color={G09.sol} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(FLEUVE[0] + FLEUVE[1]) / 2, 0.01, 0]}>
        <planeGeometry args={[FLEUVE[1] - FLEUVE[0], 90]} />
        <meshStandardMaterial color={G09.eau} roughness={0.25} metalness={0.1} />
      </mesh>
      <Routes />
      <Quartiers />
      <Pont f={f} />
      <Itineraire p={p} />
      <Pin x={ax} z={az} couleur={G09.vert} chute={pinDepart} />
      {pinArrivee > 0 && <Pin x={bx} z={bz} couleur={G09.rouge} chute={pinArrivee} />}
      {/* point bleu (livreur) */}
      <group position={[px, py + 0.2, pz]}>
        <mesh>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial color={G09.bleu} emissive={G09.bleu} emissiveIntensity={0.4} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]} scale={1 + (f % 30) / 15}>
          <ringGeometry args={[0.3, 0.42, 32]} />
          <meshBasicMaterial color={G09.bleu} transparent opacity={1 - (f % 30) / 30} />
        </mesh>
      </group>
    </ThreeCanvas>
  );
};
