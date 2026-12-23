import central from './centralCannon.js';
import spread from './spread.js';
import missiles from './missiles.js';
import laser from './laser.js';
import drone from './drone.js';
import plasma from './plasma.js';

/** Un arma nueva es un archivo más en esta carpeta y una línea aquí. */
export const WEAPONS = Object.fromEntries([central, spread, missiles, laser, drone, plasma].map((w) => [w.id, w]));
