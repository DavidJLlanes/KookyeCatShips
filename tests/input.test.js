import test from 'node:test';
import assert from 'node:assert/strict';
import { createInput } from '../src/input/state.js';
import { readIntent } from '../src/core/intent.js';
import { createGamepad, deadzone } from '../src/input/gamepad.js';

test('tocar dispara y levantar el dedo ralentiza', () => {
  const input = createInput();
  input.source = 'touch';
  input.touching = true;
  assert.equal(readIntent(input, 1).firing, true);
  input.touching = false;
  const out = readIntent(input, 1);
  assert.equal(out.firing, false);
  assert.ok(out.timeScale < 1);
});

test('mando: joystick, A, Menú y zona muerta', () => {
  const input = createInput();
  const buttons = Array.from({ length: 17 }, () => ({ pressed: false }));
  buttons[0].pressed = true;
  buttons[9].pressed = true;
  let pauses = 0;
  const poll = createGamepad(input, () => pauses++, () => [{ connected: true, axes: [1, 0.05], buttons }]);
  poll();
  poll();
  assert.deepEqual(input.pad, { x: 1, y: 0, fire: true });
  assert.equal(pauses, 1);
  assert.equal(deadzone(0.1), 0);
});
