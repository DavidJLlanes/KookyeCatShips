import { LEVELS, SAMPLE_SECONDS, MIN_FPS, WARMUP_SECONDS, BAD_SAMPLES } from '../config/quality.js';

/** Mide los fps por tramos y baja la calidad si no se llega. Nunca vuelve a subir: evita vaivenes. */
export function createQuality() {
  let time = 0, frames = 0, level = 0, fps = 60, warm = 0, bad = 0;
  return {
    get level() { return level; },
    get fps() { return fps; },
    frame(dt) {
      if (dt > 0.25) return false; // cambio de pestaña o parón puntual
      time += dt;
      frames++;
      warm += dt;
      if (time < (warm < WARMUP_SECONDS + SAMPLE_SECONDS ? 0.5 : SAMPLE_SECONDS)) return false;
      fps = frames / time;
      time = 0;
      frames = 0;
      if (warm < WARMUP_SECONDS) return false;
      bad = fps < MIN_FPS ? bad + 1 : 0;
      if (bad < BAD_SAMPLES + (warm < WARMUP_SECONDS + SAMPLE_SECONDS ? 2 : 0) || level >= LEVELS.length - 1) return false;
      bad = 0;
      level++;
      return true;
    },
  };
}
