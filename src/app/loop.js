import { createClock } from '../core/clock.js';

/** Bucle principal: lee el mando, simula a paso fijo y dibuja. */
export function startLoop({ poll, isPaused, step, draw }) {
  const clock = createClock();
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.5, (now - last) / 1000);
    last = now;
    poll();
    const paused = isPaused();
    const alpha = paused ? 1 : clock.advance(dt, step);
    draw(alpha, paused ? 0 : dt, dt);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
