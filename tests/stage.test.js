import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame } from '../src/app/game.js';
import { MISSIONS } from '../src/levels/index.js';
import { spawnEnemy } from '../src/core/enemies.js';
import { damageEnemy } from '../src/core/damage.js';
import { applyPickup } from '../src/core/pickups.js';
import { starsFor, record, isOpen } from '../src/core/progress.js';
import { loadSave, writeSave } from '../src/storage/save.js';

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
  test(`la misión "${m.name}" se puede terminar`, () => {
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

const memory = () => {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
};

test('el progreso se guarda, no empeora y abre la siguiente', () => {
  const store = memory();
  const save = loadSave(store);
  assert.equal(isOpen(save, MISSIONS, 1), false);
  record(save, 'm1', { score: 500, stars: starsFor(true, 5, 5) });
  record(save, 'm1', { score: 100, stars: 1 });
  writeSave(save, store);
  const back = loadSave(store);
  assert.deepEqual(back.missions.m1, { best: 500, stars: 3 });
  assert.equal(isOpen(back, MISSIONS, 1), true);
});

test('sin almacenamiento se juega igual', () => {
  const broken = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
  assert.deepEqual(loadSave(broken).missions, {});
  assert.equal(writeSave({}, broken), false);
});
