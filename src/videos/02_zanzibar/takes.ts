// Anglo-Zanzibar War camera takes: full sequence
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  // HOOK: Wide street → fast push-in on "38 minutes"
  {name: 'hook', why: 'wide Stone Town street, palace dominant, fast push-in on 38 minutes', keys: [
    K(R.hook, ['banker', 'shopper2', 'cop', 'man', 'mechanic', 'rancher', 'youngman', 'kid', 'paperboy'], 'FS', 0, 8, 38, {push: 1.0}),
    K(T('hook', '38'), 'banker', 'MS', 5, 4, 35, {move: 'push', lead: 0.2, dur: 0.8, push: 1.8}),
  ]},

  // SULTAN DIES: Pull-back + arc to palace doors chaining
  {name: 'sultan_dies', why: 'pull-back reveal palace doors, chain appears', keys: [
    K(R.sultan_dies, ['banker', 'shopper2'], 'MS', 0, 4, 35, {push: 1.0}),
    K(R.sultan_dies + 30, 'pos:0,1.5,7.4,0.5', 'CU', 15, 2, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.2}),
  ]},

  // ULTIMATUM: Push-in on consul, street clock shows 9 AM
  {name: 'ultimatum', why: 'push-in on consul delivering ultimatum, arc to street clock', keys: [
    K(R.ultimatum, 'shopper2', 'MS', -10, 2, 38, {push: 1.1}),
    K(T('ultimatum', 'Khalid'), 'pos:0,2.5,7.5,0.5', 'CU', 20, 6, 42, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.5}),
  ]},

  // KHALID REFUSES: Push-in on Khalid, pull-back reveal defenders
  {name: 'khalid_refuses', why: 'Khalid says no, pull-back reveal 2800 defenders', keys: [
    K(R.khalid_refuses, 'banker', 'MCU', 0, 2, 40, {push: 1.15}),
    K(T('khalid_refuses', 'marshals'), ['banker', 'man', 'mechanic', 'rancher', 'youngman'], 'WS', 10, 8, 32, {move: 'pull', lead: 0.2, dur: 1.2, push: 0.7}),
  ]},

  // BRITISH LAUGH: Close on consul/admiral laughing
  {name: 'british_laugh', why: 'consul and admiral laugh at the yacht', keys: [
    K(R.british_laugh, ['shopper2', 'cop'], 'MS', -10, 2, 38, {push: 1.1}),
    K(T('british_laugh', 'yacht.'), 'pos:8,0,-15,2', 'MS', 30, 4, 35, {move: 'arc', lead: 0.25, dur: 1.0, push: 1.2}),
  ]},

  // WARSHIPS: Tilt up to harbor
  {name: 'warships', why: 'tilt up to harbor, fast push-in on fleet', keys: [
    K(R.warships, ['cop', 'shopper2'], 'MS', -15, 2, 38, {push: 1.0}),
    K(T('warships', 'Philomel'), 'pos:0,0,-20,8', 'WS', 0, 12, 28, {move: 'tilt', lead: 0.2, dur: 1.5, push: 1.6}),
  ]},

  // BOMBARDMENT: Push-in on St George guns
  {name: 'bombardment', why: 'push-in on St George guns, tilt down to palace', keys: [
    K(R.bombardment, 'pos:10,0,-20,2', 'MS', 10, 8, 35, {push: 1.2}),
    K(T('bombardment', 'fire.'), 'pos:0,4,7.4,3', 'CU', 5, 6, 40, {move: 'push', lead: 0.15, dur: 0.5, push: 2.0}),
    K(T('bombardment', 'artillery'), 'pos:0,13,7.4,2', 'MS', 0, 4, 38, {move: 'tilt', lead: 0.3, dur: 1.0, push: 1.1}),
  ]},

  // ARTILLERY DESTROYED: Pull-back arc to yacht
  {name: 'artillery_destroyed', why: 'artillery destroyed, pull-back arc to yacht', keys: [
    K(R.artillery_destroyed, 'pos:0,13,7.4,2', 'CU', 0, 6, 40, {push: 1.3}),
    K(R.artillery_destroyed + 30, 'pos:0,4,7.4,3', 'MS', -15, 4, 35, {move: 'pull', lead: 0.2, dur: 0.8, push: 0.6}),
    K(R.artillery_destroyed + 60, 'pos:8,0,-15,2', 'MS', 30, 4, 35, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.1}),
  ]},

  // ROOF COLLAPSES: Push-in on palace roof
  {name: 'roof_collapses', why: 'palace roof collapses, push-in on debris', keys: [
    K(R.roof_collapses, 'pos:0,13,7.4,2', 'MS', 0, 4, 35, {push: 1.1}),
    K(T('roof_collapses', 'collapses'), 'pos:0,14,7.4,3', 'CU', 10, 8, 40, {move: 'push', lead: 0.2, dur: 1.2, push: 1.5}),
  ]},

  // YACHT SINKS: Pull-back reveal Glasgow sinking
  {name: 'yacht_sinks', why: 'yacht Glasgow sinks in harbour', keys: [
    K(R.yacht_sinks, 'pos:8,0,-15,2', 'MS', 25, 4, 35, {push: 1.1}),
    K(R.yacht_sinks + 45, 'pos:8,0,-15,3', 'FS', 25, 10, 30, {move: 'pull', lead: 0.25, dur: 1.5, push: 0.5}),
  ]},

  // KHALID FLEES: Pan with Khalid running
  {name: 'khalid_flees', why: 'Khalid runs from palace to consulate, camera travels with him', keys: [
    K(R.khalid_flees, 'banker', 'MS', 0, 2, 38, {push: 1.1, move: 'pan', lead: 0, dur: 4.0}),
    K(R.khalid_flees + 60, 'oldman', 'MS', -20, 2, 38, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.1}),
  ]},

  // DIPLOMATIC POUCH: Close-up on pouch
  {name: 'diplomatic_pouch', why: 'diplomatic pouch close-up', keys: [
    K(R.diplomatic_pouch, 'pos:-8,0.5,7.4,0.3', 'ECU', 0, 0, 45, {push: 1.0}),
    K(R.diplomatic_pouch + 30, 'pos:-8,0.5,7.4,0.3', 'ECU', 0, 0, 50, {move: 'push', lead: 0.1, dur: 0.8, push: 2.0}),
  ]},

  // WHITE FLAG: Pull-back from flag
  {name: 'white_flag', why: 'white flag on palace, pull-back to wide street', keys: [
    K(R.white_flag, 'pos:0,3,7.4,0.5', 'CU', 0, 6, 40, {push: 1.2}),
    K(R.white_flag + 90, ['cop', 'shopper2', 'banker'], 'WS', 0, 10, 30, {move: 'pull', lead: 0.3, dur: 1.5, push: 0.6}),
  ]},

  // WAR OVER: Hold on wide street with flag
  {name: 'war_over', why: 'wide street, white flag, 38 minutes', keys: [
    K(R.war_over, ['cop', 'shopper2', 'banker', 'pos:0,3,7.4,0.5'], 'WS', 0, 10, 30, {push: 1.0}),
  ]},

  // CASUALTIES: Push-in on sailor, pull-back to bodies
  {name: 'casualties', why: 'one sailor injured, pull-back suggest 500 bodies', keys: [
    K(R.casualties, 'youngman', 'MCU', -10, 2, 40, {push: 1.15}),
    K(T('casualties', 'Zanzibaris'), 'pos:0,0.1,5,8', 'WS', 0, 12, 28, {move: 'pull', lead: 0.3, dur: 1.5, push: 0.5}),
    K(T('casualties', 'falling'), 'pos:-2,10,-12,0.3', 'CU', 15, 8, 42, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.3}),
  ]},

  // ENDING: Slow creep-in on pouch
  {name: 'ending', why: 'diplomatic pouch callback, slow creep-in', keys: [
    K(R.ending, ['pos:-8,0.5,7.4,0.3', 'oldman', 'banker'], 'MS', -20, 2, 38, {push: 1.0}),
    K(T('ending', 'pouch.'), 'pos:-8,0.5,7.4,0.3', 'CU', 0, 0, 42, {move: 'push', lead: 0.4, dur: 2.0, push: 1.3}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];