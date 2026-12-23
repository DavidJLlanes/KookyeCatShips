import { createPool } from '../core/pool.js';
import { stepBullets } from '../core/bullets.js';
import { moveShip } from '../core/movement.js';
import { fire } from '../core/firing.js';
import { steerMissiles } from '../core/homing.js';
import { stepEnemies } from '../core/enemies.js';
import { stepPickups } from '../core/pickups.js';
import { resolveHits } from '../core/hits.js';
import { stepLevel } from '../core/spawner.js';
import { createShip } from '../ship/state.js';
import { MISSIONS } from '../levels/index.js';
import { SHIP } from '../config/ship.js';
import { WORLD_W } from '../config/world.js';

const pool = (n) => createPool(n, () => ({}));

/** Estado de la partida y su paso de simulación, sin nada de dibujo. */
export function createGame(height, mission = MISSIONS[0]) {
  const game = { height, level: mission.waves, tough: 1, haste: 1, bullets: pool(220), shots: pool(300), enemies: pool(64), pickups: pool(6), events: [] };
  game.reset = (next, kit, { tough = 1, haste = 1 } = {}) => {
    if (next) game.level = next.waves;
    Object.assign(game, { tough, haste });
    for (const p of [game.bullets, game.shots, game.enemies, game.pickups]) p.items.forEach(p.free);
    game.events.length = 0;
    Object.assign(game, { ship: createShip(game.height, kit), time: 0, next: 0, score: 0, status: 'play' });
  };
  game.step = (dt, intent) => {
    const alive = game.status !== 'lost';
    const bounds = { width: WORLD_W, height: game.height, margin: SHIP.margin, speed: SHIP.speed };
    const slow = dt * intent.timeScale;
    if (alive) moveShip(game.ship, intent, intent.timeScale < 1 ? 0 : dt, bounds);
    game.ship.safe = Math.max(0, game.ship.safe - slow);
    stepBullets(game.bullets, slow, WORLD_W, game.height);
    stepBullets(game.shots, slow, WORLD_W, game.height);
    if (alive) fire(game, intent.firing, slow);
    steerMissiles(game, slow);
    stepLevel(game, slow);
    stepEnemies(game, slow);
    stepPickups(game, slow);
    if (game.status === 'play') resolveHits(game, slow);
  };
  game.resize = (next) => {
    game.ship.y += next - game.height; // mantiene la distancia al borde inferior
    game.ship.py = game.ship.y;
    game.height = next;
  };
  game.reset();
  return game;
}
