import fighter from './fighter.js';
import kamikaze from './kamikaze.js';
import turret from './turret.js';
import bomber from './bomber.js';

/** Un enemigo nuevo es un archivo en esta carpeta y una línea aquí. */
export const ENEMIES = Object.fromEntries([fighter, kamikaze, turret, bomber].map((e) => [e.id, e]));
