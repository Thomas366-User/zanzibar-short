// Falling spar that injures the one British sailor
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 12);

export interface FallingSparProps {
  f: number;
  falling: boolean;
}

export const FallingSpar: React.FC<FallingSparProps> = ({f, falling}) => {
  const mats = useMemo(() => ({
    wood: toon({color: '#4a2418'}),
    metal: toon({color: '#2e2a33'}),
  }), []);

  if (!falling) return null;

  const progress = Math.min(1, (f % 30) / 30);
  const fallDistance = progress * 10;
  const rotation = progress * 4;

  return (
    <group position={[-2, 15 - fallDistance, -12]} rotation={[rotation, 0, rotation * 0.5]}>
      <mesh geometry={box} material={mats.wood} scale={[0.3, 6, 0.3]} castShadow />
      <mesh geometry={cyl} material={mats.metal} position={[0, -3.2, 0]} scale={[0.4, 0.2, 0.4]} />
    </group>
  );
};