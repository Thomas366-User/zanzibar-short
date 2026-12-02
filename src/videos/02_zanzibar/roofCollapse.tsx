// Roof collapse effect
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);

export interface RoofCollapseProps {
  f: number;
  collapsing: boolean;
}

export const RoofCollapse: React.FC<RoofCollapseProps> = ({f, collapsing}) => {
  const mats = useMemo(() => ({
    debris: toon({color: '#7a3b22'}),
    dust: toon({color: '#d8c8b8'}),
  }), []);

  if (!collapsing) return null;

  const progress = Math.min(1, (f % 30) / 30);
  const pieces = 20;

  return (
    <group position={[0, 14, 7.4]}>
      {Array.from({length: pieces}).map((_, i) => {
        const angle = (i / pieces) * Math.PI * 2;
        const radius = 2 + i % 3;
        const fall = progress * 8;
        const spread = progress * radius;
        return (
          <group key={i} position={[Math.cos(angle) * spread, 2 - fall, Math.sin(angle) * spread]} rotation={[progress * 4, progress * 3, progress * 2]}>
            <mesh geometry={box} material={i % 4 === 0 ? mats.dust : mats.debris} scale={[0.5 + (i % 3) * 0.3, 0.3 + (i % 2) * 0.4, 0.5 + (i % 3) * 0.3]} />
          </group>
        );
      })}
    </group>
  );
};