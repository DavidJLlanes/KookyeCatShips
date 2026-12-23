import { bossMove } from './bossPath.js';

/** Jefe de hielo: cuatro placas protegen el núcleo. */
export default {
  id: 'iceCore', hp: 360, radius: 40, score: 5000, every: 2.6, pattern: 'ring', boss: true,
  guardedBy: 'iceShard',
  rage: { every: 0.7, pattern: 'cross', alternate: 'aimed' },
  move: (e, dt) => bossMove(e, dt),
};
