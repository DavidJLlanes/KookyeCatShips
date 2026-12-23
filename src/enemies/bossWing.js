import { bossMove } from './bossPath.js';

/** Ala con cañón del jefe: se puede arrancar. */
export default {
  id: 'bossWing', hp: 120, radius: 28, score: 700, every: 1.5, pattern: 'snipe', alternate: 'aimed', boss: true,
  move(e, dt) {
    e.side ??= Math.sign(e.baseX - 210);
    bossMove(e, dt, e.side * 72, 14);
  },
};
