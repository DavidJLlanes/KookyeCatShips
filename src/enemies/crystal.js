import { spawnEnemy } from '../core/enemies.js';

/** Cristal de hielo: al romperse suelta tres esquirlas. */
export default {
  id: 'crystal', hp: 10, radius: 25, score: 250, every: 3.2, pattern: 'straight',
  move(e, dt) {
    e.y += 55 * dt;
    e.x = e.baseX + Math.sin(e.t) * 24;
  },
  onDeath(g, e) {
    for (const vx of [-130, 0, 130]) {
      const s = spawnEnemy(g, 'splinter', e.x);
      if (s) Object.assign(s, { y: e.y, py: e.y, vx, vy: vx ? 110 : 170 });
    }
  },
};
