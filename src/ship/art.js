import { HALF } from './artWing.js';
import { HULL } from './artHull.js';
import { GRADIENTS } from './artColors.js';

/** Recorte del dibujo dentro del lienzo de diseño (400 × 460). */
export const BOX = { x: 45, y: 14, w: 310, h: 382 };
/** Dónde salen las llamas, en coordenadas del diseño. */
export const ENGINES = [{ x: 178, y: 382 }, { x: 222, y: 382 }];
export const CENTER = { x: 200, y: 220 };

export function shipSvg(scale) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}"
    width="${Math.round(BOX.w * scale)}" height="${Math.round(BOX.h * scale)}">
    <defs>${GRADIENTS}</defs><g>${HALF}</g><g transform="translate(400 0) scale(-1 1)">${HALF}</g>${HULL}</svg>`;
}
