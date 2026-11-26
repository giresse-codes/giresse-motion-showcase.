import React from "react";
import { INTER } from "./polices";

/**
 * iPhone réaliste dessiné en code (cadre titane, Dynamic Island, barre d'état).
 * `largeur` = largeur totale de l'appareil. L'écran reçoit `children`.
 * (public/commun/iphone.png pourra remplacer ce cadre quand il sera fourni.)
 */
export const IPhone: React.FC<{
  largeur: number;
  couleur?: "noir" | "titane";
  ecranFond?: string;
  heure?: string;
  barreClaire?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  largeur,
  couleur = "noir",
  ecranFond = "#FFFFFF",
  heure = "9:41",
  barreClaire = false,
  children,
  style,
}) => {
  const h = largeur * 2.06;
  const bord = largeur * 0.045;
  const rayon = largeur * 0.17;
  const cadre =
    couleur === "noir"
      ? "linear-gradient(135deg,#4a4a4d 0%,#1b1b1d 18%,#0d0d0e 50%,#2a2a2c 82%,#58585b 100%)"
      : "linear-gradient(135deg,#d9d6d0 0%,#8f8b85 20%,#c9c5be 50%,#7d7973 80%,#e2dfda 100%)";
  const u = largeur / 400;
  const txt = barreClaire ? "#fff" : "#111";
  return (
    <div
      style={{
        width: largeur,
        height: h,
        borderRadius: rayon,
        background: cadre,
        padding: bord * 0.28,
        boxShadow: `0 ${40 * u}px ${90 * u}px rgba(0,0,0,0.28), 0 ${10 * u}px ${24 * u}px rgba(0,0,0,0.18)`,
        position: "relative",
        ...style,
      }}
    >
      {/* boutons latéraux */}
      {[0.2, 0.3, 0.4].map((y, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: -3 * u,
            top: h * y,
            width: 4 * u,
            height: i === 0 ? 30 * u : 52 * u,
            borderRadius: 2 * u,
            background: "#2a2a2c",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          right: -3 * u,
          top: h * 0.3,
          width: 4 * u,
          height: 80 * u,
          borderRadius: 2 * u,
          background: "#2a2a2c",
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: rayon - bord * 0.28,
          background: "#000",
          padding: bord * 0.72,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: rayon - bord,
            background: ecranFond,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {children}
          {/* barre d'état */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 54 * u,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${34 * u}px`,
              fontFamily: INTER,
              fontWeight: 600,
              fontSize: 17 * u,
              color: txt,
            }}
          >
            <span style={{ width: 70 * u, textAlign: "center" }}>{heure}</span>
            <span style={{ display: "flex", gap: 6 * u, alignItems: "center" }}>
              <svg width={18 * u} height={12 * u} viewBox="0 0 18 12">
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={i * 5} y={9 - i * 3} width="3.4" height={3 + i * 3} rx="1" fill={txt} />
                ))}
              </svg>
              <svg width={26 * u} height={12 * u} viewBox="0 0 26 12">
                <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke={txt} opacity="0.5" />
                <rect x="2" y="2" width="17" height="8" rx="2" fill={txt} />
                <rect x="23.5" y="4" width="2" height="4" rx="1" fill={txt} opacity="0.5" />
              </svg>
            </span>
          </div>
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 12 * u,
              left: "50%",
              transform: "translateX(-50%)",
              width: 118 * u,
              height: 34 * u,
              borderRadius: 20 * u,
              background: "#000",
            }}
          />
          {/* reflet */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 35%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
};
