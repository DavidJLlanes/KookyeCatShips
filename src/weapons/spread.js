/** Cañones de ala en abanico: cada nivel añade un par. */
export default {
  id: 'spread',
  every: 0.24,
  shots(level) {
    const list = [];
    for (let i = 1; i <= level; i++) {
      for (const s of [-1, 1]) list.push({ x: s * 24, y: -8, vx: s * i * 130, vy: -760, damage: 1, kind: 'fan' });
    }
    return list;
  },
};
