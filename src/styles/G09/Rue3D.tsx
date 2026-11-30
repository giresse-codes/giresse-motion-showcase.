import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useVideoConfig } from "remotion";
import { G09 } from "./Ville3D";

/* Plongée au niveau de la rue : façade d'immeuble stylisée, porte, pin rouge qui se plante. */

const Camera: React.FC<{ pos: [number, number, number]; cible: [number, number, number] }> = ({ pos, cible }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  camera.lookAt(...cible);
  return null;
};

const Fenetre: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <group position={[x, y, 0.01]}>
    <mesh position={[0, 0, -0.06]}>
      <boxGeometry args={[0.9, 1.2, 0.12]} />
      <meshStandardMaterial color="#9fb9d6" roughness={0.15} metalness={0.3} />
    </mesh>
    <mesh position={[0, -0.66, 0.06]} castShadow>
      <boxGeometry args={[1.1, 0.08, 0.2]} />
      <meshStandardMaterial color="#f3f4f6" />
    </mesh>
  </group>
);

export const Rue3D: React.FC<{ pos: [number, number, number]; cible: [number, number, number]; pin: number }> = ({ pos, cible, pin }) => {
  const { width, height } = useVideoConfig();
  const yPin = (1 - pin) * 5;
  const rebond = pin >= 1 ? 0 : 0;
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 42, near: 0.1, far: 80 }} shadows>
      <color attach="background" args={[G09.ciel]} />
      <Camera pos={pos} cible={cible} />
      <hemisphereLight args={["#ffffff", "#d5dde6", 0.95]} />
      <directionalLight position={[-6, 10, 8]} intensity={1.5} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      {/* trottoir et route */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} receiveShadow>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial color={G09.route} roughness={1} />
      </mesh>
      <mesh position={[0, 0.06, 1.2]} receiveShadow>
        <boxGeometry args={[40, 0.12, 2.4]} />
        <meshStandardMaterial color="#e5e7eb" roughness={1} />
      </mesh>
      {/* façade */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 3, -0.5]} castShadow receiveShadow>
          <boxGeometry args={[7, 6, 1]} />
          <meshStandardMaterial color={G09.immeuble} roughness={0.9} />
        </mesh>
        {[-2.2, 0, 2.2].map((x) => (
          <Fenetre key={`h${x}`} x={x} y={4.4} />
        ))}
        {[-2.2, 2.2].map((x) => (
          <Fenetre key={`b${x}`} x={x} y={2.2} />
        ))}
        {/* porte */}
        <mesh position={[0, 1.15, 0.02]}>
          <boxGeometry args={[1.2, 2.1, 0.08]} />
          <meshStandardMaterial color="#6b7280" roughness={0.6} />
        </mesh>
        <mesh position={[0.4, 1.1, 0.08]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#f3f4f6" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 2.35, 0.25]} castShadow>
          <boxGeometry args={[1.8, 0.1, 0.6]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>
        {/* numéro */}
        <mesh position={[0.95, 2.0, 0.03]}>
          <boxGeometry args={[0.32, 0.22, 0.02]} />
          <meshStandardMaterial color={G09.bleu} />
        </mesh>
      </group>
      {/* immeubles voisins */}
      <mesh position={[-6.6, 2.2, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 4.4, 1]} />
        <meshStandardMaterial color="#f4f5f7" roughness={0.9} />
      </mesh>
      <mesh position={[6.4, 3.6, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[5.2, 7.2, 1]} />
        <meshStandardMaterial color="#f7f8fa" roughness={0.9} />
      </mesh>
      {/* arbres */}
      {[-3.8, 3.8].map((x, i) => (
        <group key={i} position={[x, 0, 1.6]}>
          <mesh position={[0, 0.7, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 1.4, 10]} />
            <meshStandardMaterial color="#8b6b4a" />
          </mesh>
          <mesh position={[0, 1.75, 0]} castShadow>
            <sphereGeometry args={[0.75, 20, 16]} />
            <meshStandardMaterial color={G09.arbre} roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* pin rouge qui se plante devant la porte */}
      <group position={[0, 0.12 + yPin + rebond, 1.3]}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <sphereGeometry args={[0.4, 28, 28]} />
          <meshStandardMaterial color={G09.rouge} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.48, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.3, 0.75, 28]} />
          <meshStandardMaterial color={G09.rouge} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.95, 0.37]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      </group>
      {/* colis devant la porte */}
      <mesh position={[0.9, 0.36, 0.9]} rotation={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.55, 0.42, 0.45]} />
        <meshStandardMaterial color="#C89B6D" roughness={0.9} />
      </mesh>
    </ThreeCanvas>
  );
};
