/** El cañón del morro: siempre montado. */
export default {
  id: 'central',
  every: 0.14,
  shots: () => [{ x: 0, y: -42, vx: 0, vy: -900, damage: 1, kind: 'bolt' }],
};
