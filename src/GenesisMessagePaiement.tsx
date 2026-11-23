import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Background} from './components/Background';
import {AUDIO, SCENES, VIDEO} from './config';
import {sec} from './lib/anim';
import {S01Intro} from './scenes/S01Intro';
import {S02Message} from './scenes/S02Message';
import {S03Logo} from './scenes/S03Logo';
import {S04Extraction} from './scenes/S04Extraction';
import {S05Facture} from './scenes/S05Facture';
import {S06Paiement} from './scenes/S06Paiement';
import {S07Frise} from './scenes/S07Frise';
import {S08Multi} from './scenes/S08Multi';
import {S09Stats} from './scenes/S09Stats';
import {S10Outro} from './scenes/S10Outro';

type Key = keyof typeof SCENES;
const range = (k: Key) => {
  const from = sec(SCENES[k].start);
  return {from, durationInFrames: sec(SCENES[k].end) - from};
};

const Scene: React.FC<{k: Key; render: (duration: number) => React.ReactNode}> = ({k, render}) => {
  const r = range(k);
  return (
    <Sequence from={r.from} durationInFrames={r.durationInFrames} name={k}>
      {render(r.durationInFrames)}
    </Sequence>
  );
};

export const GenesisMessagePaiement: React.FC = () => {
  const total = VIDEO.durationSec * VIDEO.fps;
  return (
    <AbsoluteFill style={{backgroundColor: '#D8D9DB'}}>
      <Background />
      <Scene k="intro" render={() => <S01Intro />} />
      <Scene k="message" render={(d) => <S02Message duration={d} />} />
      <Scene k="logo" render={(d) => <S03Logo duration={d} />} />
      <Scene k="extraction" render={(d) => <S04Extraction duration={d} />} />
      <Scene k="facture" render={(d) => <S05Facture duration={d} />} />
      <Scene k="paiement" render={(d) => <S06Paiement duration={d} />} />
      <Scene k="frise" render={(d) => <S07Frise duration={d} />} />
      <Scene k="multi" render={(d) => <S08Multi duration={d} />} />
      <Scene k="stats" render={(d) => <S09Stats duration={d} />} />
      <Scene k="outro" render={() => <S10Outro />} />

      {/* Voix off découpée phrase par phrase et calée sur les plans */}
      {AUDIO.clips.map((c, i) => (
        <Sequence key={i} from={sec(c.at)} durationInFrames={sec(c.to - c.from)} name={`voix ${i + 1}`} layout="none">
          <Audio src={staticFile(AUDIO.voix)} trimBefore={sec(c.from)} trimAfter={sec(c.to)} volume={AUDIO.volumeVoix} />
        </Sequence>
      ))}

      {/* Musique à 25 % sous la voix, fondu en entrée et en sortie */}
      <Audio
        src={staticFile(AUDIO.musique)}
        loop
        volume={(f) =>
          AUDIO.volumeMusique *
          interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
        }
      />
    </AbsoluteFill>
  );
};
