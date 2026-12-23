import { createPool } from '../core/pool.js';
import { stepBullets } from '../core/bullets.js';
import { moveShip } from '../core/movement.js';
import { fire } from '../core/firing.js';
import { createShip } from '../ship/state.js';
import { WEAPONS } from '../weapons/registry.js';
import { SHIP } from '../config/ship.js';
import { WORLD_W } from '../config/world.js';

/** Estado de la partida y su paso de simulación, sin nada de dibujo. */
export function createGame(height) {
  const game = { height, ship: createShip(height), bullets: createPool(96, () => ({})) };
  game.step = (dt, intent) => {
    const bounds = { width: WORLD_W, height: game.height, margin: SHIP.margin, speed: SHIP.speed };
    moveShip(game.ship, intent, dt * (intent.timeScale < 1 ? 0 : 1), bounds);
    const slow = dt * intent.timeScale;
    stepBullets(game.bullets, slow, WORLD_W, game.height);
    fire(game.ship, game.ship.weapons.map((id) => WEAPONS[id]), game.bullets, intent.firing, slow);
  };
  game.resize = (next) => {
    game.ship.y += next - game.height; // mantiene la distancia al borde inferior
    game.ship.py = game.ship.y;
    game.height = next;
  };
  return game;
}
