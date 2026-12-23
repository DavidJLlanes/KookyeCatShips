import { Container, Sprite } from '../../vendor/pixi.min.js';
import { SHOT_ART } from './shotArt.js';

/** Un sprite fijo por cada hueco de la reserva: cambia de textura según el proyectil. */
export function createBulletLayer(pool, textures, { fallback = 'bolt', additive = true } = {}) {
  const root = new Container();
  const sprites = pool.items.map(() => {
    const s = new Sprite(textures[fallback]);
    s.anchor.set(0.5);
    if (additive) s.blendMode = 'add';
    s.visible = false;
    root.addChild(s);
    return s;
  });
  return {
    root,
    update(alpha) {
      pool.items.forEach((b, i) => {
        const s = sprites[i];
        s.visible = b.alive;
        if (!b.alive) return;
        const kind = b.kind || fallback;
        const [, , w, h] = SHOT_ART[kind];
        s.texture = textures[kind];
        s.width = w;
        s.height = h;
        s.rotation = kind === 'bolt' || kind === 'missile' ? Math.atan2(b.vx, -b.vy) : 0;
        s.position.set(b.px + (b.x - b.px) * alpha, b.py + (b.y - b.py) * alpha);
      });
    },
  };
}
