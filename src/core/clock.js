import { STEP } from '../config/world.js';

/** Convierte el tiempo real en pasos fijos. `alpha` sirve para interpolar el dibujo. */
export function createClock(step = STEP, maxSteps = 5) {
  let acc = 0;
  return {
    advance(dt, run) {
      acc = Math.min(acc + dt, step * maxSteps); // tras un parón no se intenta recuperar todo
      while (acc >= step - 1e-9) { run(step); acc -= step; }
      return Math.max(0, acc / step);
    },
    reset() { acc = 0; },
  };
}
