/** Esquirla: sale disparada del cristal. */
export default {
  id: 'splinter', hp: 1, radius: 11, score: 30, every: 0, pattern: null,
  move(e, dt) {
    e.x += e.vx * dt;
    e.y += (e.vy || 140) * dt;
  },
};
