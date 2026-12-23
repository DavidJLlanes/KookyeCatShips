/** Drones de la flota: con dos pilotos de dron, uno a cada lado. */
export default {
  id: 'drone',
  every: 0.45,
  shots: (level) => [1, -1].slice(0, level).map((s) => ({ x: s * 46, y: -4, vx: 0, vy: -780, damage: 1.5, kind: 'fan' })),
};
