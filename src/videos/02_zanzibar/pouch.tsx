// Diplomatic pouch component
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

const pouchTex = () => {
  const c = cv(256, 128), g = c.getContext('2d')!;
  g.fillStyle = '#4a2418'; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = '#241726'; g.lineWidth = 4; g.strokeRect(4, 4, 248, 120);
  // Seal
  g.fillStyle = '#c8432a'; g.beginPath(); g.arc(128, 40, 20, 0, 7); g.fill();
  g.strokeStyle = '#b8864e'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#f2e3c0'; g.font = '900 20px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('GR', 128, 46);
  // Stitching
  g.strokeStyle = '#b8864e'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(30, 10); g.lineTo(226, 10); g.stroke();
  g.beginPath(); g.moveTo(30, 118); g.lineTo(226, 118); g.stroke();
  return tex(c);
};

const box = new THREE.BoxGeometry(1, 1, 1);
const plane = new THREE.PlaneGeometry(1, 1);

export interface DiplomaticPouchProps {
  f: number;
  pos: [number, number, number];
}

export const DiplomaticPouch: React.FC<DiplomaticPouchProps> = ({f, pos}) => {
  const mats = useMemo(() => ({
    pouch: toon({map: pouchTex(), vertexColors: true}),
    seal: toon({color: '#c8432a'}),
  }), []);

  return (
    <group position={pos} rotation={[0, f * 0.02, 0]}>
      <mesh geometry={box} material={mats.pouch} scale={[0.8, 0.5, 0.4]} castShadow receiveShadow />
      <mesh geometry={plane} material={mats.seal} position={[0, 0.2, 0.21]} scale={[0.3, 0.3, 1]} />
    </group>
  );
};