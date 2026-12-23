/** Kamikaze: entra despacio, fija tu posición y se lanza. No dispara. */
export default {
  id: 'kamikaze', hp: 2, radius: 15, score: 150, every: 0, pattern: null,
  move(e, dt, g) {
    if (e.t < 1) { e.y += 120 * dt; return; }
    if (!e.locked) {
      const a = Math.atan2(g.ship.y - e.y, g.ship.x - e.x);
      Object.assign(e, { locked: true, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340 });
    }
    e.x += e.vx * dt;
    e.y += e.vy * dt;
  },
};
