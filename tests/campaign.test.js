import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/core/campaign.js';
import { NODES, nodeById } from '../src/journey/map.js';
import { MISSIONS } from '../src/levels/index.js';
import { starsFor, record } from '../src/core/progress.js';
import { loadSave, writeSave } from '../src/storage/save.js';
import { createGame } from '../src/app/game.js';
import { hurtShip } from '../src/core/damage.js';

const memory = (value) => {
  const map = new Map(value ? [['kookyecat-ships', value]] : []);
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
};

test('el mapa está bien conectado y sus misiones existen', () => {
  const seen = new Set(['start']);
  for (const n of NODES) {
    if (n.mission) assert.ok(MISSIONS.some((m) => m.id === n.mission), n.mission);
    for (const id of n.next) { assert.ok(nodeById(id)); seen.add(id); }
  }
  assert.equal(seen.size, NODES.length);
});

test('ganar avanza y caer devuelve al punto seguro sin perder lo reunido', () => {
  const c = C.freshCampaign();
  C.finishMission(c, nodeById('start'), { won: true, score: 2000, hull: 3 });
  assert.deepEqual([c.at, c.hull, c.crystals], ['start', 3, 20]);
  C.finishMission(c, nodeById('sos1'), { won: true, score: 1000, hull: 3 });
  C.arrive(c, 'dock1');
  C.finishMission(c, nodeById('fleet'), { won: false, score: 500, hull: 0 });
  assert.deepEqual([c.at, c.hull, c.crystals, c.pilots], ['dock1', 5, 35, ['nova']]);
});

test('el taller cobra, mejora la nave y no fía', () => {
  const c = C.freshCampaign();
  assert.equal(C.buy(c, 'spread'), false);
  c.crystals = 150;
  assert.equal(C.buy(c, 'spread'), true);
  assert.equal(C.buy(c, 'hull'), true);
  assert.deepEqual([c.crystals, C.loadout(c).weapons.spread, C.loadout(c).maxHull], [0, 1, 6]);
});

test('un golpe no quita lo comprado y el escudo para el primero', () => {
  const g = createGame(700);
  g.reset(undefined, { hull: 5, maxHull: 5, shield: 1, weapons: { central: 1, spread: 1 } });
  hurtShip(g);
  assert.deepEqual([g.ship.hull, g.ship.shield], [5, 0]);
  g.ship.safe = 0;
  hurtShip(g);
  assert.deepEqual([g.ship.hull, g.ship.weapons.spread], [4, 1]);
});

test('el progreso se guarda y los récords no empeoran', () => {
  const store = memory();
  const save = loadSave(store);
  record(save, 'm1', { score: 500, stars: starsFor(true, 0) });
  record(save, 'm1', { score: 100, stars: 1 });
  save.campaign.crystals = 42;
  writeSave(save, store);
  const back = loadSave(store);
  assert.deepEqual([back.missions.m1, back.campaign.crystals], [{ best: 500, stars: 3 }, 42]);
});

test('el guardado anterior se convierte sin perder récords', () => {
  const old = JSON.stringify({ version: 1, missions: { m1: { best: 7600, stars: 3 } }, seen: { intro: true } });
  const save = loadSave(memory(old));
  assert.deepEqual([save.campaign.crystals, save.seen.intro, save.missions.m1.stars], [76, true, 3]);
});

test('sin almacenamiento se juega igual', () => {
  const broken = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
  assert.deepEqual(loadSave(broken).missions, {});
  assert.equal(writeSave({}, broken), false);
});
