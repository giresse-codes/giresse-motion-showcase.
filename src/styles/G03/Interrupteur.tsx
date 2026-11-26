import React from "react";
import { interpolate } from "remotion";

/** Interrupteur iOS. p = 0 (OFF) -> 1 (ON). */
export const Interrupteur: React.FC<{ p: number; taille?: number; couleurOn?: string }> = ({
  p,
  taille = 120,
  couleurOn = "#141414",
}) => {
  const w = taille * 1.7;
  const k = taille - 8;
  return (
    <div
      style={{
        width: w,
        height: taille,
        borderRadius: taille,
        background: interpolate(p, [0, 1], [0, 1]) > 0.5 ? couleurOn : "#D9D5CF",
        position: "relative",
        transition: "none",
        boxShadow: "inset 0 2px 6px rgba(0,0,0,0.12)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: taille,
          background: couleurOn,
          opacity: p,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 4,
          left: 4 + p * (w - k - 8),
          width: k,
          height: k,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
        }}
      />
    </div>
  );
};
