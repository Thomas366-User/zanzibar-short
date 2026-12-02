// White flag of surrender
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

const flagTex = () => {
  const c = cv(256, 128), g = c.getContext('2d')!;
  g.fillStyle = '#fdf9f6'; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = '#241726'; g.lineWidth = 4; g.strokeRect(4, 4, 248, 120);
  // Slight stains/folds
  g.fillStyle = '#efe6d0'; g.fillRect(20, 30, 60, 40); g.fillRect(180, 70, 50, 30);
  return tex(c);
};

const plane = new THREE.PlaneGeometry(1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 12);

export interface WhiteFlagProps {
  f: number;
  pos: [number, number, number];
}

export const WhiteFlag: React.FC<WhiteFlagProps> = ({f, pos}) => {
  const mats = useMemo(() => ({
    flag: toon({map: flagTex(), vertexColors: true, side: THREE.DoubleSide}),
    pole: toon({color: '#2e2a33'}),
  }), []);

  const wave = Math.sin(f * 0.3) * 0.2;

  return (
    <group position={pos}>
      <mesh geometry={cyl} material={mats.pole} position={[0, 1.5, 0]} scale={[0.06, 3, 0.06]} />
      <group position={[0, 3, 0]} rotation={[0, 0, wave]}>
        <mesh geometry={plane} material={mats.flag} position={[0.75, 0, 0]} scale={[1.5, 1, 1]} />
      </group>
    </group>
  );
};