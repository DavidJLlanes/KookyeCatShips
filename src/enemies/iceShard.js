import { bossMove } from './bossPath.js';

export default {
  id: 'iceShard', hp: 60, radius: 22, score: 500, every: 2.8, pattern: 'snipe', boss: true,
  move(e, dt) {
    e.side ??= e.baseX - 210;
    bossMove(e, dt, e.side, Math.abs(e.side) > 90 ? -20 : 34);
  },
};
