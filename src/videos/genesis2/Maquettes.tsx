import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { IPhone } from "../../ui/IPhone";
import { IcBulle, IcCheck, IcPanier, IcSac } from "../../ui/Icones";
import { INTER, SERIF } from "../../ui/polices";
import { prog } from "../../ui/temps";
import { G03 } from "../../styles/G03/theme";

const ombre = "0 40px 80px rgba(40,34,26,0.16), 0 8px 20px rgba(40,34,26,0.08)";

/* ---------- Carte de marque fictive (remplace les photos biz manquantes) ---------- */
export const CarteMarque: React.FC<{
  nom: string;
  metier: string;
  ton: "clair" | "taupe" | "sombre";
  largeur: number;
  hauteur: number;
}> = ({ nom, metier, ton, largeur, hauteur }) => {
  const fonds = {
    clair: "linear-gradient(160deg,#FFFFFF,#ECE8E2)",
    taupe: "linear-gradient(160deg,#A79E92,#7C7368)",
    sombre: "linear-gradient(160deg,#2E2B28,#141414)",
  };
  const txt = ton === "clair" ? G03.encre : "#F4F3F1";
  const u = largeur / 300;
  return (
    <div
      style={{
        width: largeur,
        height: hauteur,
        borderRadius: 34 * u,
        background: fonds[ton],
        boxShadow: ombre,
        padding: 28 * u,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: txt,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          width: 64 * u,
          height: 64 * u,
          borderRadius: "50%",
          border: `${2 * u}px solid ${txt}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 40 * u,
          opacity: 0.9,
        }}
      >
        {nom[0]}
      </div>
      <div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 44 * u, lineHeight: 1 }}>
          {nom}
        </div>
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: 17 * u,
            letterSpacing: 3 * u,
            textTransform: "uppercase",
            opacity: 0.65,
            marginTop: 10 * u,
          }}
        >
          {metier}
        </div>
      </div>
    </div>
  );
};

export const CartePhoto: React.FC<{ src: string; largeur: number; hauteur: number; pos?: string }> = ({
  src,
  largeur,
  hauteur,
  pos = "center",
}) => (
  <div
    style={{
      width: largeur,
      height: hauteur,
      borderRadius: 34 * (largeur / 300),
      overflow: "hidden",
      boxShadow: ombre,
    }}
  >
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
  </div>
);

/* ---------- Écran « commandes » pour le plan « Un business » ---------- */
export const EcranCommandes: React.FC<{ f: number }> = ({ f }) => {
  const lignes = [
    ["Aïcha M.", "Robe wax × 2", "37 000"],
    ["Paul N.", "Sac cuir", "24 500"],
    ["Grâce E.", "Sandales", "12 000"],
    ["Junior K.", "Chemise lin", "15 500"],
    ["Mireille T.", "Ensemble pagne", "29 000"],
  ];
  return (
    <div style={{ padding: "84px 26px 0", fontFamily: INTER, color: G03.encre }}>
      <div style={{ fontSize: 15, color: "#8a857e", fontWeight: 600, letterSpacing: 1 }}>BOUTIQUE ÉLÉGANCE</div>
      <div style={{ fontSize: 34, fontWeight: 800, marginTop: 4, letterSpacing: -1 }}>Commandes</div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        {[
          ["Aujourd'hui", "23"],
          ["En cours", "6"],
        ].map(([l, v], i) => (
          <div key={i} style={{ flex: 1, background: i === 0 ? G03.encre : "#EFECE8", color: i === 0 ? "#fff" : G03.encre, borderRadius: 18, padding: "14px 16px" }}>
            <div style={{ fontSize: 13, opacity: 0.7 }}>{l}</div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 18 }}>
        {lignes.map(([n, p, m], i) => {
          const a = prog(f, 6 + i * 3, 10);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 0",
                borderBottom: "1px solid #ECE9E4",
                opacity: a,
                transform: `translateY(${(1 - a) * 14}px)`,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "#EFECE8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IcSac taille={22} couleur={G03.taupe} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 13, color: "#8a857e" }}>{p}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{m} F</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", background: i < 3 ? G03.encre : G03.taupe, borderRadius: 99, padding: "2px 8px", marginTop: 3, display: "inline-block" }}>
                  {i < 3 ? "Payée" : "Livraison"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Maquettes des 4 services ---------- */

export const MaqMotion: React.FC<{ f: number }> = ({ f }) => {
  const t = (f % 60) / 60;
  const x = interpolate(t, [0, 0.5, 1], [80, 560, 80]);
  const rot = t * 360;
  return (
    <div style={{ width: 900, borderRadius: 36, background: "#fff", boxShadow: ombre, overflow: "hidden", fontFamily: INTER }}>
      <div style={{ height: 430, background: "linear-gradient(160deg,#E6E1DA,#CFCAC2)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: x, top: 140, width: 150, height: 150, borderRadius: 34, background: G03.encre, transform: `rotate(${rot}deg)`, boxShadow: "0 30px 50px rgba(0,0,0,0.25)" }} />
        <div style={{ position: "absolute", left: 40, bottom: 34, fontFamily: SERIF, fontStyle: "italic", fontSize: 64, color: G03.encre }}>
          Boutique Élégance
        </div>
        <div style={{ position: "absolute", right: 30, top: 26, background: "rgba(20,20,20,0.85)", color: "#fff", fontSize: 22, fontWeight: 700, padding: "6px 14px", borderRadius: 10 }}>
          REC 00:{String(10 + Math.floor(f / 30)).padStart(2, "0")}
        </div>
      </div>
      <div style={{ padding: "26px 34px 34px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8a857e", fontWeight: 600 }}>
          <span>pub-boutique-elegance.mp4</span>
          <span>1080 × 1920</span>
        </div>
        <div style={{ position: "relative" }}>
          {[0, 1, 2].map((r) => (
            <div key={r} style={{ position: "relative", height: 44, marginTop: 18, borderRadius: 12, background: "#F1EEEA" }}>
              <div style={{ position: "absolute", left: `${8 + r * 14}%`, width: `${40 + r * 8}%`, top: 6, bottom: 6, borderRadius: 8, background: r === 0 ? G03.encre : r === 1 ? G03.taupe : "#CFCAC2" }} />
              {[0.2, 0.5, 0.8].map((k, i) => (
                <div key={i} style={{ position: "absolute", left: `${k * 100}%`, top: 13, width: 18, height: 18, background: "#fff", border: `3px solid ${G03.encre}`, transform: "rotate(45deg)" }} />
              ))}
            </div>
          ))}
          <div style={{ position: "absolute", left: `${(t * 100).toFixed(2)}%`, top: 6, bottom: -8, width: 4, borderRadius: 2, background: G03.encre }} />
        </div>
      </div>
    </div>
  );
};

export const MaqSite: React.FC<{ f: number }> = ({ f }) => {
  const a = prog(f, 4, 16);
  return (
    <div style={{ width: 900, borderRadius: 30, background: "#fff", boxShadow: ombre, overflow: "hidden", fontFamily: INTER }}>
      <div style={{ height: 70, background: "#F1EEEA", display: "flex", alignItems: "center", gap: 12, padding: "0 26px" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: "#CFCAC2" }} />
        ))}
        <div style={{ flex: 1, marginLeft: 20, height: 40, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", padding: "0 18px", fontSize: 22, color: "#8a857e" }}>
          boutique-elegance.cm
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "26px 40px", fontSize: 22, fontWeight: 600, color: G03.encre }}>
        <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 34, fontWeight: 400 }}>Élégance</span>
        <span style={{ display: "flex", gap: 30, color: "#8a857e" }}>
          <span>Collection</span>
          <span>Contact</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 30, padding: "10px 40px 44px" }}>
        <div style={{ flex: 1, paddingTop: 30, opacity: a, transform: `translateY(${(1 - a) * 30}px)` }}>
          <div style={{ fontSize: 66, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: G03.encre }}>
            La mode
            <br />
            <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, letterSpacing: 0 }}>qui vous ressemble</span>
          </div>
          <div style={{ fontSize: 22, color: "#8a857e", marginTop: 20, lineHeight: 1.4 }}>Livraison à Douala en 24 h.</div>
          <div style={{ marginTop: 30, display: "inline-block", background: G03.encre, color: "#fff", fontWeight: 700, fontSize: 24, padding: "18px 32px", borderRadius: 99 }}>
            Commander
          </div>
        </div>
        <div style={{ width: 340, height: 440, borderRadius: 26, overflow: "hidden" }}>
          <Img src={staticFile("genesis-2/telephone-cafe.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.15 - a * 0.1})` }} />
        </div>
      </div>
    </div>
  );
};

export const MaqAppli: React.FC<{ f: number }> = ({ f }) => {
  const plats = [
    ["Poulet DG", "6 500"],
    ["Poisson braisé", "5 000"],
    ["Ndolè complet", "4 500"],
  ];
  return (
    <IPhone largeur={400} ecranFond="#F7F5F2">
      <div style={{ padding: "70px 22px 0", fontFamily: INTER, color: G03.encre }}>
        <div style={{ fontSize: 13, color: "#8a857e", fontWeight: 600 }}>Bonsoir, Douala</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 40, lineHeight: 1.05, marginTop: 4 }}>Le Mboa Grill</div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {["Grillades", "Plats", "Boissons"].map((c, i) => (
            <div key={i} style={{ fontSize: 13, fontWeight: 700, padding: "7px 13px", borderRadius: 99, background: i === 0 ? G03.encre : "#EAE6E0", color: i === 0 ? "#fff" : G03.encre }}>
              {c}
            </div>
          ))}
        </div>
        {plats.map(([n, p], i) => {
          const a = prog(f, 4 + i * 4, 12);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, background: "#fff", borderRadius: 18, padding: 10, boxShadow: "0 6px 16px rgba(0,0,0,0.06)", opacity: a, transform: `translateX(${(1 - a) * 40}px)` }}>
              <div style={{ width: 62, height: 62, borderRadius: 14, background: `linear-gradient(150deg,${["#B8AA98", "#9C8F80", "#C9BCA9"][i]},#7C7368)` }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 13, color: "#8a857e" }}>{p} FCFA</div>
              </div>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: G03.encre, color: "#fff", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>+</div>
            </div>
          );
        })}
        <div style={{ marginTop: 22, background: G03.encre, color: "#fff", borderRadius: 18, padding: "16px 18px", display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 700 }}>
          <IcPanier taille={22} couleur="#fff" />
          Panier · 11 500 FCFA
        </div>
      </div>
    </IPhone>
  );
};

export const MaqAuto: React.FC<{ f: number }> = ({ f }) => {
  const etapes = ["Nouvelle commande", "Facture envoyée", "Message au client", "Stock mis à jour"];
  return (
    <div style={{ width: 760, fontFamily: INTER, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {etapes.map((e, i) => {
        const a = prog(f, 2 + i * 6, 10);
        const ok = prog(f, 8 + i * 6, 6);
        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <div style={{ width: 4, height: 54, background: "#D9D5CF", position: "relative" }}>
                <div style={{ position: "absolute", left: 0, top: 0, width: 4, height: `${a * 100}%`, background: G03.encre }} />
              </div>
            )}
            <div
              style={{
                width: 760,
                display: "flex",
                alignItems: "center",
                gap: 24,
                background: "#fff",
                borderRadius: 30,
                padding: "26px 30px",
                boxShadow: ombre,
                opacity: a,
                transform: `scale(${0.92 + a * 0.08})`,
              }}
            >
              <div style={{ width: 70, height: 70, borderRadius: 20, background: i === 0 ? G03.encre : "#EFECE8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {i === 0 ? <IcPanier taille={38} couleur="#fff" /> : i === 2 ? <IcBulle taille={36} couleur={G03.encre} /> : <IcSac taille={36} couleur={G03.encre} />}
              </div>
              <div style={{ flex: 1, fontSize: 40, fontWeight: 700, color: G03.encre, letterSpacing: -1 }}>{e}</div>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: G03.encre, display: "flex", alignItems: "center", justifyContent: "center", opacity: ok, transform: `scale(${0.5 + ok * 0.5})` }}>
                <IcCheck taille={30} couleur="#fff" />
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
