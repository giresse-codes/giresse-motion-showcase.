import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { G04 } from "./theme";

/** Fond noir + halo violet-bleu très doux derrière le téléphone. */
export const FondG04: React.FC<{ y?: number; force?: number }> = ({ y = 1000, force = 1 }) => {
  const f = useCurrentFrame();
  const r = 1 + Math.sin(f / 26) * 0.06;
  return (
    <AbsoluteFill style={{ background: G04.fond, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 540 - 520,
          top: y - 620,
          width: 1040,
          height: 1240,
          borderRadius: "50%",
          background: `radial-gradient(ellipse at 50% 50%, ${G04.halo} 0%, rgba(60,70,220,0.12) 45%, rgba(0,0,0,0) 70%)`,
          filter: "blur(40px)",
          transform: `scale(${r})`,
          opacity: force,
        }}
      />
    </AbsoluteFill>
  );
};
