import { SLOWMO } from '../config/world.js';
import { TOUCH_GAIN } from '../config/input.js';

const clamp = (v) => Math.max(-1, Math.min(1, v));

/** Traduce la entrada a órdenes del juego y consume el arrastre pendiente. */
export function readIntent(input, viewScale) {
  const k = TOUCH_GAIN / viewScale;
  const intent = {
    drag: { x: input.drag.x * k, y: input.drag.y * k },
    axis: { x: clamp(input.pad.x + input.keys.x), y: clamp(input.pad.y + input.keys.y) },
    firing: input.touching || input.pad.fire || input.keys.fire || input.autofire,
    timeScale: input.source === 'touch' && !input.touching ? SLOWMO : 1,
  };
  input.drag.x = 0;
  input.drag.y = 0;
  return intent;
}
