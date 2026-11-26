import React from "react";
import { getStaticFiles, Img, staticFile } from "remotion";
import { INTER, SERIF } from "./polices";

const FICHIER = "commun/logo-genesis.png";
export const logoDisponible = () =>
  getStaticFiles().some((f) => f.name === FICHIER);

/**
 * Logo Genesis Studio. Utilise public/commun/logo-genesis.png (jamais recoloré
 * ni déformé). Tant que le fichier n'est pas fourni, affiche un remplaçant
 * propre en code (monogramme GS, GENESIS, STUDIO, losange) dans les mêmes tons.
 */
export const Logo: React.FC<{ largeur: number; style?: React.CSSProperties }> = ({
  largeur,
  style,
}) => {
  if (logoDisponible()) {
    return (
      <Img
        src={staticFile(FICHIER)}
        style={{ width: largeur, height: "auto", objectFit: "contain", ...style }}
      />
    );
  }
  const u = largeur / 600;
  return (
    <div
      style={{
        width: largeur,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      <svg width={260 * u} height={250 * u} viewBox="0 0 260 250">
        <defs>
          <linearGradient id="lg-face1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B9B1A6" />
            <stop offset="1" stopColor="#8C8377" />
          </linearGradient>
          <linearGradient id="lg-face2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6F675D" />
            <stop offset="1" stopColor="#4A443D" />
          </linearGradient>
        </defs>
        {/* losange 3D */}
        <polygon points="130,4 162,36 130,68 98,36" fill="url(#lg-face1)" />
        <polygon points="130,4 162,36 130,36" fill="#D3CCC2" />
        <polygon points="130,68 162,36 130,36" fill="url(#lg-face2)" />
        {/* monogramme G + S entrelacés */}
        <text
          x="104"
          y="222"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="190"
          fill="#2B2926"
        >
          G
        </text>
        <text
          x="160"
          y="228"
          textAnchor="middle"
          fontFamily={SERIF}
          fontSize="170"
          fill="#8C8377"
          opacity="0.95"
        >
          S
        </text>
      </svg>
      <div
        style={{
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 92 * u,
          letterSpacing: 26 * u,
          color: "#2B2926",
          marginTop: 6 * u,
          marginRight: -26 * u,
        }}
      >
        GENESIS
      </div>
      <div
        style={{
          fontFamily: INTER,
          fontWeight: 500,
          fontSize: 34 * u,
          letterSpacing: 22 * u,
          color: "#8C8377",
          marginTop: 4 * u,
          marginRight: -22 * u,
        }}
      >
        STUDIO
      </div>
    </div>
  );
};
