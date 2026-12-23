/** Misiles teledirigidos bajo las alas. */
export default {
  id: 'missiles',
  every: 1,
  shots(level) {
    const list = [];
    for (let i = 0; i <= level; i++) {
      const s = i % 2 ? 1 : -1;
      list.push({ x: s * (22 + i * 3), y: 8, vx: s * 190, vy: -120, damage: 4, kind: 'missile' });
    }
    return list;
  },
};
