/** Sembrador: cruza de lado a lado dejando minas. */
export default {
  id: 'weaver', hp: 8, radius: 20, score: 250, every: 0.9, pattern: 'mine',
  move(e, dt) {
    e.dir ||= e.baseX < 210 ? 1 : -1;
    e.x += e.dir * 120 * dt;
    e.y = Math.min(110 + Math.sin(e.t * 3) * 30, e.y + 200 * dt);
  },
};
