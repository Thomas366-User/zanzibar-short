// Body silhouettes for the 500 casualties
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const plane = new THREE.PlaneGeometry(1, 1);
const box = new THREE.BoxGeometry(1, 1, 1);

export interface BodySilhouettesProps {
  f: number;
  count: number;
}

export const BodySilhouettes: React.FC<BodySilhouettesProps> = ({f, count}) => {
  const mats = useMemo(() => ({
    body: toon({color: '#1a1214'}),
    shadow: toon({color: '#0a0806'}),
  }), []);

  // Generate deterministic positions for bodies
  const positions = useMemo(() => {
    const pos: [number, number, number][] = [];
    const hash = (n: number) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < Math.min(count, 100); i++) { // Limit to 100 for performance
      const row = Math.floor(i / 10);
      const col = i % 10;
      const x = -8 + col * 1.6 + hash(i * 3) * 0.5;
      const z = 5 + row * 1.2 + hash(i * 5) * 0.3;
      const rotation = hash(i * 7) * Math.PI * 0.5;
      pos.push([x, 0.1, z, rotation]);
    }
    return pos;
  }, [count]);

  return (
    <group position={[0, 0, 0]}>
      {positions.map(([x, y, z, rot], i) => (
        <group key={i} position={[x, y, z]} rotation={[0, rot, 0]}>
          <mesh geometry={plane} material={mats.shadow} position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.8, 1.8, 1]} opacity={0.3} />
          <mesh geometry={plane} material={mats.body} position={[0, 0.9, 0]} rotation={[0, 0, 0]} scale={[0.6, 1.6, 0.1]} />
        </group>
      ))}
    </group>
  );
};