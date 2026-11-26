import React from "react";
import { INTER } from "./polices";

/** Notification iOS générique (icône d'appli neutre, jamais de vraie marque). */
export const NotificationIOS: React.FC<{
  appli: string;
  titre: string;
  texte: string;
  quand?: string;
  icone?: React.ReactNode;
  largeur?: number;
  style?: React.CSSProperties;
}> = ({ appli, titre, texte, quand = "maintenant", icone, largeur = 900, style }) => {
  const u = largeur / 900;
  return (
    <div
      style={{
        width: largeur,
        display: "flex",
        gap: 26 * u,
        padding: 28 * u,
        borderRadius: 44 * u,
        background: "rgba(245,245,247,0.82)",
        backdropFilter: "blur(30px)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
        fontFamily: INTER,
        color: "#111",
        ...style,
      }}
    >
      <div
        style={{
          width: 84 * u,
          height: 84 * u,
          borderRadius: 20 * u,
          background: "linear-gradient(160deg,#3a3a3c,#111)",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icone}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 * u, color: "#666" }}>
          <span style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{appli}</span>
          <span>{quand}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 34 * u, marginTop: 6 * u }}>{titre}</div>
        <div style={{ fontSize: 31 * u, marginTop: 4 * u, color: "#333" }}>{texte}</div>
      </div>
    </div>
  );
};
