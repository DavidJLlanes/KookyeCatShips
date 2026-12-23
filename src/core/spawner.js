import { spawnEnemy } from './enemies.js';
import { dropPickup } from './pickups.js';

/** Lanza lo que toca de la misión y decide la victoria. */
export function stepLevel(g, dt) {
  g.time += dt;
  while (g.next < g.level.length && g.level[g.next].at <= g.time) {
    const w = g.level[g.next++];
    if (w.pickup) dropPickup(g, w.pickup);
    else spawnEnemy(g, w.type, w.x);
  }
  if (g.status === 'play' && g.next >= g.level.length && !g.enemies.items.some((e) => e.alive)) {
    g.status = 'won';
    g.events.push({ type: 'won' });
  }
}
