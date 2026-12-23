import fighter from './fighter.js';
import kamikaze from './kamikaze.js';
import turret from './turret.js';
import bomber from './bomber.js';
import bossCore from './bossCore.js';
import bossWing from './bossWing.js';
import crystal from './crystal.js';
import splinter from './splinter.js';
import spinner from './spinner.js';
import weaver from './weaver.js';
import iceCore from './iceCore.js';
import iceShard from './iceShard.js';
import redCore from './redCore.js';
import redWing from './redWing.js';

/** Un enemigo nuevo es un archivo en esta carpeta y una línea aquí. */
export const ENEMIES = Object.fromEntries([fighter, kamikaze, turret, bomber, bossCore, bossWing,
  crystal, splinter, spinner, weaver, iceCore, iceShard, redCore, redWing].map((e) => [e.id, e]));
