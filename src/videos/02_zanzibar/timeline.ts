// Anglo-Zanzibar War timeline — full script with word-level timing
export const FPS = 30;
export const OLD_TOTAL = 1800;
export const WORDS: [string, number, number][] = [
  // Hook (0-3.45s)
  ['The', 0.2, 0.35], ['shortest', 0.35, 0.55], ['war', 0.55, 0.7], ['in', 0.7, 0.8], ['history', 0.8, 1.0], ['lasted', 1.0, 1.2], ['38', 1.2, 1.4], ['minutes', 1.4, 1.65], ['one', 1.65, 1.8], ['side', 1.8, 1.95], ['fired', 1.95, 2.1], ['one', 2.1, 2.25], ['salvo', 2.25, 2.45], ['the', 2.45, 2.55], ['other', 2.55, 2.7], ['surrendered', 2.7, 3.0], ['before', 3.0, 3.15], ['lunch.', 3.15, 3.45],
  // Sultan dies / Khalid enters (3.7-10.9s)
  ['Sultan', 3.7, 3.9], ['Hamad', 3.9, 4.1], ['dies.', 4.1, 4.3], ['His', 4.3, 4.45], ['nephew', 4.45, 4.65], ['Khalid', 4.65, 4.85], ['seizes', 4.85, 5.05], ['the', 5.05, 5.15], ['palace', 5.15, 5.35], ['at', 5.35, 5.45], ['dawn.', 5.45, 5.7], ['The', 5.7, 5.85], ['British', 5.85, 6.05], ['consul', 6.05, 6.25], ['says:', 6.25, 6.4], ['vacate', 6.4, 6.55], ['by', 6.55, 6.65], ['9', 6.65, 6.8], ['AM.', 6.8, 7.0], ['Khalid', 7.0, 7.2], ['says', 7.2, 7.35], ['no.', 7.35, 7.55], ['He', 7.55, 7.7], ['chains', 7.7, 7.9], ['the', 7.9, 8.0], ['palace', 8.0, 8.2], ['doors', 8.2, 8.4], ['shut.', 8.4, 8.6], ['He', 8.6, 8.75], ['marshals', 8.75, 8.95], ['2,800', 8.95, 9.2], ['defenders.', 9.2, 9.5], ['He', 9.5, 9.65], ['aims', 9.65, 9.85], ['the', 9.85, 9.95], ['royal', 9.95, 10.1], ['yacht', 10.1, 10.3], ['guns', 10.3, 10.45], ['at', 10.45, 10.55], ['the', 10.55, 10.65], ['harbour.', 10.65, 10.9],
  // British laugh / warships (11.2-19.8s)
  ['The', 11.2, 11.35], ['British', 11.35, 11.55], ['laugh.', 11.55, 11.8], ['He', 11.8, 11.95], ['is', 11.95, 12.1], ['fighting', 12.1, 12.3], ['five', 12.3, 12.45], ['warships', 12.45, 12.7], ['with', 12.7, 12.8], ['a', 12.8, 12.9], ['yacht.', 12.9, 13.2], ['9:02', 13.5, 13.8], ['AM.', 13.8, 14.0], ['HMS', 14.0, 14.15], ['Philomel,', 14.15, 14.4], ['Thrush,', 14.4, 14.6], ['Sparrow,', 14.6, 14.8], ['Racoon,', 14.8, 15.0], ['and', 15.0, 15.1], ['St', 15.1, 15.2], ['George', 15.2, 15.35], ['open', 15.35, 15.5], ['fire.', 15.5, 15.8], ['Two', 15.8, 16.0], ['minutes:', 16.0, 16.2], ['Khalid', 16.2, 16.4], ['artillery', 16.4, 16.65], ['is', 16.65, 16.75], ['matchwood.', 16.75, 17.1], ['Three', 17.1, 17.3], ['minutes:', 17.3, 17.5], ['the', 17.5, 17.6], ['palace', 17.6, 17.75], ['roof', 17.75, 17.9], ['collapses.', 17.9, 18.2], ['Four', 18.2, 18.4], ['minutes:', 18.4, 18.6], ['the', 18.6, 18.7], ['yacht', 18.7, 18.9], ['Glasgow', 18.9, 19.1], ['sinks', 19.1, 19.3], ['in', 19.3, 19.4], ['the', 19.4, 19.5], ['harbour.', 19.5, 19.8],
  // Khalid flees (20.1-23.2s)
  ['Khalid', 20.1, 20.3], ['flees', 20.3, 20.5], ['to', 20.5, 20.6], ['the', 20.6, 20.7], ['German', 20.7, 20.9], ['consulate.', 20.9, 21.2], ['The', 21.2, 21.35], ['Germans', 21.35, 21.55], ['smuggle', 21.55, 21.75], ['him', 21.75, 21.85], ['to', 21.85, 21.95], ['Dar', 21.95, 22.1], ['es', 22.1, 22.2], ['Salaam', 22.2, 22.4], ['in', 22.4, 22.5], ['a', 22.5, 22.6], ['diplomatic', 22.6, 22.85], ['pouch.', 22.85, 23.2],
  // White flag (23.5-25.8s)
  ['9:40', 23.5, 23.8], ['AM.', 23.8, 24.0], ['A', 24.0, 24.1], ['white', 24.1, 24.3], ['sheet', 24.3, 24.45], ['on', 24.45, 24.55], ['a', 24.55, 24.65], ['pole.', 24.65, 24.85], ['War', 24.85, 25.05], ['over.', 25.05, 25.3], ['38', 25.3, 25.5], ['minutes.', 25.5, 25.8],
  // Casualties (26.1-28.4s)
  ['500', 26.1, 26.35], ['Zanzibaris', 26.35, 26.65], ['dead.', 26.65, 26.9], ['One', 26.9, 27.1], ['British', 27.1, 27.3], ['sailor', 27.3, 27.5], ['injured', 27.5, 27.7], ['by', 27.7, 27.8], ['a', 27.8, 27.9], ['falling', 27.9, 28.1], ['spar.', 28.1, 28.4],
  // Ending punchline (28.7-31.7s)
  ['The', 28.7, 28.85], ['shortest', 28.85, 29.05], ['war', 29.05, 29.2], ['in', 29.2, 29.3], ['history.', 29.3, 29.6], ['Also', 29.6, 29.8], ['the', 29.8, 29.9], ['only', 29.9, 30.05], ['one', 30.05, 30.2], ['where', 30.2, 30.35], ['the', 30.35, 30.45], ['loser', 30.45, 30.65], ['escaped', 30.65, 30.85], ['in', 30.85, 30.95], ['a', 30.95, 31.05], ['diplomatic', 31.05, 31.3], ['pouch.', 31.3, 31.7]
];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {
  hook: 0,
  sultan_dies: 111,      // 3.7s
  ultimatum: 210,        // 7.0s
  khalid_refuses: 258,   // 8.6s
  british_laugh: 336,    // 11.2s
  warships: 405,         // 13.5s
  bombardment: 465,      // 15.5s
  artillery_destroyed: 495, // 16.5s
  roof_collapses: 525,   // 17.5s
  yacht_sinks: 546,      // 18.2s
  khalid_flees: 603,     // 20.1s
  diplomatic_pouch: 636, // 21.2s
  white_flag: 705,       // 23.5s
  war_over: 744,         // 24.8s
  casualties: 783,       // 26.1s
  ending: 861            // 28.7s
};
export const SHOT_REAL: Record<string, number> = {
  hook: 0,
  sultan_dies: 3.7,
  ultimatum: 7.0,
  khalid_refuses: 8.6,
  british_laugh: 11.2,
  warships: 13.5,
  bombardment: 15.5,
  artillery_destroyed: 16.5,
  roof_collapses: 17.5,
  yacht_sinks: 18.2,
  khalid_flees: 20.1,
  diplomatic_pouch: 21.2,
  white_flag: 23.5,
  war_over: 24.8,
  casualties: 26.1,
  ending: 28.7
};
export const WORDS_REAL = WORDS;
export const END_REAL = 32.0;
export const VOICE_END = 32.0;
export const WARP: [number, number][] = [[0, 0], [32, 32]];
export const warp = (t: number) => t;