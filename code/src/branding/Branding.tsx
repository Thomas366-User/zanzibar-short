// BRANDING stills (temporary compositions): profile picture + chroma-key full-body reference of the host 'dandy'.
// Only the character is rendered: no set, no fog, no post chain (no ink/AO/bloom/grade/noise), no contact shadow, unlit cut-out materials
// -> the colours are exactly the palette in charparts.ts (times the engine's day tint #fffdf9). Background = plain CSS behind a transparent canvas.
// Render with:  npm run brand        (see references/10_BRANDING_STILLS.md)
import React from 'react';
import {AbsoluteFill, Still} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Character, setCharTint, type PersonP} from '../engine/chars/rig';
import {setFaceLight, sunOffset} from '../engine/chars/faceLight';
import {LOOK_CHAR_TINT, LOOK_LIGHT} from '../engine/look/look';

/** The host, facing the camera, friendly face, low wave with his (screen-right) hand. */
const HOST: PersonP = {who: 'dandy', p: [0, 0, 0], act: 'waveChest', lf: 30, expr: 'happy', gaze: 'cam', view: 'front', noShadow: true};
const WAVE_FRAME = 5;           // frame passed to the animation (sets the elbow swing phase of the wave)

/** Framing: pxPerM = pixels per metre at the character plane; cx / cy = world point (metres, cy above the GROUND) at the image centre. */
export const BRAND = {
  pfp: {w: 1080, h: 1080, pxPerM: 880, cx: 0.044, cy: 1.015,
    // warm golden-cream centre -> amber -> terracotta rim; light behind the head, dark rim so the circular crop keeps a rich edge
    bg: 'radial-gradient(circle at 50% 40%, #fff1cf 0%, #f6c877 40%, #e08a45 72%, #b9552e 100%)'},
  green: {w: 1080, h: 1920, pxPerM: 1000, cx: 0.065, cy: 0.73, bg: '#00FF00'},
};

const NOINK = 3;                 // = engine/look/ink.ts NOINK
const Cam: React.FC<{x: number; y: number; z: number}> = ({x, y, z}) => {
  const {camera} = useThree();
  camera.layers.enable(NOINK);   // the cut-out parts live on layer 3; in the videos the ink pass enables it, here nothing would be drawn without this
  camera.position.set(x, y, z); camera.lookAt(x, y, 0); camera.updateProjectionMatrix();
  return null;
};
const FOV = 38;                  // same lens as the videos
const faceCam = new THREE.Vector3(0, 1, 5);   // only used by Character for its yaw -> exactly frontal

const Plate: React.FC<{w: number; h: number; pxPerM: number; cx: number; cy: number; bg: string}> = ({w, h, pxPerM, cx, cy, bg}) => {
  setCharTint(new THREE.Color(LOOK_CHAR_TINT.day));
  setFaceLight('day', 0, sunOffset(LOOK_LIGHT.day.sunOff, 0));
  const dist = (h / pxPerM) / (2 * Math.tan((FOV / 2) * Math.PI / 180));
  return (
    <AbsoluteFill style={{background: bg}}>
      <ThreeCanvas width={w} height={h} flat gl={{antialias: true, alpha: true}} camera={{fov: FOV, near: 0.05, far: 50}}>
        <Cam x={cx} y={cy} z={dist} />
        <Character c={HOST} f={WAVE_FRAME} cam={faceCam} vel={null} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
const Pfp: React.FC = () => <Plate {...BRAND.pfp} />;
const GreenScreen: React.FC = () => <Plate {...BRAND.green} />;

export const BrandingRoot: React.FC = () => (<>
  <Still id="Pfp" component={Pfp} width={BRAND.pfp.w} height={BRAND.pfp.h} />
  <Still id="GreenScreen" component={GreenScreen} width={BRAND.green.w} height={BRAND.green.h} />
</>);
