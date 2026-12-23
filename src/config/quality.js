/** Niveles de calidad, de mejor a peor. */
export const LEVELS = [
  { name: 'alta', dpr: 2, stars: 1, sparks: 1 },
  { name: 'media', dpr: 1.5, stars: 0.7, sparks: 0.5 },
  { name: 'baja', dpr: 1, stars: 0.4, sparks: 0 },
];
export const SAMPLE_SECONDS = 2;
export const MIN_FPS = 54;
export const WARMUP_SECONDS = 1.5; // los tirones del arranque no cuentan
export const BAD_SAMPLES = 2;      // tramos lentos seguidos antes de bajar
