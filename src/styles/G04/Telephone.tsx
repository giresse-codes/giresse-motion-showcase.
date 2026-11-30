import React from "react";
import { IPhone } from "../../ui/IPhone";

/**
 * iPhone sombre en 3D. Les écrans sont dessinés en points iOS (364 × 788),
 * puis l'ensemble est agrandi (`echelle`) pour rester net.
 */
export const ECRAN_L = 364;
export const ECRAN_H = 788;

export const Telephone: React.FC<{
  echelle?: number;
  rotY?: number;
  rotX?: number;
  rotZ?: number;
  y?: number;
  heure?: string;
  ecranFond?: string;
  children: React.ReactNode;
}> = ({ echelle = 1.6, rotY = 0, rotX = 0, rotZ = 0, y = 0, heure = "9:41", ecranFond = "#0E0E14", children }) => (
  <div style={{ position: "absolute", inset: 0, perspective: 2200, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div
      style={{
        transform: `translateY(${y}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${echelle})`,
        transformStyle: "preserve-3d",
      }}
    >
      <IPhone largeur={400} ecranFond={ecranFond} heure={heure} barreClaire>
        {children}
      </IPhone>
    </div>
  </div>
);
