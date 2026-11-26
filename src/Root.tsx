import React from "react";
import { Composition } from "remotion";
import { FPS, HAUTEUR, LARGEUR } from "./config";
import { G2_DUREE, Genesis2 } from "./videos/genesis2/Genesis2";

export const Root: React.FC = () => (
  <>
    <Composition
      id="Genesis2"
      component={Genesis2}
      durationInFrames={G2_DUREE}
      fps={FPS}
      width={LARGEUR}
      height={HAUTEUR}
    />
  </>
);
