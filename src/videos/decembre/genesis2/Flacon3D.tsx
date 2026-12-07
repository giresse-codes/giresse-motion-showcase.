import React, { useEffect, useMemo, useState } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { continueRender, delayRender, random } from "remotion";

/*
 * Flacon de parfum fictif « OBSIDIAN No 9 », entièrement en code :
 * verre noir facetté, bouchon octogonal or, ruban d'or liquide en spirale,
 * poussière d'or, goutte qui glisse, et passage en fil de fer (« is code »).
 */
export const OR = "#C8A15A";
export const IVOIRE = "#F2ECE0";
export const VELOURS = "#0E0B0A";

const L = 1.1; // largeur du flacon
const H = 1.4; // hauteur du corps
const P = 0.55; // profondeur

const Environnement: React.FC = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
    return () => pm.dispose();
  }, [gl, scene]);
  return null;
};

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

/** Étiquette gravée (texture canvas, fond transparent), dessinée une fois les polices prêtes. */
const useEtiquette = () => {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  const [h] = useState(() => delayRender("étiquette OBSIDIAN"));
  useEffect(() => {
    document.fonts.ready.then(() => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 1024;
      const x = c.getContext("2d")!;
      x.textAlign = "center";
      x.fillStyle = OR;
      x.font = "600 150px 'Cormorant Garamond', serif";
      x.fillText("OBSIDIAN", 512, 470);
      x.fillRect(332, 520, 360, 5);
      x.font = "italic 400 120px 'Cormorant Garamond', serif";
      x.fillText("No 9", 512, 680);
      x.font = "500 38px Inter, sans-serif";
      x.fillStyle = "rgba(242,236,224,0.75)";
      x.fillText("EAU DE PARFUM · 50 ML", 512, 790);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      setTex(t);
      continueRender(h);
    });
  }, [h]);
  return tex;
};

/** Ruban d'or liquide en spirale autour du flacon. */
const Spirale: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const a = u * Math.PI * 2 * 2.3;
      const r = 0.95 + 0.12 * Math.sin(u * 9);
      pts.push(new THREE.Vector3(Math.cos(a) * r, -0.95 + u * 2.25, Math.sin(a) * r * 0.8));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.03, 12, false);
  }, []);
  const total = geo.index ? geo.index.count : 0;
  const n = Math.floor((total / 6) * Math.max(0, Math.min(1, p))) * 6;
  geo.setDrawRange(0, n);
  return (
    <mesh geometry={geo} rotation={[0, t * 0.55, 0]}>
      <meshPhysicalMaterial color={OR} metalness={1} roughness={0.12} clearcoat={1} emissive={OR} emissiveIntensity={0.08} />
    </mesh>
  );
};

/** Poussière d'or qui monte lentement. */
const Poussiere: React.FC<{ t: number; opacite: number }> = ({ t, opacite }) => {
  const grains = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        x: (random(`px${i}`) - 0.5) * 3.2,
        z: (random(`pz${i}`) - 0.5) * 2.4,
        y0: random(`py${i}`) * 3,
        v: 0.08 + random(`pv${i}`) * 0.12,
        r: 0.006 + random(`pr${i}`) * 0.012,
      })),
    [],
  );
  return (
    <group>
      {grains.map((g, i) => (
        <mesh key={i} position={[g.x + Math.sin(t * 0.7 + i) * 0.05, ((g.y0 + t * g.v) % 3) - 1.3, g.z]}>
          <sphereGeometry args={[g.r, 8, 8]} />
          <meshBasicMaterial color="#F3D58F" transparent opacity={opacite * (0.5 + 0.5 * Math.sin(t * 3 + i))} />
        </mesh>
      ))}
    </group>
  );
};

export type Vue = {
  t: number; // secondes (pour les mouvements continus)
  pos: [number, number, number];
  cible: [number, number, number];
  rotation: number; // rotation du flacon (rad)
  spirale: number; // 0..1 ruban d'or tracé
  fil: number; // 0 = verre, 1 = fil de fer
  balayage: number; // position de la lumière qui balaie (-1.5 → 1.5), hors champ sinon
  goutte: number; // 0..1 glissement de la goutte, <0 = invisible
  poussiere: number;
};

export const Flacon3D: React.FC<{ vue: Vue; largeur: number; hauteur: number }> = ({ vue, largeur, hauteur }) => {
  const corps = useMemo(() => new RoundedBoxGeometry(L, H, P, 6, 0.09), []);
  const etiquette = useEtiquette();
  const v = 1 - vue.fil;
  const gy = 0.45 - vue.goutte * 0.95;
  return (
    <ThreeCanvas width={largeur} height={hauteur} camera={{ fov: 30, near: 0.05, far: 60 }} gl={{ antialias: true }}>
      <color attach="background" args={[VELOURS]} />
      <Environnement />
      <Camera pos={vue.pos} cible={vue.cible} />
      <ambientLight intensity={0.1} />
      <directionalLight position={[-3, 4, 3]} intensity={0.9} color="#fff4e0" />
      <pointLight position={[2.4, 1.8, -1.5]} intensity={16} distance={9} color={OR} />
      <pointLight position={[-2.2, 0.4, 1.8]} intensity={5} distance={8} color="#ffe9c4" />
      {/* lumière dorée qui balaie le flacon de haut en bas */}
      <pointLight position={[0.3, vue.balayage, 1.3]} intensity={Math.abs(vue.balayage) < 2 ? 26 : 0} distance={3.2} color="#ffd98a" />
      <group rotation={[0, vue.rotation, 0]}>
        {/* corps en verre noir */}
        <mesh geometry={corps}>
          <meshPhysicalMaterial
            color="#0b0806"
            envMapIntensity={0.35}
            metalness={0.2}
            roughness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.02}
            reflectivity={1}
            transparent
            opacity={v}
            depthWrite={v > 0.5}
          />
        </mesh>
        {/* fil de fer du corps */}
        {vue.fil > 0 && (
          <mesh geometry={corps} scale={1.004}>
            <meshBasicMaterial color={OR} wireframe transparent opacity={vue.fil} />
          </mesh>
        )}
        {/* étiquette gravée */}
        {etiquette && (
          <mesh position={[0, -0.05, P / 2 + 0.002]}>
            <planeGeometry args={[0.86, 0.86]} />
            <meshStandardMaterial map={etiquette} transparent metalness={0.6} roughness={0.3} opacity={0.35 + 0.65 * v} />
          </mesh>
        )}
        {/* col */}
        <mesh position={[0, H / 2 + 0.06, 0]}>
          <cylinderGeometry args={[0.13, 0.15, 0.14, 24]} />
          <meshStandardMaterial color={OR} metalness={1} roughness={0.2} wireframe={vue.fil > 0.5} />
        </mesh>
        {/* bouchon octogonal facetté */}
        <mesh position={[0, H / 2 + 0.38, 0]} rotation={[0, Math.PI / 8, 0]}>
          <cylinderGeometry args={[0.3, 0.36, 0.52, 8, 1]} />
          <meshPhysicalMaterial color={OR} metalness={1} roughness={0.14} clearcoat={0.6} flatShading wireframe={vue.fil > 0.5} />
        </mesh>
        <mesh position={[0, H / 2 + 0.65, 0]} rotation={[0, Math.PI / 8, 0]}>
          <cylinderGeometry args={[0.2, 0.3, 0.06, 8, 1]} />
          <meshPhysicalMaterial color={OR} metalness={1} roughness={0.14} flatShading wireframe={vue.fil > 0.5} />
        </mesh>
        {/* goutte d'or qui glisse sur le verre */}
        {vue.goutte >= 0 && (
          <mesh position={[0.32, gy, P / 2 + 0.03]} scale={[1, 1.35, 0.6]}>
            <sphereGeometry args={[0.035, 24, 24]} />
            <meshPhysicalMaterial color={OR} metalness={1} roughness={0.08} clearcoat={1} />
          </mesh>
        )}
      </group>
      {vue.spirale > 0 && <Spirale t={vue.t} p={vue.spirale} />}
      {vue.poussiere > 0 && <Poussiere t={vue.t} opacite={vue.poussiere} />}
      {/* socle sombre */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -H / 2 - 0.001, 0]}>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#0a0706" roughness={0.9} metalness={0} envMapIntensity={0.15} />
      </mesh>
    </ThreeCanvas>
  );
};
