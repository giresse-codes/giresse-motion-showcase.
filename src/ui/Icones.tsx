import React from "react";

/** Icônes génériques au trait (aucune marque). */
type P = { taille?: number; couleur?: string; epaisseur?: number };
const base = (t: number, c: string, e: number, children: React.ReactNode) => (
  <svg
    width={t}
    height={t}
    viewBox="0 0 24 24"
    fill="none"
    stroke={c}
    strokeWidth={e}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);
export const IcSac = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>);
export const IcBulle = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <path d="M4 5h16v11H9l-5 4V5z" />);
export const IcCoeur = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />);
export const IcGraph = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><path d="M4 20V4" /><path d="M4 20h16" /><path d="M7 15l4-4 3 3 5-6" /></>);
export const IcCloche = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z" /><path d="M10 20a2 2 0 0 0 4 0" /></>);
export const IcPanier = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><path d="M3 4h2l2.5 11h10L20 7H6" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>);
export const IcLecture = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M10 9l5 3-5 3V9z" /></>);
export const IcNavigateur = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18" /><circle cx="6" cy="6.5" r=".5" /></>);
export const IcMobile = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></>);
export const IcEclair = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <path d="M13 2L5 14h6l-1 8 8-12h-6l1-8z" />);
export const IcLoupe = ({ taille = 48, couleur = "#fff", epaisseur = 2 }: P) =>
  base(taille, couleur, epaisseur, <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>);
export const IcCheck = ({ taille = 48, couleur = "#fff", epaisseur = 2.6 }: P) =>
  base(taille, couleur, epaisseur, <path d="M5 12.5l4.5 4.5L19 7.5" />);
