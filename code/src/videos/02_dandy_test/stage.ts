// TEST staging for the HOST character 'dandy': shot 'front' (3/4-ish, smug, looks at the camera) and shot 'side' (profile).
// Render: VIDEO=02_dandy_test (see references/09_WIDE_16x9.md for the 16:9 switch).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'front': P.push({who: 'dandy', p: [0, 0, 7.5], act: 'idle', expr: 'smug', gaze: 'cam', view: 'front'}); break;
    case 'side': P.push({who: 'dandy', p: [0, 0, 7.5], act: 'idle', expr: 'neutral', view: 'side', dir: 1}); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
