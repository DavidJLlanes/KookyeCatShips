import { spawnBullet } from './bullets.js';
import { WEAPONS } from '../weapons/registry.js';

/** Dispara las armas montadas respetando la cadencia de cada una. */
export function fire(g, firing, dt) {
  const { ship } = g;
  ship.beam = Math.max(0, ship.beam - dt);
  for (const [id, level] of Object.entries(ship.weapons)) {
    const w = WEAPONS[id];
    const left = (ship.cooldown[id] || 0) - dt;
    if (!firing || left > 1e-9) { ship.cooldown[id] = Math.max(0, left); continue; }
    ship.cooldown[id] = w.every;
    if (w.duration) { ship.beam = w.duration(level); g.events.push({ type: 'laser' }); }
    for (const s of w.shots(level)) {
      const b = spawnBullet(g.bullets, ship.x + s.x, ship.y + s.y, s.vx, s.vy);
      if (b) Object.assign(b, { damage: s.damage, kind: s.kind, pierce: s.pierce || 0, last: null });
    }
    if (id === 'central') g.events.push({ type: 'shot' });
  }
}
