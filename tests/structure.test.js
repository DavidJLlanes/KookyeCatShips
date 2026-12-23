import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

test('ningún archivo de código pasa de 100 líneas', () => {
  for (const dir of ['src', 'styles', 'tests']) {
    for (const f of readdirSync(dir, { recursive: true })) {
      if (!/\.(js|css)$/.test(f)) continue;
      const lines = readFileSync(`${dir}/${f}`, 'utf8').trimEnd().split('\n').length;
      assert.ok(lines <= 100, `${dir}/${f}: ${lines} líneas`);
    }
  }
});

test('todos los módulos se pueden importar y todo id de la página existe', async () => {
  for (const f of readdirSync('src', { recursive: true })) {
    if (f.endsWith('.js') && f !== 'main.js') await import(`../src/${f}`);
  }
  const html = readFileSync('index.html', 'utf8');
  for (const f of readdirSync('src/ui')) {
    for (const [, id] of readFileSync(`src/ui/${f}`, 'utf8').matchAll(/\$\('([\w-]+)'\)/g)) {
      assert.ok(html.includes(`id="${id}"`), `falta #${id}`);
    }
  }
});
