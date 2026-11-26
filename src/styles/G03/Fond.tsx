import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { G03 } from "./theme";

/** Fond blanc cassé + halo flou gris-taupe qui respire. */
export const Fond: React.FC<{ x?: number; y?: number; force?: number }> = ({
  x = 540,
  y = 900,
  force = 1,
}) => {
  const f = useCurrentFrame();
  const r = 1 + Math.sin(f / 22) * 0.08;
  const dx = Math.sin(f / 47) * 60;
  const dy = Math.cos(f / 39) * 50;
  return (
    <AbsoluteFill style={{ background: G03.fond, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: x + dx - 520,
          top: y + dy - 520,
          width: 1040,
          height: 1040,
          borderRadius: "50%",
          background: G03.halo,
          filter: "blur(150px)",
          opacity: 0.85 * force,
          transform: `scale(${r})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x - dx * 1.4 - 100,
          top: y - dy - 640,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "#DDD8D0",
          filter: "blur(120px)",
          opacity: 0.6 * force,
          transform: `scale(${2 - r})`,
        }}
      />
      {/* grain léger */}
      <AbsoluteFill
        style={{
          opacity: 0.05,
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
    </AbsoluteFill>
  );
};
