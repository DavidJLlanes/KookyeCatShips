import { ENEMIES } from '../enemies/registry.js';
import { WORLD_W } from '../config/world.js';

const HEAVY = ['turret', 'bomber', 'spinner'];
const LIGHT = ['fighter', 'kamikaze', 'crystal', 'weaver'];
const mirror = (x) => (Math.abs(x - WORLD_W / 2) < 40 ? 90 : WORLD_W - x);
const wave = (at, type, x, extra) => ({ at, type, x, ...extra });

/** Los ligeros llegan con su reflejo y los pesados, con escolta. */
function echoes({ at, type, x }, i) {
  if (LIGHT.includes(type)) return i % 3 === 2 ? [] : [wave(at + 1.8, type, mirror(x))];
  if (HEAVY.includes(type)) {
    return [wave(at + 2.5, 'fighter', 60), wave(at + 3.5, 'fighter', 360)];
  }
  return [];
}

/** Mientras el jefe siga vivo le llegan refuerzos. */
function support(waves) {
  const boss = waves.find((w) => ENEMIES[w.type]?.boss);
  if (!boss) return [];
  return Array.from({ length: 14 }, (_, i) => {
    const at = boss.at + 10 + i * 10, type = i % 2 ? 'fighter' : 'kamikaze';
    return [60, 360].map((x, k) => wave(at + k * 0.6, type, x, { support: true }));
  }).flat();
}

export const intensify = (waves) =>
  [...waves, ...waves.filter((w) => w.type).flatMap(echoes), ...support(waves)].sort((a, b) => a.at - b.at);
