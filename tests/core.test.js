import test from 'node:test';
import assert from 'node:assert/strict';
import { createClock } from '../src/core/clock.js';
import { createPool } from '../src/core/pool.js';
import { moveShip } from '../src/core/movement.js';
import { createGame } from '../src/app/game.js';
import { createQuality } from '../src/core/quality.js';

const still = { drag: { x: 0, y: 0 }, axis: { x: 0, y: 0 }, firing: false, timeScale: 1 };

test('el reloj da los mismos pasos a 60 y a 120 Hz', () => {
  for (const hz of [60, 120]) {
    const clock = createClock();
    let n = 0;
    for (let i = 0; i < hz; i++) clock.advance(1 / hz, () => n++);
    assert.equal(n, 60);
  }
});

test('la reserva no crece y reutiliza', () => {
  const pool = createPool(2, () => ({}));
  const a = pool.take();
  pool.take();
  assert.equal(pool.take(), null);
  pool.free(a);
  assert.equal(pool.take(), a);
});

test('la nave no se sale de la pantalla', () => {
  const ship = { x: 10, y: 10 };
  moveShip(ship, { drag: { x: -999, y: 999 }, axis: { x: 0, y: 0 } }, 1 / 60,
    { width: 420, height: 700, margin: 24, speed: 400 });
  assert.deepEqual([ship.x, ship.y], [24, 676]);
});

test('el cañón dispara con su cadencia', () => {
  const game = createGame(700);
  for (let i = 0; i < 60; i++) game.step(1 / 60, { ...still, firing: true });
  const alive = game.bullets.items.filter((b) => b.alive).length;
  assert.ok(alive >= 3 && alive <= 6, `balas: ${alive}`);
});

test('la calidad baja si no se llega a 60 fps', () => {
  const q = createQuality();
  for (let i = 0; i < 180; i++) q.frame(1 / 30);
  assert.equal(q.level, 1);
});
