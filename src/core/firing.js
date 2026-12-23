import { spawnBullet } from './bullets.js';

/** Dispara las armas montadas respetando la cadencia de cada una. */
export function fire(ship, weapons, pool, firing, dt) {
  for (const w of weapons) {
    const left = (ship.cooldown[w.id] || 0) - dt;
    if (!firing || left > 1e-9) { ship.cooldown[w.id] = Math.max(0, left); continue; }
    for (const s of w.shots) spawnBullet(pool, ship.x + s.x, ship.y + s.y, s.vx, s.vy);
    ship.cooldown[w.id] = w.every;
  }
}
