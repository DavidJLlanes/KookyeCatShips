import { SHIP } from '../config/ship.js';
import { HULL } from '../config/combat.js';
import { WORLD_W } from '../config/world.js';

/** `kit` es lo que trae del viaje: casco, armas de serie y escudo. */
export function createShip(height, kit = {}) {
  const x = WORLD_W / 2, y = height - SHIP.startFromBottom;
  const weapons = kit.weapons || { central: 1 };
  return { x, y, px: x, py: y, weapons: { ...weapons }, base: weapons, cooldown: {}, safe: 0, beam: 0,
    hull: kit.hull ?? HULL, maxHull: kit.maxHull ?? HULL, shield: kit.shield || 0, hits: 0 };
}
