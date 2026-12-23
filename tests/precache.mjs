/** Reescribe la lista de archivos de sw.js:  npm run precache */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

export function fileList() {
  const files = ['./', 'index.html', 'manifest.webmanifest'];
  for (const dir of ['src', 'styles', 'vendor', 'icons']) {
    for (const f of readdirSync(dir, { recursive: true })) {
      if (/\.(js|css|png)$/.test(f)) files.push(`${dir}/${f.replaceAll('\\', '/')}`);
    }
  }
  return files.sort();
}

if (process.argv[1]?.endsWith('precache.mjs')) {
  const sw = readFileSync('sw.js', 'utf8');
  const list = `const FILES = ${JSON.stringify(fileList(), null, 2)};`;
  writeFileSync('sw.js', sw.replace(/const FILES = \[[\s\S]*?\];/, () => list));
}
