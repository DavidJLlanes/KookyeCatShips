import { ENEMIES } from '../enemies/registry.js';
import { isGuarded } from './enemies.js';
import { INVULNERABLE } from '../config/combat.js';

export function damageEnemy(g, e, amount) {
  if (isGuarded(g, e)) return;
  const absorbed = Math.min(e.shield, amount);
  e.shield -= absorbed;
  e.hp -= amount - absorbed;
  e.flash = 0.08;
  if (e.hp > 0) return;
  g.enemies.free(e);
  g.score += ENEMIES[e.type].score;
  g.events.push({ type: 'boom', x: e.x, y: e.y, size: ENEMIES[e.type].radius });
}

/** Un golpe resta casco y un nivel del arma extra más reciente. */
export function hurtShip(g) {
  const { ship } = g;
  if (ship.safe > 0 || g.status !== 'play') return;
  ship.hull--;
  ship.safe = INVULNERABLE;
  const extra = Object.keys(ship.weapons).filter((id) => id !== 'central').pop();
  if (extra && --ship.weapons[extra] <= 0) delete ship.weapons[extra];
  if (!ship.weapons.laser) ship.beam = 0;
  g.events.push({ type: 'hurt', x: ship.x, y: ship.y });
  if (ship.hull > 0) return;
  g.status = 'lost';
  g.events.push({ type: 'boom', x: ship.x, y: ship.y, size: 46 }, { type: 'lost' });
}
