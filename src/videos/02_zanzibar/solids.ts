// Anglo-Zanzibar War solids for the checkers + gate waivers
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];

// Palace solids
const palaceSolids: Box[] = [
  // Main building
  [ -10, 10, 0, 12, -10, 7.4, 'palace_main'],
  // Minaret towers
  [ -12, -10, 0, 18, 6.5, 7.4, 'palace_minaret_L'],
  [ 10, 12, 0, 18, 6.5, 7.4, 'palace_minaret_R'],
  // Flagpole
  [ -0.1, 0.1, 0, 18, 7.4, 8.4, 'palace_flagpole'],
];

// German consulate (part of town row)
const consulateSolids: Box[] = [
  [ -9, -7, 0, 6, 6, 7.4, 'consulate'],
];

// Warship solids (5 ships in harbor)
const fleetSolids: Box[] = [
  [ -8, -4, 0, 4, -22, -18, 'ship_philomel'],
  [ -4, 0, 0, 4, -22, -18, 'ship_thrush'],
  [ 0, 4, 0, 4, -22, -18, 'ship_sparrow'],
  [ 4, 8, 0, 4, -22, -18, 'ship_racoon'],
  [ 8, 12, 0, 4, -22, -18, 'ship_stgeorge'],
];

// Royal yacht Glasgow
const yachtSolids: Box[] = [
  [ 6, 10, 0, 2.5, -18, -12, 'yacht_glasgow'],
];

// Artillery on palace roof
const artillerySolids: Box[] = [
  [ -7, -5, 12, 14, 6, 8, 'artillery_1'],
  [ -3, -1, 12, 14, 6, 8, 'artillery_2'],
  [ 1, 3, 12, 14, 6, 8, 'artillery_3'],
  [ 5, 7, 12, 14, 6, 8, 'artillery_4'],
];

export const SOLIDS: Box[] = [
  ...townSolids(),
  ...palaceSolids,
  ...consulateSolids,
  ...fleetSolids,
  ...yachtSolids,
  ...artillerySolids,
];

// Logic solids: only low obstacles characters can interact with
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far') && !b[6].startsWith('ship') && !b[6].startsWith('yacht') && !b[6].startsWith('palace_minaret') && !b[6].startsWith('palace_flagpole') && !b[6].startsWith('artillery'));

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'palace_main', kind: 'FGBLOCK', why: 'Palace is background architecture, characters stand in front'},
  {key: 'palace_minaret_L', kind: 'FGBLOCK', why: 'Minaret is distant background'},
  {key: 'palace_minaret_R', kind: 'FGBLOCK', why: 'Minaret is distant background'},
  {key: 'palace_flagpole', kind: 'FGBLOCK', why: 'Flagpole is thin background element'},
  {key: 'consulate', kind: 'FGBLOCK', why: 'Consulate is background building'},
  {key: 'ship_philomel', kind: 'FGBLOCK', why: 'Ships are in harbor far from characters'},
  {key: 'ship_thrush', kind: 'FGBLOCK', why: 'Ships are in harbor far from characters'},
  {key: 'ship_sparrow', kind: 'FGBLOCK', why: 'Ships are in harbor far from characters'},
  {key: 'ship_racoon', kind: 'FGBLOCK', why: 'Ships are in harbor far from characters'},
  {key: 'ship_stgeorge', kind: 'FGBLOCK', why: 'Ships are in harbor far from characters'},
  {key: 'yacht_glasgow', kind: 'FGBLOCK', why: 'Yacht is in harbor far from characters'},
  {key: 'artillery_1', kind: 'FGBLOCK', why: 'Artillery on roof, not on ground plane'},
  {key: 'artillery_2', kind: 'FGBLOCK', why: 'Artillery on roof, not on ground plane'},
  {key: 'artillery_3', kind: 'FGBLOCK', why: 'Artillery on roof, not on ground plane'},
  {key: 'artillery_4', kind: 'FGBLOCK', why: 'Artillery on roof, not on ground plane'},
];