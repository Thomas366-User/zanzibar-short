// Shell burst effects during bombardment
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';

const toon = lookToon;
const sph = new THREE.SphereGeometry(1, 12, 8);
const plane = new THREE.PlaneGeometry(1, 1);

export interface ShellBurstProps {
  f: number;
  shells: {show: boolean; from: string; to: string};
}

export const ShellBurst: React.FC<ShellBurstProps> = ({f, shells}) => {
  const mats = useMemo(() => ({
    explosion: toon({color: '#f2992a'}),
    smoke: toon({color: '#5a5a5a'}),
    flash: toon({color: '#fff3a8'}),
  }), []);

  if (!shells.show) return null;

  // 5 shells bursting in sequence
  const bursts = [
    {t: 0, x: -2, z: 7.4},
    {t: 6, x: 0, z: 7.4},
    {t: 12, x: 2, z: 7.4},
    {t: 18, x: -4, z: 7.4},
    {t: 24, x: 4, z: 7.4},
  ];

  return (
    <group position={[0, 0, 0]}>
      {bursts.map((b, i) => {
        const lf = f - (i * 6);
        if (lf < 0 || lf > 20) return null;
        const progress = lf / 20;
        const size = 0.5 + progress * 3;
        const opacity = 1 - progress;
        return (
          <group key={i} position={[b.x, 4, b.z]}>
            {/* Flash */}
            <mesh geometry={sph} material={mats.flash} scale={[size * 0.8, size * 0.8, size * 0.8]} opacity={opacity * 0.8} />
            {/* Fireball */}
            <mesh geometry={sph} material={mats.explosion} scale={[size, size, size]} opacity={opacity} />
            {/* Smoke */}
            <mesh geometry={sph} material={mats.smoke} position={[0, progress * 2, 0]} scale={[size * 1.5, size * 1.5, size * 1.5]} opacity={opacity * 0.5} />
            {/* Debris */}
            {[0, 1, 2].map(j => (
              <mesh key={j} geometry={plane} material={mats.smoke} position={[
                (Math.sin(f + j) * progress * 2),
                progress * 3,
                (Math.cos(f + j) * progress * 2)
              ]} rotation={[-Math.PI / 2, 0, f + j]} scale={[size * 0.5, size * 0.5, 1]} opacity={opacity * 0.4} />
            ))}
          </group>
        );
      })}
    </group>
  );
};