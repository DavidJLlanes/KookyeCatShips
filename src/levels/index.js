import m1 from './m1.js';
import m2 from './m2.js';
import m3 from './m3.js';
import m4 from './m4.js';
import r1 from './r1.js';
import r2 from './r2.js';
import * as stage2 from './stage2.js';
import * as stage3 from './stage3.js';
import { intensify } from './intensify.js';

/** Todas las misiones. Los nombres y el lugar de cada una están en journey/stages.js. */
export const MISSIONS = Object.entries({ m1, m2, m3, m4, r1, r2, ...stage2, ...stage3 })
  .map(([id, waves]) => ({ id, waves: intensify(waves) }));
