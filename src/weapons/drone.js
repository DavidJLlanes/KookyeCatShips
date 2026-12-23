/** El dron de Nova: dispara desde un costado. */
export default {
  id: 'drone',
  every: 0.45,
  shots: () => [{ x: 46, y: -4, vx: 0, vy: -780, damage: 1.5, kind: 'fan' }],
};
