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
