import { bossMove } from './bossPath.js';

/** Jefe de la nebulosa: el más duro. */
export default {
  id: 'redCore', hp: 460, radius: 46, score: 8000, every: 1.1, pattern: 'spiral', boss: true,
  guardedBy: 'redWing',
  rage: { every: 0.45, pattern: 'spiral', alternate: 'cross' },
  move: (e, dt) => bossMove(e, dt),
};
