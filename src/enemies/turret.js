/** Torreta flotante: se detiene arriba, te apunta y al rato se va. */
export default {
  id: 'turret', hp: 24, radius: 22, score: 300, every: 1.7, pattern: 'aimed',
  move(e, dt) {
    if (e.t > 11) e.y -= 90 * dt;
    else e.y += Math.max(0, 170 - e.y) * dt * 1.4;
  },
};
