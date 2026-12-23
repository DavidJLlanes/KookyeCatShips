import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileList } from './precache.mjs';
import { TRACKS } from '../src/audio/music/tracks.js';

test('la copia sin conexión tiene todos los archivos (si falla: npm run precache)', () => {
  const sw = readFileSync('sw.js', 'utf8');
  const listed = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1]);
  assert.deepEqual(listed, fileList());
});

test('los iconos del manifiesto existen', () => {
  const { icons } = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
  for (const i of icons) assert.ok(existsSync(i.src), i.src);
});

test('cada compás de la música tiene 16 pasos', () => {
  for (const t of Object.values(TRACKS)) assert.deepEqual([t.bass.length, t.lead.length], [16, 16]);
});
