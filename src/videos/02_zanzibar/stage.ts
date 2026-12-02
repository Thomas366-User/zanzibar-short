// Anglo-Zanzibar War staging: who / what is where per frame
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

// Palace position (center of the street facade)
const PALACE_X = 0, PALACE_Z = 7.4;
// Consulate position (left side of street)
const CONSULATE_X = -8, CONSULATE_Z = 7.4;
// Harbor / ships (far end of street)
const HARBOR_Z = -20;
// British fleet positions
const FLEET_POS: [number, number][] = [[-6, HARBOR_Z], [-2, HARBOR_Z], [2, HARBOR_Z], [6, HARBOR_Z], [10, HARBOR_Z]];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};

  // Always present: street cars (background traffic)
  K.push(
    {p: [12, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-12, 0, 9.45], ry: Math.PI, col: '#a8443a'},
    {p: [16, 0, 15], ry: Math.PI, col: '#3f8a86'},
    {p: [-16, 0, 15], ry: Math.PI, col: '#7a3b22'}
  );

  switch (s.name) {
    // HOOK: Wide street view, palace dominant, push in on "38 minutes"
    case 'hook': {
      // Khalid on palace balcony
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], ...seq(lf, [[0, 'idle', 'proud'], [30, 'present', 'proud']]), gaze: 'cam'});
      // British consul on street
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], ...seq(lf, [[0, 'idle', 'neutral'], [60, 'point', 'worried']]), gaze: [PALACE_X, 0, PALACE_Z + 1.5]});
      // Admiral Rawson near consul
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], act: 'idle', expr: 'neutral', gaze: [PALACE_X, 0, PALACE_Z + 1.5]});
      // Crowd on street
      P.push({who: 'man', p: [-7, 0, PALACE_Z + 4], act: 'idle', expr: 'worried'});
      P.push({who: 'mechanic', p: [-4, 0, PALACE_Z + 4.5], act: 'idle', expr: 'surprised'});
      P.push({who: 'rancher', p: [3, 0, PALACE_Z + 4], act: 'idle', expr: 'smirk'});
      P.push({who: 'youngman', p: [5, 0, PALACE_Z + 3.5], act: 'idle', expr: 'happy'});
      P.push({who: 'kid', p: [6, 0, PALACE_Z + 5], act: 'idle', expr: 'shock', scale: 0.65});
      P.push({who: 'paperboy', p: [8, 0, PALACE_Z + 4.5], act: 'idle', expr: 'shock', scale: 0.65});
      break;
    }

    // SULTAN DIES / KHALID ENTERS: Palace doors chain shut
    case 'sultan_dies': {
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], ...seq(lf, [[0, 'idle', 'proud'], [60, 'cross', 'smug']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], ...seq(lf, [[0, 'idle', 'neutral'], [90, 'point', 'angry']]), gaze: [PALACE_X, 0, PALACE_Z + 1.5]});
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], act: 'idle', expr: 'neutral'});
      // Chain appearing on doors (extra prop)
      things.chain = {show: lf > 45};
      break;
    }

    // ULTIMATUM: Consul delivers ultimatum, street clock shows 9 AM
    case 'ultimatum': {
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], ...seq(lf, [[0, 'talk', 'worried'], [120, 'point', 'angry']]), gaze: 'cam'});
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], act: 'idle', expr: 'neutral', gaze: [-3, 0, PALACE_Z + 3]});
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], act: 'idle', expr: 'smug', gaze: [-3, 0, PALACE_Z + 3]});
      things.clockTime = 9;
      break;
    }

    // KHALID REFUSES: Khalid says no, chains doors, marshals defenders
    case 'khalid_refuses': {
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], ...seq(lf, [[0, 'cross', 'smug'], [60, 'proud', 'proud']]), gaze: 'cam'});
      // Defenders appearing on palace roof/balcony
      P.push({who: 'man', p: [-4, 0, PALACE_Z + 1], ...seq(lf, [[0, 'idle', 'angry'], [90, 'flex', 'rage']])});
      P.push({who: 'mechanic', p: [-2, 0, PALACE_Z + 1], ...seq(lf, [[0, 'idle', 'angry'], [90, 'flex', 'rage']])});
      P.push({who: 'rancher', p: [2, 0, PALACE_Z + 1], ...seq(lf, [[0, 'idle', 'angry'], [90, 'flex', 'rage']])});
      P.push({who: 'youngman', p: [4, 0, PALACE_Z + 1], ...seq(lf, [[0, 'idle', 'angry'], [90, 'flex', 'rage']])});
      // Royal yacht Glasgow in harbor
      K.push({p: [8, 0, HARBOR_Z + 5], ry: -Math.PI / 2, col: '#8a4a3a'});
      things.chain = {show: true};
      things.artillery = {show: true, count: 4};
      break;
    }

    // BRITISH LAUGH: Consul and admiral laugh at the yacht
    case 'british_laugh': {
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], ...seq(lf, [[0, 'laugh', 'happy'], [90, 'idle', 'smirk']]), gaze: [8, 0, HARBOR_Z + 5]});
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], ...seq(lf, [[0, 'laugh', 'grin'], [90, 'idle', 'smug']]), gaze: [8, 0, HARBOR_Z + 5]});
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], act: 'idle', expr: 'smug'});
      break;
    }

    // WARSHIPS: Fleet appears in harbor
    case 'warships': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], ...seq(lf, [[0, 'lookSide', 'surprised'], [60, 'point', 'shock']]), gaze: [0, 0, HARBOR_Z]});
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], act: 'idle', expr: 'shock', gaze: [0, 0, HARBOR_Z]});
      break;
    }

    // BOMBARDMENT: Ships open fire
    case 'bombardment': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.shells = {show: true, from: 'fleet', to: 'palace'};
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], ...seq(lf, [[0, 'point', 'shock'], [60, 'idle', 'worried']]), gaze: [PALACE_X, 0, PALACE_Z + 1.5]});
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], ...seq(lf, [[0, 'idle', 'smug'], [30, 'shock', 'shock']])});
      break;
    }

    // ARTILLERY DESTROYED: Palace guns destroyed in 2 minutes
    case 'artillery_destroyed': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.artillery = {show: false, destroyed: true};
      things.explosions = {show: true, at: 'palace'};
      P.push({who: 'man', p: [-4, 0, PALACE_Z + 1], ...seq(lf, [[0, 'flex', 'rage'], [30, 'slump', 'shock']])});
      P.push({who: 'mechanic', p: [-2, 0, PALACE_Z + 1], ...seq(lf, [[0, 'flex', 'rage'], [30, 'slump', 'shock']])});
      P.push({who: 'rancher', p: [2, 0, PALACE_Z + 1], ...seq(lf, [[0, 'flex', 'rage'], [30, 'slump', 'shock']])});
      P.push({who: 'youngman', p: [4, 0, PALACE_Z + 1], ...seq(lf, [[0, 'flex', 'rage'], [30, 'slump', 'shock']])});
      break;
    }

    // ROOF COLLAPSES: 3 minutes
    case 'roof_collapses': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.roof = {show: true, collapsing: lf < 90};
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], ...seq(lf, [[0, 'shock', 'shock'], [60, 'slump', 'worried']])});
      break;
    }

    // YACHT SINKS: 4 minutes, Glasgow sinks
    case 'yacht_sinks': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      K.push({p: [8, 0, HARBOR_Z + 5], ry: -Math.PI / 2, col: '#8a4a3a', sinking: true, sinkProgress: cl(lf / 90)});
      P.push({who: 'banker', p: [PALACE_X, 0, PALACE_Z + 1.5], act: 'slump', expr: 'worried'});
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], act: 'idle', expr: 'smug'});
      break;
    }

    // KHALID FLEES: Runs to German consulate
    case 'khalid_flees': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      // Khalid running from palace to consulate
      const runProgress = cl(lf / 120);
      const kx = lerp(PALACE_X, CONSULATE_X, runProgress);
      const kz = lerp(PALACE_Z + 1.5, CONSULATE_Z + 2, runProgress);
      P.push({who: 'banker', p: [kx, 0, kz], ...seq(lf, [[0, 'tiredWalk', 'worried'], [120, 'slump', 'tired']]), pace: 2, gaze: [CONSULATE_X, 0, CONSULATE_Z + 2]});
      // German consul waiting
      P.push({who: 'oldman', p: [CONSULATE_X, 0, CONSULATE_Z + 1], ...seq(lf, [[0, 'idle', 'neutral'], [90, 'wave', 'happy']]), gaze: [kx, 0, kz]});
      break;
    }

    // DIPLOMATIC POUCH: Khalid smuggled out
    case 'diplomatic_pouch': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      P.push({who: 'oldman', p: [CONSULATE_X, 0, CONSULATE_Z + 1], ...seq(lf, [[0, 'present', 'proud'], [60, 'idle', 'smug']]), gaze: [CONSULATE_X, 0, CONSULATE_Z]});
      things.pouch = {show: true, at: [CONSULATE_X, 0.5, CONSULATE_Z]};
      break;
    }

    // WHITE FLAG: 9:40 AM, surrender
    case 'white_flag': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.whiteFlag = {show: true, at: [PALACE_X, 3, PALACE_Z + 1]};
      things.clockTime = 9.67; // 9:40
      P.push({who: 'cop', p: [-5, 0, PALACE_Z + 2.5], act: 'idle', expr: 'proud'});
      P.push({who: 'shopper2', p: [-3, 0, PALACE_Z + 3], act: 'idle', expr: 'proud'});
      break;
    }

    // WAR OVER: 38 minutes
    case 'war_over': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.whiteFlag = {show: true, at: [PALACE_X, 3, PALACE_Z + 1]};
      break;
    }

    // CASUALTIES: 500 dead, 1 injured
    case 'casualties': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.whiteFlag = {show: true, at: [PALACE_X, 3, PALACE_Z + 1]};
      // Fallen bodies suggested (silhouettes)
      things.bodies = {show: true, count: 500};
      // One British sailor injured by spar
      P.push({who: 'youngman', p: [-2, 0, HARBOR_Z + 2], ...seq(lf, [[0, 'slump', 'worried'], [60, 'idle', 'tired']]), expr: 'worried'});
      things.spar = {show: true, falling: lf < 30};
      break;
    }

    // ENDING: Punchline - diplomatic pouch callback
    case 'ending': {
      FLEET_POS.forEach(([x, z], i) => {
        K.push({p: [x, 0, z], ry: -Math.PI / 2, col: ['#2f4f6a', '#3f8a86', '#a8443a', '#7a3b22', '#2a5f9a'][i]});
      });
      things.pouch = {show: true, at: [CONSULATE_X, 0.5, CONSULATE_Z]};
      P.push({who: 'oldman', p: [CONSULATE_X, 0, CONSULATE_Z + 1], act: 'idle', expr: 'smug', gaze: 'cam'});
      P.push({who: 'banker', p: [CONSULATE_X, 0.5, CONSULATE_Z], act: 'slump', expr: 'tired', scale: 0.5}); // inside pouch
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

// Helpers
function cl(x: number, a = 0, b = 1) { return Math.min(b, Math.max(a, x)); }
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }