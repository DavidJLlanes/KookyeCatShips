import { shipSvg, BOX } from '../ship/art.js';
import { SHIP } from '../config/ship.js';
import { bake, glow } from './canvas.js';
import { paintFlame, paintStars, paintNebula } from './paint.js';
import { ENEMY_ART } from './enemyArt.js';
import { BOSS_ART } from './bossArt.js';
import { STAGE_ART, STAGE_BOSS_ART } from './stageArt.js';
import { SHOT_ART, PICKUP_STYLE, paintPickup } from './shotArt.js';

async function shipTexture() {
  const scale = (SHIP.width / BOX.w) * 4; // de sobra para pantallas densas
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(shipSvg(scale));
  await img.decode();
  return bake(img.width, img.height, (g) => g.drawImage(img, 0, 0));
}

const map = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)]));

/** Todo lo gráfico se dibuja una vez al cargar. */
export async function makeTextures() {
  return {
    ship: await shipTexture(),
    enemies: {
      ...map({ ...ENEMY_ART, ...STAGE_ART }, (paint) => bake(128, 128, paint)),
      ...map({ ...BOSS_ART, ...STAGE_BOSS_ART }, (paint) => bake(256, 256, (g) => { g.scale(2, 2); paint(g); })),
    },
    shots: map(SHOT_ART, ([w, h, , , paint]) => bake(w, h, paint)),
    pickups: map(PICKUP_STYLE, (style) => bake(96, 96, (g) => paintPickup(g, style))),
    spark: bake(32, 32, (g) => glow(g, 16, 16, 16, [[0, '#fff'], [0.4, '#ffc46b'], [1, 'rgba(255,90,20,0)']])),
    flame: bake(32, 96, paintFlame),
    stars: [1, 2, 3].map((n) => bake(512, 512, (g, w, h) => paintStars(g, w, h, n))),
    nebula: bake(256, 256, paintNebula),
  };
}
