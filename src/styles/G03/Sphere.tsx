import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { INTER } from "../../ui/polices";
import { G03 } from "./theme";

const Globe: React.FC<{ f: number }> = ({ f }) => {
  const points = useMemo(() => {
    const n = 900;
    const arr = new Float32Array(n * 3);
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = g * i;
      arr[i * 3] = Math.cos(th) * r * 1.012;
      arr[i * 3 + 1] = y * 1.012;
      arr[i * 3 + 2] = Math.sin(th) * r * 1.012;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);
  return (
    <group rotation={[0.35, f * 0.018, 0.1]}>
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <meshPhysicalMaterial
          color="#C9C4BD"
          roughness={0.38}
          metalness={0.25}
          clearcoat={0.6}
          clearcoatRoughness={0.35}
          sheen={0.5}
          sheenColor={new THREE.Color("#ffffff")}
        />
      </mesh>
      <points geometry={points}>
        <pointsMaterial color="#6E665C" size={0.018} sizeAttenuation transparent opacity={0.75} />
      </points>
      {[0.0, 0.5, -0.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[Math.sqrt(1 - y * y) * 1.004, 0.0025, 8, 160]} />
          <meshBasicMaterial color="#8C8377" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Sphère grise satinée qui tourne, avec étiquettes en orbite.
 * `taille` = côté du canvas (px). Positionnée par le parent.
 */
export const SphereOrbite: React.FC<{
  taille: number;
  etiquettes: string[];
  apparition?: number; // 0..1
}> = ({ taille, etiquettes, apparition = 1 }) => {
  const f = useCurrentFrame();
  const R = taille * 0.56;
  const tilt = 0.28;
  const lab = etiquettes.map((t, i) => {
    const th = (i / etiquettes.length) * Math.PI * 2 + f * 0.035;
    const z = Math.sin(th);
    return {
      t,
      x: Math.cos(th) * R,
      y: z * R * tilt - Math.cos(th) * 30,
      z,
      i,
    };
  });
  const etiquette = (l: (typeof lab)[number]) => (
    <div
      key={l.i}
      style={{
        position: "absolute",
        left: taille / 2 + l.x,
        top: taille / 2 + l.y,
        transform: `translate(-50%,-50%) scale(${(0.78 + 0.22 * (l.z + 1) / 2) * apparition})`,
        opacity: (0.55 + 0.45 * (l.z + 1) / 2) * apparition,
        filter: l.z < 0 ? `blur(${-l.z * 2}px)` : undefined,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "16px 28px",
        borderRadius: 999,
        background: l.i % 2 === 0 ? G03.encre : "#fff",
        color: l.i % 2 === 0 ? "#fff" : G03.encre,
        fontFamily: INTER,
        fontWeight: 700,
        fontSize: 40,
        whiteSpace: "nowrap",
        boxShadow: "0 18px 40px rgba(40,34,26,0.18)",
      }}
    >
      <span style={{ width: 14, height: 14, borderRadius: "50%", background: G03.taupe }} />
      {l.t}
    </div>
  );
  return (
    <div style={{ position: "relative", width: taille, height: taille }}>
      {lab.filter((l) => l.z < 0).map(etiquette)}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${0.6 + 0.4 * apparition})`,
          opacity: apparition,
        }}
      >
        <ThreeCanvas
          width={taille}
          height={taille}
          camera={{ position: [0, 0, 3.1], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[-3, 4, 5]} intensity={2.2} />
          <directionalLight position={[4, -2, -3]} intensity={0.6} color="#E8E2D8" />
          <pointLight position={[2, 2, 3]} intensity={6} distance={10} />
          <Globe f={f} />
        </ThreeCanvas>
      </div>
      {lab.filter((l) => l.z >= 0).map(etiquette)}
    </div>
  );
};
