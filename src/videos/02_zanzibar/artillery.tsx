// Artillery pieces on palace roof
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const INK = '#241726';

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const taper = new THREE.CylinderGeometry(0.5, 1, 1, 16);

export interface ArtilleryProps {
  f: number;
  destroyed?: boolean;
}

export const Artillery: React.FC<ArtilleryProps> = ({f, destroyed = false}) => {
  const mats = useMemo(() => ({
    gun: toon({color: '#2e2a33'}),
    carriage: toon({color: '#4a2418'}),
    wheel: toon({color: '#26222a'}),
    debris: toon({color: '#3a2a22'}),
  }), []);

  if (destroyed) {
    // Scattered debris
    return (
      <group position={[0, 0, 0]}>
        {[-4, -2, 0, 2, 4].map((x, i) => (
          <group key={i} position={[x, 0.3, 7.4]}>
            <mesh geometry={box} material={mats.debris} scale={[1, 0.5, 1.5]} rotation={[Math.random() * 0.5, 0, Math.random() * 0.5]} />
            <mesh geometry={cyl} material={mats.wheel} position={[0.8, 0.3, 0.6]} rotation={[Math.PI / 2, 0, 0]} scale={[0.4, 0.15, 0.4]} />
            <mesh geometry={cyl} material={mats.wheel} position={[-0.8, 0.3, 0.6]} rotation={[Math.PI / 2, 0, 0]} scale={[0.4, 0.15, 0.4]} />
          </group>
        ))}
      </group>
    );
  }

  // 4 artillery pieces on palace roof
  return (
    <group position={[0, 13, 7.4]}>
      {[-6, -2, 2, 6].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          {/* Carriage */}
          <mesh geometry={box} material={mats.carriage} position={[0, 0.5, 0]} scale={[1.2, 1, 1.5]} />
          {/* Wheels */}
          <mesh geometry={cyl} material={mats.wheel} position={[0.7, 0.3, 0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} />
          <mesh geometry={cyl} material={mats.wheel} position={[-0.7, 0.3, 0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} />
          <mesh geometry={cyl} material={mats.wheel} position={[0.7, 0.3, -0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} />
          <mesh geometry={cyl} material={mats.wheel} position={[-0.7, 0.3, -0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} />
          {/* Gun barrel */}
          <mesh geometry={taper} material={mats.gun} position={[0, 1.2, 0]} scale={[0.2, 2.5, 0.2]} rotation={[-Math.PI / 6, 0, 0]} />
          {/* Gun breech */}
          <mesh geometry={cyl} material={mats.gun} position={[0, 0.9, 0]} scale={[0.3, 0.4, 0.3]} />
        </group>
      ))}
    </group>
  );
};