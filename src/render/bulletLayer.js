import { Container, Sprite } from '../../vendor/pixi.min.mjs';

/** Un sprite fijo por cada hueco de la reserva: solo se mueven y se ocultan. */
export function createBulletLayer(pool, texture, width = 12, height = 32) {
  const root = new Container();
  const sprites = pool.items.map(() => {
    const s = new Sprite(texture);
    s.anchor.set(0.5);
    s.width = width;
    s.height = height;
    s.blendMode = 'add';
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
        if (b.alive) s.position.set(b.px + (b.x - b.px) * alpha, b.py + (b.y - b.py) * alpha);
      });
    },
  };
}
