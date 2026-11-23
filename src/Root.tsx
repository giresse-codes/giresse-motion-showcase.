import React from 'react';
import {Composition} from 'remotion';
import {GenesisMessagePaiement} from './GenesisMessagePaiement';
import {VIDEO} from './config';

export const RemotionRoot: React.FC = () => (
  <Composition
    id={VIDEO.id}
    component={GenesisMessagePaiement}
    durationInFrames={VIDEO.durationSec * VIDEO.fps}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
