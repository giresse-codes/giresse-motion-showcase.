import React from "react";
import { INTER } from "./polices";

export const Pastille: React.FC<{
  children: React.ReactNode;
  fond?: string;
  couleur?: string;
  taille?: number;
  icone?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, fond = "#141414", couleur = "#fff", taille = 36, icone, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: taille * 0.45,
      padding: `${taille * 0.42}px ${taille * 0.8}px`,
      borderRadius: 999,
      background: fond,
      color: couleur,
      fontFamily: INTER,
      fontWeight: 600,
      fontSize: taille,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {icone}
    {children}
  </div>
);
