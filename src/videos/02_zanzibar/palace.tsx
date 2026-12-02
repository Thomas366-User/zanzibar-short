// Palace facade component for Stone Town
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// Palace wall texture - coral stone / white plaster
const palaceWallTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 512, 512);
  // Coral stone blocks
  g.fillStyle = '#e8d8c0';
  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 48) {
      const ox = (y / 32) % 2 === 0 ? 0 : 24;
      g.fillRect(x + ox, y, 46, 30);
      g.strokeStyle = '#d0c0a8'; g.lineWidth = 1; g.strokeRect(x + ox + 1, y + 1, 44, 28);
    }
  }
  // Arched windows/doors
  g.fillStyle = '#2a2430';
  for (let x = 32; x < 480; x += 64) {
    for (let y = 64; y < 400; y += 96) {
      g.beginPath(); g.roundRect(x, y, 40, 56, 20); g.fill();
      // Window frame
      g.strokeStyle = '#b8864e'; g.lineWidth = 3; g.stroke();
    }
  }
  return tex(c);
};

// Carved wooden door texture
const palaceDoorTex = () => {
  const c = cv(256, 512), g = c.getContext('2d')!;
  g.fillStyle = '#4a2418'; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = '#241726'; g.lineWidth = 4; g.strokeRect(8, 8, 240, 496);
  // Carving panels
  g.strokeStyle = '#3a1a12'; g.lineWidth = 2;
  for (let y = 50; y < 480; y += 90) {
    g.beginPath(); g.roundRect(20, y, 216, 70, 10); g.stroke();
    // Inner pattern
    g.beginPath(); g.moveTo(30, y + 10); g.lineTo(226, y + 10); g.stroke();
    g.beginPath(); g.moveTo(30, y + 60); g.lineTo(226, y + 60); g.stroke();
  }
  // Arch top
  g.beginPath(); g.arc(128, 20, 100, Math.PI, 0); g.lineTo(228, 20); g.strokeStyle = '#b8864e'; g.lineWidth = 8; g.stroke();
  return tex(c);
};

// Crenellation texture
const crenellationTex = () => {
  const c = cv(512, 128), g = c.getContext('2d')!;
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#e8d8c0';
  for (let x = 0; x < 512; x += 40) {
    if (Math.floor(x / 40) % 2 === 0) {
      g.fillRect(x, 0, 32, 100);
      g.strokeStyle = '#d0c0a8'; g.lineWidth = 1; g.strokeRect(x + 1, 1, 30, 98);
    }
  }
  return tex(c);
};

const box = new THREE.BoxGeometry(1, 1, 1);
const plane = new THREE.PlaneGeometry(1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 12);

export interface PalaceFacadeProps {
  f: number;
  things: any;
}

export const PalaceFacade: React.FC<PalaceFacadeProps> = ({f, things}) => {
  const mats = useMemo(() => ({
    wall: toon({map: palaceWallTex(), vertexColors: true}),
    door: toon({map: palaceDoorTex(), vertexColors: true}),
    crenellation: toon({map: crenellationTex(), vertexColors: true}),
    roof: toon({color: '#7a3b22'}),
    flagpole: toon({color: '#2e2a33'}),
    flag: toon({color: '#c8432a'}),
    window: new THREE.MeshBasicMaterial({color: '#2a2430', side: THREE.DoubleSide}),
  }), []);

  const width = 20;
  const height = 12;
  const depth = 6;
  const baseZ = 7.4;

  return (
    <group position={[0, 0, baseZ]}>
      {/* Main building - double width, 3 floors */}
      <mesh geometry={box} material={mats.wall} position={[0, height / 2, -depth / 2]} scale={[width, height, depth]} castShadow receiveShadow />

      {/* Front facade details */}
      <mesh geometry={box} material={mats.wall} position={[0, height / 2, -depth / 2 + 0.05]} scale={[width - 0.5, height - 0.5, 0.1]} />

      {/* Grand doors - center */}
      <mesh geometry={plane} material={mats.door} position={[0, height * 0.3, -depth / 2 + 0.06]} scale={[4, height * 0.6, 1]} rotation={[0, Math.PI, 0]} />

      {/* Side doors */}
      {[-1, 1].map(side => (
        <mesh key={side} geometry={plane} material={mats.door} position={[side * 7, height * 0.25, -depth / 2 + 0.06]} scale={[2.5, height * 0.5, 1]} rotation={[0, Math.PI, 0]} />
      ))}

      {/* Arched windows - 3 floors */}
      {[-7, -3, 0, 3, 7].map(x =>
        [1.5, 5.5, 9.5].map((y, floor) => (
          <mesh key={`${x}-${y}`} geometry={plane} material={mats.window} position={[x, y, -depth / 2 + 0.04]} scale={[2, 3, 1]} rotation={[0, Math.PI, 0]} />
        ))
      )}

      {/* Crenellated roofline */}
      <mesh geometry={box} material={mats.crenellation} position={[0, height + 0.5, -depth / 2]} scale={[width, 1, depth * 1.1]} />

      {/* Roof */}
      <mesh geometry={box} material={mats.roof} position={[0, height + 1.5, -depth / 2]} scale={[width + 1, 2, depth + 1]} />

      {/* Flagpole */}
      <mesh geometry={cyl} material={mats.flagpole} position={[0, height + 4, -depth / 2 + 1]} scale={[0.08, 5, 0.08]} castShadow />

      {/* Sultan's flag */}
      <mesh geometry={plane} material={mats.flag} position={[0, height + 6, -depth / 2 + 1.5]} scale={[2, 1.5, 1]} rotation={[0, Math.PI / 2, 0]} />

      {/* Minaret towers on corners */}
      {[-1, 1].map(side => (
        <group key={side} position={[side * (width / 2 + 1), 0, -depth / 2]}>
          <mesh geometry={cyl} material={mats.wall} position={[0, height + 3, 0]} scale={[1.5, 6, 1.5]} castShadow />
          <mesh geometry={cyl} material={mats.roof} position={[0, height + 7, 0]} scale={[1.8, 2, 1.8]} />
          <mesh geometry={plane} material={mats.flag} position={[0, height + 9, 2]} scale={[1.5, 1, 1]} rotation={[0, Math.PI / 2, 0]} />
        </group>
      ))}
    </group>
  );
};