/** Rayo del núcleo: descarga periódica que atraviesa todo lo que tiene delante. */
export default {
  id: 'laser',
  every: 2.6,
  duration: (level) => 0.45 + level * 0.2,
  dps: 22,
  halfWidth: 9,
  shots: () => [],
};
