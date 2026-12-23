import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame } from '../src/app/game.js';
import { MISSIONS } from '../src/levels/index.js';
import { spawnEnemy } from '../src/core/enemies.js';
import { damageEnemy } from '../src/core/damage.js';
import { applyPickup } from '../src/core/pickups.js';

test('el núcleo del jefe solo se daña sin alas', () => {
  const g = createGame(700);
  const core = spawnEnemy(g, 'bossCore', 210);
  const wing = spawnEnemy(g, 'bossWing', 138);
  damageEnemy(g, core, 50);
  assert.equal(core.hp, 320);
  damageEnemy(g, wing, 999);
  damageEnemy(g, core, 50);
  assert.equal(core.hp, 270);
});

for (const m of MISSIONS) {
  test(`la misión ${m.id} se puede terminar`, () => {
    const g = createGame(760, m);
    for (const id of ['spread', 'missiles', 'laser']) applyPickup(g.ship, id);
    for (let i = 0; i < 60 * 300 && g.status === 'play'; i++) {
      g.ship.safe = 1; // invencible: solo se comprueba el recorrido
      const list = g.enemies.items.filter((e) => e.alive && e.y > 0);
      const t = list.find((e) => !e.guarded);
      const dx = t ? Math.max(-6, Math.min(6, t.x - g.ship.x)) : 0;
      g.step(1 / 60, { drag: { x: dx, y: 0 }, axis: { x: 0, y: 0 }, firing: true, timeScale: 1 });
      g.events.length = 0;
    }
    assert.equal(g.status, 'won');
  });
}


test('el plasma atraviesa y el cristal se parte', () => {
  const g = createGame(700);
  const c = spawnEnemy(g, 'crystal', 210);
  damageEnemy(g, c, 99);
  assert.equal(g.enemies.items.filter((e) => e.alive && e.type === 'splinter').length, 3);
});

test('con la pantalla vacía la siguiente oleada no se hace esperar', () => {
  const g = createGame(700, { waves: [{ at: 40, type: 'fighter', x: 210 }] });
  for (let i = 0; i < 60; i++) g.step(1 / 60, { drag: { x: 0, y: 0 }, axis: { x: 0, y: 0 }, firing: false, timeScale: 1 });
  assert.ok(g.enemies.items.some((e) => e.alive));
});
