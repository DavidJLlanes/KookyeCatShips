/** Peonza: se planta en el centro y gira soltando espirales. */
export default {
  id: 'spinner', hp: 30, radius: 24, score: 450, every: 0.55, pattern: 'spiral',
  move(e, dt) {
    if (e.t > 9) e.y -= 110 * dt;
    else e.y += Math.max(0, 200 - e.y) * dt * 1.3;
  },
};
