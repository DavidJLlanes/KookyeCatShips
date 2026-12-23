import { bossMove } from './bossPath.js';

/** Núcleo del jefe: invulnerable mientras le quede un ala; sin ellas se enfurece. */
export default {
  id: 'bossCore', hp: 320, radius: 42, score: 3000, every: 2.4, pattern: 'ring', boss: true,
  guardedBy: 'bossWing',
  rage: { every: 0.8, pattern: 'spiral', alternate: 'mine' },
  move: (e, dt) => bossMove(e, dt),
};
