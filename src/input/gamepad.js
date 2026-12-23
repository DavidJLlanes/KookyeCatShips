import { DEADZONE, PAD } from '../config/input.js';

export const deadzone = (v, zone = DEADZONE) =>
  Math.abs(v) < zone ? 0 : Math.sign(v) * (Math.abs(v) - zone) / (1 - zone);

/** Devuelve la función que lee el mando (Xbox o compatible) una vez por fotograma. */
export function createGamepad(input, onPause, getPads = () => navigator.getGamepads?.() || [],
  onConfirm = () => {}, onNav = () => {}) {
  let prev = {};
  return function poll() {
    const pad = [...getPads()].find((p) => p && p.connected);
    if (!pad) { Object.assign(input.pad, { x: 0, y: 0, fire: false }); prev = {}; return; }
    const on = (i) => !!pad.buttons[i]?.pressed;
    const x = deadzone(pad.axes[0] || 0) + on(PAD.right) - on(PAD.left);
    const y = deadzone(pad.axes[1] || 0) + on(PAD.down) - on(PAD.up);
    Object.assign(input.pad, { x, y, fire: on(PAD.fire) });
    if (x || y || on(PAD.fire)) input.source = 'pad';
    if (on(PAD.pause) && !prev.pause) onPause();
    if (on(PAD.fire) && !prev.fire) onConfirm();
    if (on(PAD.autofire) && !prev.auto) input.autofire = !input.autofire;
    const dir = y > 0.5 ? 1 : y < -0.5 ? -1 : 0;
    if (dir && dir !== prev.dir) onNav(dir);
    prev = { dir, fire: on(PAD.fire), pause: on(PAD.pause), auto: on(PAD.autofire) };
  };
}
