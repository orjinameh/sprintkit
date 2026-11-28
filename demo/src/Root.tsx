import React from 'react';
import { Composition } from 'remotion';
import {
  FPS,
  OUTRO_FRAMES,
  ProvenanceSealDemo,
  SCENES,
  TITLE_FRAMES,
} from './ProvenanceSealDemo';

const sceneFrames = SCENES.reduce((total, scene) => total + scene.seconds * FPS, 0);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ProvenanceSealDemo"
    component={ProvenanceSealDemo}
    durationInFrames={TITLE_FRAMES + sceneFrames + OUTRO_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
