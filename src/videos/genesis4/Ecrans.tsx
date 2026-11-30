import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { IcBulle, IcCheck, IcCoeur, IcLoupe, IcPanier, IcSac } from "../../ui/Icones";
import { INTER } from "../../ui/polices";
import { prog } from "../../ui/temps";
import { G04 } from "../../styles/G04/theme";
import { ECRAN_H, ECRAN_L } from "../../styles/G04/Telephone";

/* Écrans de l'appli fictive « ÉLÉGANCE » (points iOS 364 × 788). */

const PHOTO = "genesis-4/mode-1.jpg";

/** Recadrages de la photo fournie (une seule photo : mode-1). */
export const CADRAGES = {
  robe: { pos: "50% 45%", zoom: 1 },
  buste: { pos: "50% 18%", zoom: 1.9 },
  manche: { pos: "22% 32%", zoom: 2.3 },
  tissu: { pos: "50% 62%", zoom: 2.4 },
};
type Cadrage = keyof typeof CADRAGES;

export const Photo: React.FC<{ c: Cadrage; style?: React.CSSProperties; zoomEnPlus?: number }> = ({ c, style, zoomEnPlus = 1 }) => (
  <div style={{ overflow: "hidden", position: "relative", ...style }}>
    <Img
      src={staticFile(PHOTO)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: CADRAGES[c].pos,
        transform: `scale(${CADRAGES[c].zoom * zoomEnPlus})`,
        transformOrigin: CADRAGES[c].pos,
      }}
    />
  </div>
);

export const PRODUITS: { nom: string; prix: string; c: Cadrage }[] = [
  { nom: "Robe wax asymétrique", prix: "15 000", c: "robe" },
  { nom: "Robe wax longue", prix: "18 500", c: "buste" },
  { nom: "Top manches bouffantes", prix: "12 000", c: "manche" },
  { nom: "Pagne wax 6 yards", prix: "9 500", c: "tissu" },
];

const ecran: React.CSSProperties = {
  width: ECRAN_L,
  height: ECRAN_H,
  background: G04.ecran,
  fontFamily: INTER,
  color: G04.texte,
  position: "relative",
  overflow: "hidden",
};

const Marque: React.FC<{ taille?: number }> = ({ taille = 22 }) => (
  <div style={{ fontWeight: 800, fontSize: taille, letterSpacing: taille * 0.28, display: "flex", alignItems: "center", gap: 6 }}>
    ÉLÉGANCE
    <span style={{ width: taille * 0.28, height: taille * 0.28, borderRadius: "50%", background: G04.accent, boxShadow: `0 0 10px ${G04.accent}` }} />
  </div>
);

const BarreOnglets: React.FC<{ actif: number }> = ({ actif }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "rgba(14,14,20,0.96)", borderTop: `1px solid ${G04.ligne}`, display: "flex", justifyContent: "space-around", paddingTop: 14 }}>
    {[IcSac, IcLoupe, IcCoeur, IcBulle].map((Ic, i) => (
      <Ic key={i} taille={24} couleur={i === actif ? G04.accent : G04.gris} epaisseur={2} />
    ))}
  </div>
);

/* ---------------- Accueil + recherche ---------------- */
export const EcranRecherche: React.FC<{ f: number; tape: number; resultats: number }> = ({ f, tape, resultats }) => {
  // tape : image où la frappe commence ; resultats : image où la grille apparaît
  const txt = "robe wax";
  const n = Math.max(0, Math.min(txt.length, Math.floor((f - tape) / 2.2)));
  const focus = f >= tape - 4;
  const sugg = prog(f, tape + 8, 8);
  const res = prog(f, resultats, 10);
  const curseur = Math.floor(f / 8) % 2 === 0;
  return (
    <div style={ecran}>
      <div style={{ padding: "62px 18px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Marque />
          <IcPanier taille={24} couleur={G04.texte} />
        </div>
        <div
          style={{
            marginTop: 16,
            height: 44,
            borderRadius: 14,
            background: G04.carte,
            border: `1.5px solid ${focus ? G04.accent : "transparent"}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 14px",
            fontSize: 16,
            color: n > 0 ? G04.texte : G04.gris,
            boxShadow: focus ? `0 0 16px rgba(255,45,85,0.25)` : undefined,
          }}
        >
          <IcLoupe taille={18} couleur={G04.gris} />
          {n > 0 ? txt.slice(0, n) : "Rechercher une tenue…"}
          {focus && <span style={{ width: 2, height: 20, background: G04.accent, opacity: curseur ? 1 : 0, marginLeft: -6 }} />}
        </div>
      </div>
      {/* accueil (avant la recherche) */}
      {res < 1 && (
        <div style={{ padding: "16px 18px", opacity: 1 - Math.max(sugg, res) }}>
          <div style={{ position: "relative", height: 470, borderRadius: 22, overflow: "hidden" }}>
            <Photo c="robe" style={{ position: "absolute", inset: 0 }} zoomEnPlus={1 + f * 0.0015} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.85) 100%)" }} />
            <div style={{ position: "absolute", left: 18, bottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: G04.accent }}>NOUVELLE COLLECTION</div>
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -1, marginTop: 4 }}>Wax & élégance</div>
              <div style={{ marginTop: 12, display: "inline-block", background: G04.accent, padding: "9px 18px", borderRadius: 99, fontWeight: 700, fontSize: 14 }}>Découvrir</div>
            </div>
          </div>
        </div>
      )}
      {/* suggestions */}
      {sugg > 0 && res < 1 && (
        <div style={{ position: "absolute", top: 130, left: 18, right: 18, opacity: sugg * (1 - res) }}>
          {["Robe wax longue", "Ensemble wax", "Nouveautés"].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 4px", borderBottom: `1px solid ${G04.ligne}`, fontSize: 16, transform: `translateY(${(1 - prog(f, tape + 8 + i * 2, 8)) * 10}px)`, opacity: prog(f, tape + 8 + i * 2, 8) }}>
              <IcLoupe taille={16} couleur={G04.gris} />
              <span>
                <b>{s.slice(0, 4)}</b>
                {s.slice(4)}
              </span>
            </div>
          ))}
        </div>
      )}
      {/* résultats */}
      {res > 0 && (
        <div style={{ position: "absolute", top: 126, left: 18, right: 18, opacity: res }}>
          <div style={{ fontSize: 13, color: G04.gris, marginBottom: 10 }}>24 résultats · en 0,2 s</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {PRODUITS.map((p, i) => {
              const a = prog(f, resultats + i * 3, 10);
              return (
                <div key={i} style={{ opacity: a, transform: `translateY(${(1 - a) * 24}px) scale(${0.95 + 0.05 * a})` }}>
                  <div style={{ position: "relative" }}>
                    <Photo c={p.c} style={{ height: 210, borderRadius: 16 }} />
                    <div style={{ position: "absolute", right: 8, top: 8, width: 28, height: 28, borderRadius: "50%", background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <IcCoeur taille={16} couleur="#fff" />
                    </div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>{p.nom}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: G04.accent, marginTop: 2 }}>{p.prix} FCFA</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <BarreOnglets actif={1} />
    </div>
  );
};

/* ---------------- Profil de la boutique ---------------- */
const compte = (f: number, a: number, v: number) => Math.round(v * prog(f, a, 22));
export const EcranProfil: React.FC<{ f: number; onglets: number[]; prix: number }> = ({ f, onglets, prix }) => {
  const actif = onglets.reduce((acc, a, i) => (f >= a ? i : acc), 0);
  const stats: [string, string][] = [
    [compte(f, 2, 2240).toLocaleString("fr-FR").replace(/ | /g, " "), "clientes"],
    [(compte(f, 2, 49) / 10).toFixed(1).replace(".", ",") + " ★", "avis"],
    [String(compte(f, 2, 128)), "articles"],
  ];
  const grille: Cadrage[] = ["robe", "buste", "manche", "tissu", "buste", "robe"];
  const prixG = ["15 000", "18 500", "12 000", "9 500", "21 000", "16 500"];
  return (
    <div style={ecran}>
      <div style={{ padding: "60px 18px 0", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: 86, height: 86, borderRadius: "50%", padding: 3, background: `conic-gradient(${G04.accent}, #ff7a8f, ${G04.accent})` }}>
            <Photo c="buste" style={{ width: "100%", height: "100%", borderRadius: "50%", border: `3px solid ${G04.ecran}` }} />
          </div>
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, marginTop: 10 }}>Élégance Douala</div>
        <div style={{ fontSize: 13, color: G04.gris, marginTop: 2 }}>Boutique de mode · Akwa</div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 16 }}>
          {stats.map(([v, l], i) => (
            <div key={i}>
              <div style={{ fontSize: 19, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{v}</div>
              <div style={{ fontSize: 12, color: G04.gris }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <div style={{ flex: 1, background: G04.accent, borderRadius: 12, padding: "11px 0", fontWeight: 700, fontSize: 14 }}>Suivre</div>
          <div style={{ flex: 1, background: G04.carte, borderRadius: 12, padding: "11px 0", fontWeight: 700, fontSize: 14 }}>Message</div>
        </div>
        <div style={{ display: "flex", marginTop: 18, borderBottom: `1px solid ${G04.ligne}` }}>
          {["Catalogue", "Nouveautés", "Prix"].map((o, i) => (
            <div key={i} style={{ flex: 1, paddingBottom: 10, fontSize: 14, fontWeight: 700, color: i === actif ? G04.texte : G04.gris, borderBottom: `2.5px solid ${i === actif ? G04.accent : "transparent"}` }}>
              {o}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3, marginTop: 3 }}>
        {grille.map((c, i) => {
          const a = prog(f, onglets[Math.min(actif, 2)] + i * 1.5, 8);
          const pp = prog(f, prix + i * 2, 8);
          return (
            <div key={`${actif}-${i}`} style={{ position: "relative", opacity: a }}>
              <Photo c={c} style={{ height: 160 }} zoomEnPlus={actif === 1 ? 1.15 : 1} />
              {actif === 1 && <div style={{ position: "absolute", left: 6, top: 6, fontSize: 9, fontWeight: 800, background: G04.accent, padding: "2px 6px", borderRadius: 6 }}>NOUVEAU</div>}
              <div style={{ position: "absolute", left: 6, bottom: 6, fontSize: 11, fontWeight: 800, background: "rgba(11,11,16,0.85)", color: G04.texte, padding: "3px 7px", borderRadius: 8, opacity: pp, transform: `scale(${0.6 + 0.4 * pp})`, transformOrigin: "left bottom" }}>
                {prixG[i]} F
              </div>
            </div>
          );
        })}
      </div>
      <BarreOnglets actif={0} />
    </div>
  );
};

/* ---------------- Produit plein écran + partage ---------------- */
const AMIES = [
  ["A", "Aïcha"],
  ["G", "Grâce"],
  ["M", "Mireille"],
  ["N", "Nadia"],
  ["S", "Sandrine"],
];
export const EcranProduit: React.FC<{ f: number; like: number; partage: number; envoye: number }> = ({ f, like, partage, envoye }) => {
  const aime = f >= like;
  const pulse = aime ? 1 + Math.max(0, 1 - (f - like) / 6) * 0.35 : 1;
  const sheet = prog(f, partage, 10);
  const ok = prog(f, envoye, 8);
  return (
    <div style={ecran}>
      <Photo c="robe" style={{ position: "absolute", inset: 0 }} zoomEnPlus={1.04 + f * 0.001} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", right: 14, bottom: 210, display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
        <div style={{ textAlign: "center", transform: `scale(${pulse})` }}>
          <svg width="34" height="34" viewBox="0 0 24 24">
            <path d="M12 21s-7.5-4.7-9.5-9.6C1.1 7.9 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.8 3.4 4.4 6.9C19.5 16.3 12 21 12 21z" fill={aime ? G04.accent : "none"} stroke={aime ? G04.accent : "#fff"} strokeWidth="1.8" />
          </svg>
          <div style={{ fontSize: 12, fontWeight: 700 }}>{aime ? "1 249" : "1 248"}</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M21 3L10 14" />
            <path d="M21 3l-7 18-4-7-7-4 18-7z" />
          </svg>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Partager</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 18, right: 70, bottom: 104 }}>
        <div style={{ fontSize: 22, fontWeight: 800 }}>Robe wax asymétrique</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>Tailles S · M · L · XL — fendue, ceinture rouge</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: G04.accent, marginTop: 8 }}>15 000 FCFA</div>
      </div>
      {/* panneau Partager */}
      {sheet > 0 && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", opacity: sheet }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: G04.carte, borderRadius: "24px 24px 0 0", transform: `translateY(${(1 - sheet) * 300}px)`, padding: "12px 18px" }}>
            <div style={{ width: 40, height: 5, borderRadius: 3, background: G04.ligne, margin: "0 auto" }} />
            <div style={{ fontSize: 16, fontWeight: 800, marginTop: 14 }}>Partager à…</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
              {AMIES.map(([i0, n], i) => {
                const choisie = i < 3 && f >= partage + 10 + i * 3;
                return (
                  <div key={i} style={{ textAlign: "center", width: 58 }}>
                    <div style={{ position: "relative", width: 54, height: 54, borderRadius: "50%", margin: "0 auto", background: ["#6A4C93", "#3D5A80", "#8D5B4C", "#2A6F6B", "#5B5F97"][i], display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20, boxShadow: choisie ? `0 0 0 3px ${G04.accent}` : undefined }}>
                      {i0}
                      {choisie && (
                        <div style={{ position: "absolute", right: -2, bottom: -2, width: 20, height: 20, borderRadius: "50%", background: G04.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <IcCheck taille={13} couleur="#fff" epaisseur={3} />
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 11, marginTop: 6, color: G04.gris }}>{n}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 26, height: 48, borderRadius: 14, background: ok > 0.5 ? "#1E1E28" : G04.accent, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontWeight: 800, fontSize: 16 }}>
              {ok > 0.5 ? (
                <>
                  <IcCheck taille={18} couleur={G04.accent} epaisseur={3} /> Envoyé
                </>
              ) : (
                "Envoyer à 3 amies"
              )}
            </div>
          </div>
        </>
      )}
      {/* pastille « Envoyé » */}
      {ok > 0 && (
        <div style={{ position: "absolute", top: 70, left: "50%", transform: `translateX(-50%) translateY(${(1 - ok) * -20}px)`, opacity: ok, background: G04.accent, borderRadius: 99, padding: "8px 16px", fontWeight: 800, fontSize: 14, display: "flex", gap: 6, alignItems: "center", boxShadow: `0 0 20px rgba(255,45,85,0.6)` }}>
          <IcCheck taille={14} couleur="#fff" epaisseur={3} /> Envoyé
        </div>
      )}
    </div>
  );
};

/* ---------------- Messagerie ---------------- */
export const EcranMessages: React.FC<{ f: number; client: number; reponse: number }> = ({ f, client, reponse }) => {
  const c = prog(f, client, 8);
  const tapeRep = f >= client + 10 && f < reponse;
  const r = prog(f, reponse, 8);
  const carte = prog(f, reponse + 8, 10);
  const bulle = (p: number, gauche: boolean): React.CSSProperties => ({
    alignSelf: gauche ? "flex-start" : "flex-end",
    maxWidth: 250,
    padding: "11px 14px",
    borderRadius: gauche ? "18px 18px 18px 6px" : "18px 18px 6px 18px",
    background: gauche ? G04.carte : G04.accent,
    fontSize: 15,
    lineHeight: 1.35,
    opacity: p,
    transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + 0.1 * p})`,
    transformOrigin: gauche ? "left bottom" : "right bottom",
  });
  return (
    <div style={ecran}>
      <div style={{ padding: "58px 16px 12px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${G04.ligne}` }}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: G04.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>É</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15 }}>Élégance Douala</div>
          <div style={{ fontSize: 11, color: "#37D67A" }}>● en ligne · répond en 1 min</div>
        </div>
      </div>
      <div style={{ padding: "16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ alignSelf: "center", fontSize: 11, color: G04.gris }}>Aujourd'hui 14:32</div>
        <div style={{ ...bulle(1, true), opacity: 1, transform: "none" }}>Bonjour 👋 La robe wax asymétrique est disponible en S, M et L.</div>
        <div style={bulle(c, false)}>Je prends la taille M 😍</div>
        {tapeRep && (
          <div style={{ alignSelf: "flex-start", background: G04.carte, borderRadius: 18, padding: "12px 16px", display: "flex", gap: 5 }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: G04.gris, opacity: 0.4 + 0.6 * Math.abs(Math.sin((f + i * 4) / 5)) }} />
            ))}
          </div>
        )}
        {r > 0 && (
          <div style={bulle(r, true)}>
            Commande confirmée ✅
            <br />
            Livraison demain à Akwa 🚚
          </div>
        )}
        {carte > 0 && (
          <div style={{ alignSelf: "flex-start", width: 250, borderRadius: 16, background: G04.carte, overflow: "hidden", opacity: carte, transform: `translateY(${(1 - carte) * 16}px)`, border: `1px solid ${G04.ligne}` }}>
            <div style={{ display: "flex", gap: 10, padding: 10 }}>
              <Photo c="robe" style={{ width: 56, height: 70, borderRadius: 10 }} />
              <div style={{ fontSize: 13 }}>
                <div style={{ fontWeight: 800 }}>Commande n° 1048</div>
                <div style={{ color: G04.gris, marginTop: 2 }}>Robe wax · taille M</div>
                <div style={{ color: G04.accent, fontWeight: 800, marginTop: 4 }}>15 000 FCFA</div>
              </div>
            </div>
            <div style={{ background: "rgba(55,214,122,0.12)", color: "#37D67A", fontSize: 12, fontWeight: 700, padding: "7px 10px" }}>✓ Paiement à la livraison</div>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", left: 12, right: 12, bottom: 28, height: 42, borderRadius: 21, background: G04.carte, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 14, color: G04.gris }}>
        Écrire un message…
      </div>
    </div>
  );
};

/* ---------------- Écran verrouillé la nuit ---------------- */
export const EcranNuit: React.FC<{ f: number; notifs: number[] }> = ({ f, notifs }) => {
  const items = [
    ["Nouvelle commande · Robe wax longue", "Grâce · 18 500 FCFA · Bonamoussadi", "02:14"],
    ["Nouvelle commande · Pagne wax 6 yards", "Nadia · 9 500 FCFA · Bonapriso", "02:31"],
    ["Nouvelle commande · Robe wax asymétrique", "Aïcha · 15 000 FCFA · Akwa", "03:02"],
  ];
  return (
    <div style={{ ...ecran, background: "radial-gradient(ellipse at 50% 20%, #2a1530 0%, #0c0a14 55%, #050507 100%)" }}>
      <div style={{ textAlign: "center", marginTop: 74 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>samedi 30 novembre</div>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>03:02</div>
      </div>
      <div style={{ position: "absolute", left: 10, right: 10, top: 300, display: "flex", flexDirection: "column-reverse", gap: 8 }}>
        {items.map(([t, s, h], i) => {
          const a = prog(f, notifs[i], 9);
          if (a <= 0) return null;
          return (
            <div key={i} style={{ display: "flex", gap: 10, padding: 12, borderRadius: 20, background: "rgba(40,40,50,0.72)", backdropFilter: "blur(20px)", opacity: a, transform: `translateY(${(1 - a) * -30}px) scale(${0.94 + 0.06 * a})` }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: G04.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 18, flexShrink: 0 }}>É</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>
                  <span>ÉLÉGANCE</span>
                  <span>{h}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{t}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 1 }}>{s}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", width: 130, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.8)" }} />
      <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.55)", opacity: interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" }) }}>
        Boutique ouverte 24 h/24
      </div>
    </div>
  );
};
