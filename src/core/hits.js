import { damageEnemy, hurtShip } from './damage.js';
import { ENEMIES } from '../enemies/registry.js';
import { WEAPONS } from '../weapons/registry.js';
import { SHIP_RADIUS } from '../config/combat.js';

export const touches = (ax, ay, bx, by, r) => (ax - bx) ** 2 + (ay - by) ** 2 <= r * r;

export function resolveHits(g, dt) {
  const { ship } = g;
  for (const e of g.enemies.items) {
    if (!e.alive || e.y < -20) continue;
    const r = ENEMIES[e.type].radius;
    for (const b of g.bullets.items) {
      if (!e.alive) break;
      if (!b.alive || b.last === e || !touches(b.x, b.y, e.x, e.y, r + 6)) continue;
      b.last = e; // el plasma no golpea dos veces al mismo
      if (!b.pierce || --b.pierce <= 0) g.bullets.free(b);
      g.events.push({ type: 'hit', x: b.x, y: b.y });
      damageEnemy(g, e, b.damage);
    }
    const beam = WEAPONS.laser;
    if (e.alive && ship.beam > 0 && e.y < ship.y && Math.abs(e.x - ship.x) < r + beam.halfWidth) {
      damageEnemy(g, e, beam.dps * dt);
    }
    if (e.alive && touches(ship.x, ship.y, e.x, e.y, r + SHIP_RADIUS)) {
      hurtShip(g);
      damageEnemy(g, e, 8);
    }
  }
  for (const s of g.shots.items) {
    if (!s.alive || !touches(ship.x, ship.y, s.x, s.y, s.radius + SHIP_RADIUS)) continue;
    g.shots.free(s);
    hurtShip(g);
  }
}
