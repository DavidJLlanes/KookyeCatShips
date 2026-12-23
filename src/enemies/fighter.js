/** Caza en formación: baja serpenteando y alterna disparo recto y apuntado. */
export default {
  id: 'fighter', hp: 4, radius: 18, score: 100, every: 2.4, pattern: 'straight', alternate: 'snipe',
  move(e, dt) {
    e.y += 95 * dt;
    e.x = e.baseX + Math.sin(e.t * 2) * 36;
  },
};
