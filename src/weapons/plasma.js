/** Plasma: esferas lentas que atraviesan varios enemigos. */
export default {
  id: 'plasma',
  every: 1.1,
  shots: (level) => [{ x: 0, y: -46, vx: 0, vy: -430, damage: 4 + level * 2, kind: 'plasma', pierce: 1 + level }],
};
