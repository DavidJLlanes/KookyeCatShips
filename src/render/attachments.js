import { Container, Graphics } from '../../vendor/pixi.min.js';

const SKIN = { fill: 0x2a3a78, line: 0x9fb4ff };
const gun = () => new Graphics()
  .roundRect(-3, -9, 6, 18, 2).fill(SKIN.fill).stroke({ width: 1.5, color: SKIN.line })
  .rect(-1.5, -15, 3, 7).fill(0x4dff9a);
const pod = () => new Graphics()
  .roundRect(-3, -6, 6, 12, 2).fill(0x56627f).stroke({ width: 1.5, color: 0xc3cee8 })
  .circle(0, -6, 2.5).fill(0xff8a2a);
const barrel = () => new Graphics()
  .roundRect(-4, -8, 8, 16, 2).fill(0x8d9cc0).stroke({ width: 1.5, color: 0xeef3ff })
  .rect(-2, -14, 4, 7).fill(0xff8a2a);
const coil = () => new Graphics()
  .circle(0, 0, 6).fill(0x2a0c4c).stroke({ width: 2, color: 0xd98bff }).circle(0, 0, 2.5).fill(0xffffff);
const emitter = () => new Graphics()
  .poly([0, -12, 8, 0, 0, 12, -8, 0]).fill({ color: 0x0d2b55 }).stroke({ width: 2, color: 0x5fd8ff })
  .circle(0, 0, 3.5).fill(0xffffff);

/** Las piezas que se acoplan a la nave con cada mejora: entran volando desde fuera. */
export function createAttachments() {
  const root = new Container();
  const mounts = [];
  const add = (weapon, level, make, x, y) => {
    const node = make();
    node.visible = false;
    root.addChild(node);
    mounts.push({ weapon, level, node, x, y, t: 0 });
  };
  for (const s of [-1, 1]) {
    add('spread', 1, gun, s * 23, 0);
    add('spread', 3, gun, s * 35, 11);
    add('missiles', 1, pod, s * 17, 20);
    add('missiles', 3, pod, s * 28, 22);
  }
  add('central', 2, barrel, 0, -30);
  add('laser', 1, emitter, 0, 2);
  add('plasma', 1, coil, 0, -20);
  return {
    root,
    update(weapons, dt) {
      for (const m of mounts) {
        const on = (weapons[m.weapon] || 0) >= m.level;
        m.t = on ? Math.min(1, m.t + dt * 2.5) : 0;
        m.node.visible = on;
        const away = (1 - m.t) ** 2;
        m.node.position.set(m.x * (1 + away * 3), m.y + away * 60);
        m.node.scale.set(1 + away);
      }
    },
  };
}
