import fighter from './fighter.js';
import kamikaze from './kamikaze.js';
import turret from './turret.js';
import bomber from './bomber.js';
import bossCore from './bossCore.js';
import bossWing from './bossWing.js';

/** Un enemigo nuevo es un archivo en esta carpeta y una línea aquí. */
export const ENEMIES = Object.fromEntries([fighter, kamikaze, turret, bomber, bossCore, bossWing].map((e) => [e.id, e]));
