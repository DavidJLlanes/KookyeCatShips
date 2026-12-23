import { Texture } from '../../vendor/pixi.min.mjs';
import { shipSvg, BOX } from '../ship/art.js';
import { SHIP } from '../config/ship.js';
import { paintBolt, paintFlame, paintStars, paintNebula } from './paint.js';

const canvas = (w, h, paint) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  return Texture.from(c);
};

async function shipTexture() {
  const scale = (SHIP.width / BOX.w) * 4; // de sobra para pantallas densas
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(shipSvg(scale));
  await img.decode();
  return canvas(img.width, img.height, (g) => g.drawImage(img, 0, 0));
}

/** Todo lo gráfico se dibuja una vez al cargar. */
export async function makeTextures() {
  return {
    ship: await shipTexture(),
    bolt: canvas(24, 64, paintBolt),
    flame: canvas(32, 96, paintFlame),
    stars: [1, 2, 3].map((n) => canvas(512, 512, (g, w, h) => paintStars(g, w, h, n))),
    nebula: canvas(256, 256, paintNebula),
  };
}
