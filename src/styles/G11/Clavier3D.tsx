import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { G11 } from "./theme";

// Disposition AZERTY (clavier français)
const RANGEES = [
  "² & É \" ' ( - È _ Ç À ) =",
  "A Z E R T Y U I O P ^ $",
  "Q S D F G H J K L M Ù *",
  "W X C V B N , ; : !",
].map((r) => r.split(" "));

const PAS = 1.12;
const TOUCHE_ALLUMEE = { r: 2, c: 4 }; // « G »

const texture = (lettre: string) => {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "rgba(0,0,0,0)";
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "rgba(225,230,220,0.85)";
  ctx.font = "600 44px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(lettre, 22, 18);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Camera: React.FC<{ pos: THREE.Vector3; cible: THREE.Vector3 }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.copy(pos);
  camera.lookAt(cible);
  return null;
};

const Touches: React.FC<{ allume: number }> = ({ allume }) => {
  const geo = useMemo(() => new RoundedBoxGeometry(1, 0.55, 1, 4, 0.12), []);
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#16181B", roughness: 0.55, metalness: 0.15 }),
    [],
  );
  const textures = useMemo(() => RANGEES.map((r) => r.map((l) => texture(l))), []);
  const plan = useMemo(() => new THREE.PlaneGeometry(0.9, 0.9), []);
  const vert = new THREE.Color(G11.accent);
  return (
    <group>
      {RANGEES.map((rangee, r) =>
        rangee.map((l, c) => {
          const x = (c - 6) * PAS + r * 0.28;
          const z = (r - 1.5) * PAS;
          const on = r === TOUCHE_ALLUMEE.r && c === TOUCHE_ALLUMEE.c;
          const enfonce = on ? allume * 0.12 : 0;
          return (
            <group key={`${r}-${c}`} position={[x, -enfonce, z]}>
              {on ? (
                <mesh geometry={geo}>
                  <meshStandardMaterial
                    color={allume > 0 ? "#1b1f14" : "#16181B"}
                    emissive={vert}
                    emissiveIntensity={allume * 1.6}
                    roughness={0.5}
                    metalness={0.15}
                  />
                </mesh>
              ) : (
                <mesh geometry={geo} material={mat} />
              )}
              <mesh geometry={plan} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2777, 0]}>
                <meshBasicMaterial
                  map={textures[r][c]}
                  transparent
                  color={on && allume > 0.2 ? "#0b0f05" : "#ffffff"}
                />
              </mesh>
            </group>
          );
        }),
      )}
      {/* plaque */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[17, 0.2, 6]} />
        <meshStandardMaterial color="#0c0d0f" roughness={0.8} />
      </mesh>
    </group>
  );
};

const Particules: React.FC<{ f: number }> = ({ f }) => {
  const geo = useMemo(() => {
    const n = 260;
    const a = new Float32Array(n * 3);
    let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      a[i * 3] = (rnd() - 0.5) * 16;
      a[i * 3 + 1] = rnd() * 4;
      a[i * 3 + 2] = (rnd() - 0.5) * 8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    return g;
  }, []);
  return (
    <points geometry={geo} position={[Math.sin(f / 50) * 0.3, (f * 0.004) % 1, 0]}>
      <pointsMaterial color={G11.accent} size={0.035} transparent opacity={0.7} sizeAttenuation />
    </points>
  );
};

/**
 * Macro sur un clavier sombre (AZERTY), caméra qui glisse au ras des touches.
 * `plonge` 0..1 : la touche « G » s'allume et la caméra plonge vers elle.
 */
export const Clavier3D: React.FC<{ plonge?: number; allume?: number }> = ({ plonge = 0, allume = 0 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const glisse = f * 0.028;
  const cx = -5 + glisse;
  const toucheX = (TOUCHE_ALLUMEE.c - 6) * PAS + TOUCHE_ALLUMEE.r * 0.28;
  const toucheZ = (TOUCHE_ALLUMEE.r - 1.5) * PAS;
  const pos = new THREE.Vector3(
    interpolate(plonge, [0, 1], [cx, toucheX]),
    interpolate(plonge, [0, 1], [1.05, 0.9]),
    interpolate(plonge, [0, 1], [4.2, toucheZ + 0.35]),
  );
  const cible = new THREE.Vector3(
    interpolate(plonge, [0, 1], [cx + 2.2, toucheX]),
    interpolate(plonge, [0, 1], [0.1, 0.25]),
    interpolate(plonge, [0, 1], [0, toucheZ]),
  );
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 42, near: 0.05, far: 40 }} gl={{ antialias: true }}>
      <color attach="background" args={[G11.fond]} />
      <fog attach="fog" args={[G11.fond, 3, 11]} />
      <Camera pos={pos} cible={cible} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 6, 2]} intensity={0.85} color="#dfe3ea" />
      <pointLight position={[cx + 4, 0.9, -4]} intensity={11} distance={9} color={G11.accent} />
      <pointLight position={[cx - 2, 1.5, 3]} intensity={5} distance={8} color="#c9d4ff" />
      {allume > 0 && (
        <pointLight position={[toucheX, 0.8, toucheZ]} intensity={allume * 6} distance={3} color={G11.accent} />
      )}
      <Touches allume={allume} />
      <Particules f={f} />
    </ThreeCanvas>
  );
};
