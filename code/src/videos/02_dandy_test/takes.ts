// TEMPLATE camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'front', why: 'host, front view, mid shot', keys: [K(R.front, 'dandy', 'MS', 0, 3, 40, {})]},
  {name: 'side', why: 'host, profile, mid shot', keys: [K(R.side, 'dandy', 'MS', 0, 3, 40, {})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
