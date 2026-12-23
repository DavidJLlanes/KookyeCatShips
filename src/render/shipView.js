import { Container, Sprite } from '../../vendor/pixi.min.mjs';
import { BOX, CENTER, ENGINES } from '../ship/art.js';
import { SHIP } from '../config/ship.js';

/** La nave con sus llamas. Las mejoras futuras se añadirán como hijos de este contenedor. */
export function createShipView(textures) {
  const root = new Container();
  const k = SHIP.width / BOX.w;
  const body = new Sprite(textures.ship);
  body.anchor.set((CENTER.x - BOX.x) / BOX.w, (CENTER.y - BOX.y) / BOX.h);
  body.width = SHIP.width;
  body.height = BOX.h * k;
  const flames = ENGINES.map((e) => {
    const f = new Sprite(textures.flame);
    f.anchor.set(0.5, 0.12);
    f.blendMode = 'add';
    f.position.set((e.x - CENTER.x) * k, (e.y - CENTER.y) * k);
    return f;
  });
  root.addChild(...flames, body);
  let t = 0;
  return {
    root,
    update(ship, alpha, dt) {
      t += dt;
      root.position.set(ship.px + (ship.x - ship.px) * alpha, ship.py + (ship.y - ship.py) * alpha);
      const lean = Math.max(-1, Math.min(1, (ship.x - ship.px) / 6));
      root.scale.x += (1 - Math.abs(lean) * 0.18 - root.scale.x) * 0.2; // alabeo al girar
      const boost = ship.y < ship.py ? 1.35 : 1;
      flames.forEach((f, i) => { f.width = 9; f.height = (24 + Math.sin(t * 45 + i) * 3) * boost; });
    },
  };
}
