import { SHIP } from '../config/ship.js';
import { HULL } from '../config/combat.js';
import { WORLD_W } from '../config/world.js';

export function createShip(height) {
  const x = WORLD_W / 2, y = height - SHIP.startFromBottom;
  return { x, y, px: x, py: y, weapons: { central: 1 }, cooldown: {}, hull: HULL, safe: 0, beam: 0 };
}
