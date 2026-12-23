import { spawnEnemy } from './enemies.js';
import { dropPickup } from './pickups.js';
import { ENEMIES } from '../enemies/registry.js';

const BREATHER = 0.6; // segundos como mucho sin nada en pantalla

/** La siguiente oleada que aún tiene sentido: los refuerzos se van con su jefe. */
function upcoming(g, bossAlive) {
  for (let i = g.next; i < g.level.length; i++) {
    const w = g.level[i];
    if (w.type && !(w.support && !bossAlive)) return w;
  }
  return null;
}

/** Lanza lo que toca de la misión, evita los tiempos muertos y decide la victoria. */
export function stepLevel(g, dt) {
  g.time += dt;
  const alive = g.enemies.items.filter((e) => e.alive);
  const bossAlive = alive.some((e) => ENEMIES[e.type].boss);
  const ahead = upcoming(g, bossAlive);
  if (!alive.length && ahead && ahead.at - g.time > BREATHER) g.time = ahead.at - BREATHER;
  while (g.next < g.level.length && g.level[g.next].at <= g.time) {
    const w = g.level[g.next++];
    if (w.pickup) dropPickup(g, w.pickup);
    else if (!w.support || bossAlive) spawnEnemy(g, w.type, w.x);
  }
  if (g.status === 'play' && !ahead && !g.enemies.items.some((e) => e.alive)) {
    g.status = 'won';
    g.events.push({ type: 'won' });
  }
}
