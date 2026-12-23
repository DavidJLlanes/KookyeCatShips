import { bossMove } from './bossPath.js';

export default {
  id: 'redWing', hp: 150, radius: 30, score: 900, every: 1.6, pattern: 'aimed', alternate: 'mine', boss: true,
  move(e, dt) {
    e.side ??= Math.sign(e.baseX - 210);
    bossMove(e, dt, e.side * 80, 24);
  },
};
