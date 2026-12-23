import { createComic } from '../ui/comic.js';
import { createEnd } from '../ui/end.js';
import panel1 from '../story/panel1.js';

/** Viñeta inicial y fin de partida: mientras hay una abierta, el juego espera. */
export function createScreens({ input, onRetry }) {
  const clear = () => Object.assign(input, { touching: false, source: 'none', drag: { x: 0, y: 0 } });
  const comic = createComic(clear);
  const end = createEnd(() => { clear(); onRetry(); });
  comic.show(panel1);
  return {
    end,
    get blocking() { return comic.open; },
    confirm() { comic.close(); end.retry(); },
  };
}
