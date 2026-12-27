import React from "react";
import { Composition } from "remotion";
import { FPS, HAUTEUR, LARGEUR } from "./config";
import { G2_DUREE, Genesis2 } from "./videos/genesis2/Genesis2";
import { G3_DUREE, Genesis3, Genesis3Produit } from "./videos/genesis3/Genesis3";
import { G4_DUREE, Genesis4 } from "./videos/genesis4/Genesis4";
import { G5_DUREE, Genesis5 } from "./videos/genesis5/Genesis5";
import { G6_DUREE, Genesis6 } from "./videos/genesis6/Genesis6";
import { D1_DUREE, GenesisDec1 } from "./videos/decembre/genesis1/GenesisDec1";
import { D2_DUREE, GenesisDec2 } from "./videos/decembre/genesis2/GenesisDec2";
import { G2701, G2701_DUREE } from "./videos/g27/v01/G2701";
import { G2702 } from "./videos/g27/v02/G2702";
import { G2702_DUREE } from "./videos/g27/v02/temps";
import { PROMO_DUREE, PromoGenesis } from "./videos/promo/Promo";

export const Root: React.FC = () => (
  <>
    <Composition id="Genesis2" component={Genesis2} durationInFrames={G2_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="Genesis3" component={Genesis3} durationInFrames={G3_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="Genesis3Produit" component={Genesis3Produit} durationInFrames={1} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="Genesis4" component={Genesis4} durationInFrames={G4_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="Genesis5" component={Genesis5} durationInFrames={G5_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="Genesis6" component={Genesis6} durationInFrames={G6_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="GenesisDec1" component={GenesisDec1} durationInFrames={D1_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="GenesisDec2" component={GenesisDec2} durationInFrames={D2_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} />
    <Composition id="G2701" component={G2701} durationInFrames={G2701_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} defaultProps={{ musique: true }} />
    <Composition id="G2702" component={G2702} durationInFrames={G2702_DUREE} fps={FPS} width={LARGEUR} height={HAUTEUR} defaultProps={{ musique: true }} />
    <Composition id="PromoVertical" component={PromoGenesis} durationInFrames={PROMO_DUREE} fps={FPS} width={1080} height={1920} />
    <Composition id="PromoHorizontal" component={PromoGenesis} durationInFrames={PROMO_DUREE} fps={FPS} width={1920} height={1080} />
  </>
);
