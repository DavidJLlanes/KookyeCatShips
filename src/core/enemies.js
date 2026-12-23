import { ENEMIES } from '../enemies/registry.js';
import { PATTERNS } from '../enemies/patterns.js';
import { WORLD_W } from '../config/world.js';

/** ¿Queda viva la parte que protege a este enemigo? */
export function isGuarded(g, e) {
  const by = ENEMIES[e.type].guardedBy;
  return !!by && g.enemies.items.some((o) => o.alive && o.type === by);
}

export function spawnEnemy(g, type, x) {
  const spec = ENEMIES[type];
  const e = g.enemies.take();
  if (!e) return null;
  return Object.assign(e, { type, x, y: -40, px: x, py: -40, baseX: x, vx: 0, vy: 0, t: 0, locked: false,
    hp: spec.hp * g.tough, max: spec.hp * g.tough, dir: 0, shield: spec.shield || 0, cool: spec.every * 0.6 * g.haste, volley: 0, flash: 0,
    side: null, guarded: false });
}

export function stepEnemies(g, dt) {
  for (const e of g.enemies.items) {
    if (!e.alive) continue;
    const spec = ENEMIES[e.type];
    e.px = e.x;
    e.py = e.y;
    e.t += dt;
    e.flash = Math.max(0, e.flash - dt);
    spec.move(e, dt, g);
    e.guarded = isGuarded(g, e);
    const gun = spec.rage && !e.guarded ? spec.rage : spec;
    const off = e.y > g.height + 60 || e.x < -80 || e.x > WORLD_W + 80 || (e.t > 3 && e.y < -60);
    if (off) { g.enemies.free(e); continue; }
    if (!gun.every || e.y < 20 || e.y > g.height * 0.7) continue;
    e.cool -= dt;
    if (e.cool > 0) continue;
    e.cool = gun.every * g.haste;
    const pattern = gun.alternate && e.volley++ % 2 ? gun.alternate : gun.pattern;
    PATTERNS[pattern](g, e);
  }
}
