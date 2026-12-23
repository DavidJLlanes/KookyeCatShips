import { SHIP } from '../config/ship.js';
import { WORLD_W } from '../config/world.js';

export function createShip(height) {
  const x = WORLD_W / 2, y = height - SHIP.startFromBottom;
  return { x, y, px: x, py: y, weapons: ['central'], cooldown: {} };
}
