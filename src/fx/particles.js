import { Container, Sprite } from '../../vendor/pixi.min.js';
import { createPool } from '../core/pool.js';

/** Chispas y fogonazos. `amount` baja con la calidad. */
export function createParticles(texture) {
  const pool = createPool(260, () => ({}));
  const root = new Container();
  const sprites = pool.items.map(() => {
    const s = new Sprite(texture);
    s.anchor.set(0.5);
    s.blendMode = 'add';
    s.visible = false;
    root.addChild(s);
    return s;
  });
  const emit = (x, y, speed, size, life) => {
    const p = pool.take();
    if (!p) return;
    const a = Math.random() * Math.PI * 2, v = speed * (0.3 + Math.random() * 0.7);
    Object.assign(p, { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, size, life, age: 0 });
  };
  return {
    root,
    amount: 1,
    burst(x, y, count, speed, size) {
      for (let i = 0; i < Math.ceil(count * this.amount); i++) emit(x, y, speed, size, 0.3 + Math.random() * 0.35);
      emit(x, y, 0, size * 5, 0.22); // fogonazo central, también en calidad baja
    },
    clear() { pool.items.forEach(pool.free); },
    update(dt) {
      pool.items.forEach((p, i) => {
        const s = sprites[i];
        if (p.alive && (p.age += dt) >= p.life) pool.free(p);
        s.visible = p.alive;
        if (!p.alive) return;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const left = 1 - p.age / p.life;
        s.position.set(p.x, p.y);
        s.width = s.height = p.size * (0.4 + left);
        s.alpha = left;
      });
    },
  };
}
