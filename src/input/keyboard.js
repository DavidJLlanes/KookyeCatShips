const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] };

export function bindKeyboard(input, onPause) {
  const down = new Set();
  const sync = () => {
    let x = 0, y = 0;
    for (const code of down) if (DIRS[code]) { x += DIRS[code][0]; y += DIRS[code][1]; }
    Object.assign(input.keys, { x: Math.sign(x), y: Math.sign(y), fire: down.has('Space') });
  };
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && !e.repeat) return onPause();
    if (!DIRS[e.code] && e.code !== 'Space') return;
    e.preventDefault();
    down.add(e.code);
    input.source = 'keys';
    sync();
  });
  addEventListener('keyup', (e) => { down.delete(e.code); sync(); });
  addEventListener('blur', () => { down.clear(); sync(); });
}
