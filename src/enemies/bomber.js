/** Bombardero acorazado: lento, con escudo, suelta anillos y minas. */
export default {
  id: 'bomber', hp: 80, radius: 34, score: 800, every: 1.9, pattern: 'ring', alternate: 'mine', shield: 24,
  move(e, dt) {
    e.y += (e.y < 150 ? 70 : 12) * dt;
    e.x = e.baseX + Math.sin(e.t * 0.7) * 70;
  },
};
