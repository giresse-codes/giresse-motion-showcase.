import React from "react";
import { interpolate } from "remotion";
import { MONTSERRAT } from "../../ui/polices";
import { C } from "./theme";

/* Maquettes d'appareils sobres (charbon, ombres douces) + mise en page de site qui se construit. */

export const Ombre = "0 30px 70px rgba(44,44,47,0.18), 0 8px 20px rgba(44,44,47,0.10)";

export const Telephone: React.FC<{ l: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ l, children, style }) => {
  const h = l * 2.05;
  return (
    <div style={{ width: l, height: h, borderRadius: l * 0.16, background: C.charbon, padding: l * 0.035, boxShadow: Ombre, position: "relative", ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: l * 0.13, background: "#FAF9F7", overflow: "hidden", position: "relative" }}>
        {children}
        <div style={{ position: "absolute", top: l * 0.03, left: "50%", transform: "translateX(-50%)", width: l * 0.3, height: l * 0.075, borderRadius: l, background: C.charbon }} />
      </div>
    </div>
  );
};

export const Tablette: React.FC<{ l: number; children?: React.ReactNode }> = ({ l, children }) => (
  <div style={{ width: l, height: l * 1.33, borderRadius: l * 0.06, background: C.charbon, padding: l * 0.035, boxShadow: Ombre }}>
    <div style={{ width: "100%", height: "100%", borderRadius: l * 0.03, background: "#FAF9F7", overflow: "hidden", position: "relative" }}>{children}</div>
  </div>
);

export const Portable: React.FC<{ l: number; children?: React.ReactNode }> = ({ l, children }) => (
  <div style={{ width: l, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: l * 0.84, height: l * 0.84 * 0.63, borderRadius: l * 0.02, background: C.charbon, padding: l * 0.014, boxShadow: Ombre }}>
      <div style={{ width: "100%", height: "100%", borderRadius: l * 0.006, background: "#FAF9F7", overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
    <div style={{ width: l, height: l * 0.03, borderRadius: `0 0 ${l * 0.02}px ${l * 0.02}px`, background: "linear-gradient(180deg,#5a5754,#3a3836)", boxShadow: Ombre }} />
  </div>
);

/**
 * Mise en page d'un site fictif qui se construit bloc par bloc.
 * f : image courante ; d : image de départ ; k : échelle ; compact : colonne unique (téléphone)
 */
export const SiteQuiSeConstruit: React.FC<{ f: number; d: number; k: number; compact?: boolean; colonnes?: number }> = ({ f, d, k, compact, colonnes = 3 }) => {
  const bloc = (i: number): React.CSSProperties => {
    const p = interpolate(f, [d + i * 4, d + i * 4 + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const e = 1 - Math.pow(1 - p, 3);
    return { opacity: e, transform: `translateY(${(1 - e) * 14 * k}px)` };
  };
  const pad = 14 * k;
  return (
    <div style={{ position: "absolute", inset: 0, padding: pad, display: "flex", flexDirection: "column", gap: 10 * k, fontFamily: MONTSERRAT }}>
      <div style={{ ...bloc(0), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ width: 44 * k, height: 10 * k, borderRadius: 3 * k, background: C.charbon }} />
        {!compact && (
          <div style={{ display: "flex", gap: 8 * k }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 22 * k, height: 6 * k, borderRadius: 3 * k, background: "#C9C4BC" }} />
            ))}
          </div>
        )}
        {compact && <div style={{ width: 16 * k, height: 10 * k, borderRadius: 2 * k, borderTop: `${2 * k}px solid ${C.charbon}`, borderBottom: `${2 * k}px solid ${C.charbon}` }} />}
      </div>
      <div style={{ ...bloc(1), display: "flex", gap: 10 * k, flexDirection: compact ? "column" : "row" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 * k, paddingTop: 6 * k }}>
          <div style={{ width: "90%", height: 12 * k, borderRadius: 3 * k, background: C.charbon }} />
          <div style={{ width: "70%", height: 12 * k, borderRadius: 3 * k, background: C.charbon }} />
          <div style={{ width: "80%", height: 5 * k, borderRadius: 3 * k, background: "#C9C4BC", marginTop: 4 * k }} />
          <div style={{ width: "60%", height: 5 * k, borderRadius: 3 * k, background: "#C9C4BC" }} />
          <div style={{ width: 52 * k, height: 14 * k, borderRadius: 7 * k, background: C.taupe, marginTop: 6 * k }} />
        </div>
        <div style={{ ...bloc(2), flex: 1, minHeight: 70 * k, borderRadius: 6 * k, background: `linear-gradient(140deg, ${C.taupe} 0%, #C9C2B6 100%)` }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${compact ? 1 : colonnes}, 1fr)`, gap: 8 * k }}>
        {Array.from({ length: compact ? 2 : colonnes }).map((_, i) => (
          <div key={i} style={{ ...bloc(3 + i), height: 46 * k, borderRadius: 6 * k, background: "#EFEDE9", border: `1px solid #E2DED7`, padding: 6 * k, display: "flex", flexDirection: "column", gap: 4 * k }}>
            <div style={{ width: 14 * k, height: 14 * k, borderRadius: "50%", background: C.taupe }} />
            <div style={{ width: "70%", height: 5 * k, borderRadius: 3 * k, background: "#C9C4BC" }} />
          </div>
        ))}
      </div>
    </div>
  );
};
