import { createPool } from '../core/pool.js';
import { stepBullets, spawnBullet } from '../core/bullets.js';
import { WORLD_W } from '../config/world.js';

export const STRESS_COUNT = 600;

/** Prueba de carga: llena la pantalla de proyectiles para medir los fps de verdad. */
export function createStress() {
  const pool = createPool(STRESS_COUNT, () => ({}));
  const stress = { pool, on: false };
  stress.step = (dt, height) => {
    stepBullets(pool, dt, WORLD_W, height);
    if (!stress.on) return;
    for (let i = 0; i < 3; i++) {
      spawnBullet(pool, Math.random() * WORLD_W, -30, Math.random() * 60 - 30, 160 + Math.random() * 220);
    }
  };
  return stress;
}
