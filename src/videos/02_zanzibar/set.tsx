// Anglo-Zanzibar War set: Stone Town street, palace, harbor, warships
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {Warship} from './warship';
import {PalaceFacade} from './palace';
import {WhiteFlag} from './whiteFlag';
import {DiplomaticPouch} from './pouch';
import {Artillery} from './artillery';
import {RoofCollapse} from './roofCollapse';
import {FallingSpar} from './fallingSpar';
import {BodySilhouettes} from './bodySilhouettes';
import {ShellBurst} from './shellBurst';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '/02_zanzibar/voice.wav', bed: null};
export const useSetData = () => ({});

// Sound effects timing (frame numbers)
export const SFX_TIMING = {
  chainRattle: 120,      // sultan_dies: chain on doors
  cannonFire: 480,       // bombardment: cannon fire
  explosion: 500,        // artillery_destroyed: explosions
  yachtSinking: 560,     // yacht_sinks: yacht sinking
  pouchSeal: 650,        // diplomatic_pouch: pouch seal
  flagFlutter: 720,      // white_flag: white flag
} as const;

type P = {f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// Street Town adapted for Stone Town (Zanzibar)
const StoneTown: React.FC<{tod?: Tod; f: number; st: Stage}> = ({tod = 'day', f, st}) => {
  const things = st.things;
  return (
    <>
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {/* Palace facade */}
      <PalaceFacade f={f} things={things} />
      {/* German Consulate is part of the town row */}
      {/* Harbor warships */}
      {things.shells?.show && <ShellBurst f={f} shells={things.shells} />}
      {st.cars
        .filter(c => c.p[2] < -10) // harbor ships
        .map((c, i) => <Warship key={i} c={c} f={f} />)}
      {/* Royal yacht Glasgow */}
      {st.cars
        .filter(c => c.p[2] >= -10 && c.p[2] < 0 && c.p[0] > 5)
        .map((c, i) => <Warship key={'glasgow-' + i} c={c} f={f} isYacht={true} />)}
      {/* Background street cars */}
      {st.cars
        .filter(c => c.p[2] > 0)
        .map((c, i) => <Car key={'street-' + i} c={c} />)}
      {/* White flag on palace */}
      {things.whiteFlag?.show && <WhiteFlag f={f} pos={things.whiteFlag.at} />}
      {/* Diplomatic pouch */}
      {things.pouch?.show && <DiplomaticPouch f={f} pos={things.pouch.at} />}
      {/* Artillery on palace roof */}
      {things.artillery?.show && <Artillery f={f} destroyed={things.artillery.destroyed} />}
      {/* Roof collapse */}
      {things.roof?.show && <RoofCollapse f={f} collapsing={things.roof.collapsing} />}
      {/* Falling spar */}
      {things.spar?.show && <FallingSpar f={f} falling={things.spar.falling} />}
      {/* Body silhouettes */}
      {things.bodies?.show && <BodySilhouettes f={f} count={things.bodies.count} />}
      {/* Chain on palace doors */}
      {things.chain?.show && <PalaceChain f={f} />}
    </>
  );
};

export const SetBefore: React.FC<P> = ({f, st, cam, vel, tod}) => (
  <StoneTown tod={tod} f={f} st={st} />
);

export const SetAfter: React.FC<P> = () => null;

// Palace chain on doors
const PalaceChain: React.FC<{f: number}> = ({f}) => {
  const show = f > 111; // sultan_dies beat
  if (!show) return null;
  const progress = Math.min(1, (f - 111) / 30);
  return (
    <group position={[0, 1.5, 7.4]}>
      {[0, 1, 2].map(i => (
        <group key={i} position={[-1.2 + i * 1.2, 0, 0]}>
          <mesh geometry={new THREE.CylinderGeometry(0.03, 0.03, 1.5 * progress, 8)} material={new THREE.MeshToonMaterial({color: '#241726'})} position={[0, -0.75 * progress, 0.1]} rotation={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
    </group>
  );
};