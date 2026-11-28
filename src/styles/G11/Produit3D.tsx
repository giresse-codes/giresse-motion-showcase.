import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useVideoConfig } from "remotion";
import { G11 } from "./theme";

/* Profil de la bouteille (rayon, hauteur) — bouteille de jus fictive « Wouri Fresh » */
const PROFIL: [number, number][] = [
  [0.0, 0.0],
  [0.36, 0.0],
  [0.43, 0.04],
  [0.45, 0.12],
  [0.45, 1.42],
  [0.43, 1.56],
  [0.36, 1.72],
  [0.25, 1.86],
  [0.18, 1.96],
  [0.17, 2.16],
  [0.19, 2.18],
  [0.19, 2.22],
];
export const HAUTEUR_BOUTEILLE = 2.46;
const ROTATION_ETIQUETTE = -Math.PI / 2 - 0.12;

const points = (k = 1) => PROFIL.map(([r, y]) => new THREE.Vector2(r * k, y));

const etiquette = () => {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#0E120A");
  g.addColorStop(1, "#050604");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 2048, 512);
  for (const x0 of [0, 1024]) {
    ctx.fillStyle = G11.accent;
    ctx.fillRect(x0 + 120, 70, 784, 10);
    ctx.font = "700 150px Oswald, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#F2F4EE";
    ctx.fillText("WOURI", x0 + 512, 250);
    ctx.fillStyle = G11.accent;
    ctx.fillText("FRESH", x0 + 512, 395);
    ctx.font = "500 40px Inter, sans-serif";
    ctx.fillStyle = "rgba(242,244,238,0.7)";
    ctx.fillText("CITRON VERT · GINGEMBRE · 50 cl", x0 + 512, 465);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const Environnement: React.FC = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    gl.localClippingEnabled = true;
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    return () => pm.dispose();
  }, [gl, scene]);
  gl.localClippingEnabled = true;
  return null;
};

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

/** Fil de fer : méridiens + parallèles, en lignes. */
const FilDeFer: React.FC<{ plans: THREE.Plane[]; opacite: number }> = ({ plans, opacite }) => {
  const geo = useMemo(() => {
    const pts: number[] = [];
    const prof = points(1.012);
    const M = 28;
    for (let m = 0; m < M; m++) {
      const a = (m / M) * Math.PI * 2;
      for (let i = 0; i < prof.length - 1; i++) {
        const p = prof[i];
        const q = prof[i + 1];
        pts.push(Math.cos(a) * p.x, p.y, Math.sin(a) * p.x, Math.cos(a) * q.x, q.y, Math.sin(a) * q.x);
      }
    }
    const niveaux = [0.04, 0.12, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.42, 1.56, 1.72, 1.86, 1.96, 2.16, 2.22];
    const rayon = (y: number) => {
      for (let i = 0; i < PROFIL.length - 1; i++) {
        const [r0, y0] = PROFIL[i];
        const [r1, y1] = PROFIL[i + 1];
        if (y >= y0 && y <= y1) return (r0 + ((y - y0) / Math.max(1e-6, y1 - y0)) * (r1 - r0)) * 1.012;
      }
      return 0;
    };
    for (const y of niveaux) {
      const r = rayon(y);
      const S = 64;
      for (let s = 0; s < S; s++) {
        const a0 = (s / S) * Math.PI * 2;
        const a1 = ((s + 1) / S) * Math.PI * 2;
        pts.push(Math.cos(a0) * r, y, Math.sin(a0) * r, Math.cos(a1) * r, y, Math.sin(a1) * r);
      }
    }
    // bouchon
    for (const y of [2.22, 2.34, 2.46]) {
      const S = 48;
      for (let s = 0; s < S; s++) {
        const a0 = (s / S) * Math.PI * 2;
        const a1 = ((s + 1) / S) * Math.PI * 2;
        pts.push(Math.cos(a0) * 0.205, y, Math.sin(a0) * 0.205, Math.cos(a1) * 0.205, y, Math.sin(a1) * 0.205);
      }
    }
    for (let m = 0; m < 16; m++) {
      const a = (m / 16) * Math.PI * 2;
      pts.push(Math.cos(a) * 0.205, 2.22, Math.sin(a) * 0.205, Math.cos(a) * 0.205, 2.46, Math.sin(a) * 0.205);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={G11.accent} transparent opacity={opacite} clippingPlanes={plans} toneMapped={false} />
    </lineSegments>
  );
};

const Bouteille: React.FC<{ plan: THREE.Plane }> = ({ plan }) => {
  const tex = useMemo(() => etiquette(), []);
  const verre = useMemo(() => new THREE.LatheGeometry(points(1), 96), []);
  const jus = useMemo(
    () =>
      new THREE.LatheGeometry(
        PROFIL.filter(([, y]) => y <= 1.72).map(([r, y]) => new THREE.Vector2(Math.max(0, r * 0.94 - 0.005), Math.max(0.03, y))),
        96,
      ),
    [],
  );
  return (
    <group>
      <mesh geometry={jus}>
        <meshPhysicalMaterial
          color="#A6D82E"
          roughness={0.25}
          transmission={0}
          transparent
          opacity={0.92}
          emissive="#3a5410"
          emissiveIntensity={0.35}
          clippingPlanes={[plan]}
        />
      </mesh>
      <mesh geometry={verre}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.04}
          metalness={0}
          transparent
          opacity={0.16}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={0.9}
          side={THREE.DoubleSide}
          clippingPlanes={[plan]}
          depthWrite={false}
        />
      </mesh>
      {/* étiquette */}
      <mesh position={[0, 0.82, 0]} rotation={[0, ROTATION_ETIQUETTE, 0]}>
        <cylinderGeometry args={[0.458, 0.458, 0.72, 96, 1, true]} />
        <meshStandardMaterial map={tex} roughness={0.45} metalness={0.1} clippingPlanes={[plan]} />
      </mesh>
      {/* bouchon */}
      <mesh position={[0, 2.34, 0]}>
        <cylinderGeometry args={[0.205, 0.205, 0.24, 48]} />
        <meshStandardMaterial color="#0d0f0b" roughness={0.35} metalness={0.6} clippingPlanes={[plan]} />
      </mesh>
      <mesh position={[0, 2.465, 0]}>
        <cylinderGeometry args={[0.19, 0.205, 0.015, 48]} />
        <meshStandardMaterial color={G11.accent} roughness={0.4} emissive={G11.accent} emissiveIntensity={0.3} clippingPlanes={[plan]} />
      </mesh>
    </group>
  );
};

const Anneaux: React.FC<{ p: number; f: number }> = ({ p, f }) => (
  <group position={[0, 1.1, 0]}>
    {[0, 1, 2].map((i) => {
      const r = 1.05 + i * 0.3;
      const k = Math.min(1, Math.max(0, p * 3 - i));
      const a = f * 0.05 * (i % 2 ? -1 : 1) + i * 2;
      return (
        <group key={i} position={[0, (i - 1) * 0.55, 0]} rotation={[Math.PI / 2 - 0.22 + i * 0.1, 0, (i - 1) * 0.08]} scale={0.6 + 0.4 * k}>
          <mesh>
            <torusGeometry args={[r, 0.01, 12, 180]} />
            <meshBasicMaterial color={G11.accent} transparent opacity={k * 0.9} toneMapped={false} />
          </mesh>
          <mesh>
            <torusGeometry args={[r, 0.045, 12, 180]} />
            <meshBasicMaterial color={G11.accent} transparent opacity={k * 0.16} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh position={[Math.cos(a) * r, Math.sin(a) * r, 0]}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshBasicMaterial color="#F6FFE0" transparent opacity={k} toneMapped={false} />
          </mesh>
        </group>
      );
    })}
  </group>
);

const Grille: React.FC<{ opacite: number }> = ({ opacite }) => {
  const g = useMemo(() => {
    const h = new THREE.GridHelper(14, 56, G11.accent, G11.accent);
    (h.material as THREE.Material).transparent = true;
    return h;
  }, []);
  (g.material as THREE.LineBasicMaterial).opacity = opacite * 0.22;
  return <primitive object={g} />;
};

/**
 * Le produit : fil de fer (`fil`, construit de bas en haut), puis matière
 * réaliste (`matiere`, remplit de bas en haut), balayage de lumière, anneaux.
 */
export const Produit3D: React.FC<{
  f: number;
  fil: number;
  matiere: number;
  rotation: number;
  pos: [number, number, number];
  cible: [number, number, number];
  balayage?: number; // -1..2 : position de la lumière qui balaie
  anneaux?: number;
  grille?: number;
  sol?: boolean;
}> = ({ f, fil, matiere, rotation, pos, cible, balayage = -2, anneaux = 0, grille = 1, sol = true }) => {
  const { width, height } = useVideoConfig();
  const H = HAUTEUR_BOUTEILLE + 0.02;
  // plan « solide » : garde ce qui est SOUS la hauteur matiere*H
  const planSolide = new THREE.Plane(new THREE.Vector3(0, -1, 0), matiere * H);
  // plan « fil » : construit jusqu'à fil*H, et disparaît sous la matière
  const planFil = new THREE.Plane(new THREE.Vector3(0, -1, 0), fil * H);
  const planDessus = new THREE.Plane(new THREE.Vector3(0, 1, 0), -matiere * H + 0.01);
  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ fov: 32, near: 0.05, far: 60 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Environnement />
      <Camera pos={pos} cible={cible} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[-3, 4, 3]} intensity={1.2} />
      <pointLight position={[2.5, 2, -2]} intensity={14} distance={10} color={G11.accent} />
      <pointLight position={[-2.5, 1.5, -2]} intensity={6} distance={10} color="#dfe8ff" />
      {/* lumière qui balaie */}
      <pointLight position={[balayage * 3 - 1.5, 1.4, 1.6]} intensity={balayage > -1.5 ? 22 : 0} distance={5} color="#ffffff" />
      <group rotation={[0, rotation, 0]}>
        {matiere > 0 && <Bouteille plan={planSolide} />}
        {fil > 0 && matiere < 1 && (
          <group>
            <FilDeFer plans={[planFil, planDessus]} opacite={1} />
          </group>
        )}
      </group>
      {anneaux > 0 && <Anneaux p={anneaux} f={f} />}
      {grille > 0 && <Grille opacite={grille} />}
      {/* sol réfléchissant sombre */}
      {sol && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <circleGeometry args={[7, 64]} />
        <meshStandardMaterial color="#040504" roughness={0.75} metalness={0.15} transparent opacity={0.92} />
      </mesh>}
    </ThreeCanvas>
  );
};
