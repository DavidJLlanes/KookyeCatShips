/** El cañón del morro: siempre montado. */
export default {
  id: 'central',
  every: 0.14,
  shots: (level) => [{ x: 0, y: -42, vx: 0, vy: -900, damage: 0.5 + level * 0.5, kind: 'bolt' }],
};
