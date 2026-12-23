import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame } from '../src/app/game.js';
import { spawnEnemy } from '../src/core/enemies.js';
import { damageEnemy, hurtShip } from '../src/core/damage.js';
import { applyPickup } from '../src/core/pickups.js';

const still = { drag: { x: 0, y: 0 }, axis: { x: 0, y: 0 }, firing: true, timeScale: 1 };

test('el cañón derriba a un caza que tiene delante', () => {
  const g = createGame(700);
  g.level = [{ at: 999, type: 'fighter', x: 0 }];
  const e = spawnEnemy(g, 'fighter', g.ship.x);
  e.y = 470;
  e.hp = 2;
  for (let i = 0; i < 60; i++) g.step(1 / 60, still);
  assert.equal(g.score, 100);
});

test('el escudo absorbe antes que el casco', () => {
  const g = createGame(700);
  const e = spawnEnemy(g, 'bomber', 200);
  damageEnemy(g, e, 30);
  assert.deepEqual([e.shield, e.hp], [0, 74]);
});

test('las mejoras suben de nivel y un golpe quita uno', () => {
  const g = createGame(700);
  applyPickup(g.ship, 'spread');
  applyPickup(g.ship, 'spread');
  hurtShip(g);
  assert.deepEqual([g.ship.weapons.spread, g.ship.hull], [1, 4]);
  hurtShip(g); // sigue a salvo
  assert.equal(g.ship.hull, 4);
});

test('sin casco se pierde y reiniciar lo deja como nuevo', () => {
  const g = createGame(700);
  for (let i = 0; i < 5; i++) { g.ship.safe = 0; hurtShip(g); }
  assert.equal(g.status, 'lost');
  g.reset();
  assert.deepEqual([g.status, g.ship.hull, g.score], ['play', 5, 0]);
});

test('la misión se puede ganar y dura unos dos minutos', () => {
  const g = createGame(760);
  for (const id of ['spread', 'missiles', 'laser']) applyPickup(g.ship, id);
  for (let i = 0; i < 60 * 200 && g.status === 'play'; i++) {
    g.ship.safe = 1; // invencible: solo se comprueba el recorrido
    const target = g.enemies.items.find((e) => e.alive && e.y > 0);
    const dx = target ? Math.max(-6, Math.min(6, target.x - g.ship.x)) : 0;
    g.step(1 / 60, { ...still, drag: { x: dx, y: 0 } });
    g.events.length = 0;
  }
  assert.equal(g.status, 'won');
  assert.ok(g.time > 100 && g.time < 150, `duración ${g.time}`);
});
