import { Container, Sprite, Graphics } from '../../vendor/pixi.min.js';
import { ENEMIES } from '../enemies/registry.js';

const lerp = (a, b, t) => a + (b - a) * t;

function layer(pool, make, apply) {
  const root = new Container();
  const views = pool.items.map(() => {
    const view = make();
    view.node.visible = false;
    root.addChild(view.node);
    return view;
  });
  return {
    root,
    update(alpha) {
      pool.items.forEach((it, i) => {
        const v = views[i];
        v.node.visible = it.alive;
        if (!it.alive) return;
        v.node.position.set(lerp(it.px, it.x, alpha), lerp(it.py, it.y, alpha));
        apply(v, it);
      });
    },
  };
}

export const createEnemyLayer = (pool, textures) => layer(pool, () => {
  const node = new Container();
  const body = new Sprite();
  body.anchor.set(0.5);
  const shield = new Graphics().circle(0, 0, 44).stroke({ width: 3, color: 0x7fe7ff });
  node.addChild(body, shield);
  return { node, body, shield };
}, (v, e) => {
  v.body.texture = textures.enemies[e.type];
  v.body.width = v.body.height = ENEMIES[e.type].radius * 2.5;
  v.body.tint = e.flash > 0 ? 0xff8080 : 0xffffff;
  v.shield.visible = e.shield > 0 || e.guarded;
  v.shield.scale.set(ENEMIES[e.type].radius / 34);
  v.shield.alpha = e.guarded ? 0.6 : 0.35 + 0.5 * (e.shield / (ENEMIES[e.type].shield || 1));
});

export const createPickupLayer = (pool, textures) => layer(pool, () => {
  const node = new Sprite();
  node.anchor.set(0.5);
  return { node };
}, (v, p) => {
  v.node.texture = textures.pickups[p.kind];
  v.node.width = v.node.height = 44 + Math.sin(p.t * 6) * 4;
});
