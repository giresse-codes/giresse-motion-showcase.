import React from 'react';
import {Img, staticFile} from 'remotion';
import {PHOTOS} from '../config';

export const Photo: React.FC<{src: string; style?: React.CSSProperties; blur?: number}> = ({src, style, blur = 0}) => {
  const filters = [PHOTOS.noirEtBlanc ? 'grayscale(1) contrast(1.05)' : '', blur ? `blur(${blur}px)` : ''].filter(Boolean).join(' ');
  return (
    <Img
      src={staticFile(src)}
      style={{width: '100%', height: '100%', objectFit: 'cover', filter: filters || undefined, display: 'block', ...style}}
    />
  );
};
