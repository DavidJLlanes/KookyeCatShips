import { touches } from './hits.js';
import { MAX_WEAPON_LEVEL, PICKUP_SPEED } from '../config/combat.js';
import { WORLD_W } from '../config/world.js';

export function dropPickup(g, kind) {
  const p = g.pickups.take();
  if (!p) return;
  const y = -20 - 60 * g.pickups.items.filter((o) => o.alive && o !== p && o.y < 40).length; // en fila, no encimados
  Object.assign(p, { kind, x: WORLD_W / 2, y, px: WORLD_W / 2, py: y, t: 0 });
}

export function applyPickup(ship, kind) {
  if (kind === 'repair') ship.hull = Math.min(ship.maxHull, ship.hull + 2);
  else ship.weapons[kind] = Math.min(MAX_WEAPON_LEVEL, (ship.weapons[kind] || 0) + 1);
}

export function stepPickups(g, dt) {
  for (const p of g.pickups.items) {
    if (!p.alive) continue;
    p.px = p.x;
    p.py = p.y;
    p.t += dt;
    p.y += PICKUP_SPEED * dt;
    p.x = WORLD_W / 2 + Math.sin(p.t * 1.1) * 130;
    if (touches(p.x, p.y, g.ship.x, g.ship.y, 40)) {
      applyPickup(g.ship, p.kind);
      g.pickups.free(p);
      g.events.push({ type: 'pickup', x: p.x, y: p.y, kind: p.kind });
    } else if (p.y > g.height + 30) g.pickups.free(p);
  }
}
