// Warship component for the British fleet
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// Ship hull texture
const hullTex = (col: string) => {
  const c = cv(512, 256), g = c.getContext('2d')!;
  g.fillStyle = col; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#241726'; g.lineWidth = 4; g.strokeRect(8, 8, 496, 240);
  // Planking lines
  g.strokeStyle = '#1a1214'; g.lineWidth = 1;
  for (let y = 20; y < 240; y += 12) { g.beginPath(); g.moveTo(8, y); g.lineTo(504, y); g.stroke(); }
  // Portholes
  g.fillStyle = '#8a8a82';
  for (let x = 50; x < 470; x += 60) { for (let y = 60; y < 180; y += 40) { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); } }
  return tex(c);
};

// Funnel texture
const funnelTex = (col: string) => {
  const c = cv(128, 128), g = c.getContext('2d')!;
  g.fillStyle = col; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#241726'; g.lineWidth = 3; g.strokeRect(4, 4, 120, 120);
  // Bands
  g.fillStyle = '#1a1214'; g.fillRect(10, 30, 108, 4); g.fillRect(10, 60, 108, 4); g.fillRect(10, 90, 108, 4);
  return tex(c);
};

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const taper = new THREE.CylinderGeometry(0.5, 1, 1, 16);
const plane = new THREE.PlaneGeometry(1, 1);

export interface WarshipProps {
  c: {p: [number, number, number]; ry?: number; col?: string; spin?: number; isYacht?: boolean};
  f: number;
  isYacht?: boolean;
}

export const Warship: React.FC<WarshipProps> = ({c, f, isYacht = false}) => {
  const hullColor = c.col ?? '#2f4f6a';
  const mats = useMemo(() => ({
    hull: toon({map: hullTex(hullColor), vertexColors: true}),
    deck: toon({color: '#7a5a3a'}),
    superstructure: toon({color: '#3a4a5a'}),
    funnel: toon({map: funnelTex('#b8864e'), vertexColors: true}),
    gun: toon({color: '#2e2a33'}),
    mast: toon({color: '#2e2a33'}),
    flag: toon({color: '#c8432a'}),
    whiteFlag: toon({color: '#fdf9f6'}),
    water: new THREE.MeshBasicMaterial({color: '#3f8a86', transparent: true, opacity: 0.8}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.2, depthWrite: false}),
  }), [hullColor]);

  const len = isYacht ? 8 : 18;
  const beam = isYacht ? 2.5 : 4;
  const draft = isYacht ? 1 : 2.5;
  const sinking = c.sinking ?? false;
  const sinkProgress = c.sinkProgress ?? 0;

  return (
    <group position={c.p} rotation={[0, c.ry ?? -Math.PI / 2, sinking ? -sinkProgress * 0.5 : 0]} scale={[1, 1 - sinkProgress * 0.3, 1]}>
      <mesh geometry={plane} material={mats.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02 - sinkProgress * 0.5, 0]} scale={[len * 1.2, beam * 1.5, 1]} />
      {/* Hull */}
      <mesh geometry={box} material={mats.hull} position={[0, draft / 2 - sinkProgress * 1.5, 0]} scale={[len, draft, beam]} castShadow receiveShadow />
      {/* Deck */}
      <mesh geometry={box} material={mats.deck} position={[0, draft + 0.15 - sinkProgress * 1.5, 0]} scale={[len, 0.3, beam * 0.9]} />
      {/* Superstructure - bridge */}
      <mesh geometry={box} material={mats.superstructure} position={[-len * 0.15, draft + 0.8 - sinkProgress * 1.5, 0]} scale={[len * 0.4, 1.5, beam * 0.7]} />
      {/* Funnel */}
      {[-0.3, 0, 0.3].map((x, i) => (
        <mesh key={i} geometry={taper} material={mats.funnel} position={[x * len * 0.2, draft + 2.5 - sinkProgress * 1.5, 0]} scale={[0.5, 1.8, 0.5]} castShadow />
      ))}
      {/* Guns on deck */}
      {[-len * 0.35, -len * 0.1, len * 0.1, len * 0.35].map((x, i) => (
        <group key={i} position={[x, draft + 1.2 - sinkProgress * 1.5, 0]}>
          <mesh geometry={cyl} material={mats.gun} scale={[0.15, 1.2, 0.15]} castShadow />
          <mesh geometry={taper} material={mats.gun} position={[0, 1.0, 0]} scale={[0.25, 0.5, 0.25]} />
        </group>
      ))}
      {/* Masts */}
      {[-len * 0.4, len * 0.4].map((x, i) => (
        <mesh key={i} geometry={cyl} material={mats.mast} position={[x, draft + 3 - sinkProgress * 1.5, 0]} scale={[0.08, 4, 0.08]} />
      ))}
      {/* Flag on aft mast */}
      <mesh geometry={plane} material={isYacht ? mats.whiteFlag : mats.flag} position={[len * 0.4, draft + 4.5 - sinkProgress * 1.5, 0]} scale={[1.5, 1, 1]} rotation={[0, Math.PI / 2, 0]} />
      {/* Yacht name "GLASGOW" */}
      {isYacht && <mesh geometry={plane} material={toon({color: '#f2e3c0'})} position={[-len * 0.3, draft + 1, beam * 0.6]} scale={[len * 0.5, 0.4, 1]} rotation={[0, Math.PI / 2, 0]} />}
    </group>
  );
};