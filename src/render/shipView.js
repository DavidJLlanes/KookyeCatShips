import { Container, Sprite, Graphics } from '../../vendor/pixi.min.js';
import { BOX, CENTER, ENGINES } from '../ship/art.js';
import { SHIP } from '../config/ship.js';
import { createAttachments } from './attachments.js';
import { createCompanions } from './companions.js';

/** La nave con sus llamas, sus piezas acopladas y el rayo. */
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
  const extras = createAttachments();
  const beam = new Graphics().rect(-9, -1000, 18, 960).fill({ color: 0x3aa8ff, alpha: 0.55 })
    .rect(-3, -1000, 6, 960).fill(0xffffff);
  beam.blendMode = 'add';
  root.addChild(beam, ...flames, body, extras.root);
  const friends = createCompanions();
  root.addChild(friends.root);
  let t = 0;
  return {
    root,
    update(ship, alpha, dt) {
      t += dt;
      root.position.set(ship.px + (ship.x - ship.px) * alpha, ship.py + (ship.y - ship.py) * alpha);
      const lean = Math.max(-1, Math.min(1, (ship.x - ship.px) / 6));
      root.scale.x += (1 - Math.abs(lean) * 0.18 - root.scale.x) * 0.2; // alabeo al girar
      root.visible = ship.hull > 0;
      root.alpha = ship.safe > 0 && Math.sin(t * 40) > 0 ? 0.35 : 1; // parpadea a salvo
      beam.visible = ship.beam > 0;
      beam.scale.x = 0.85 + Math.sin(t * 60) * 0.15;
      extras.update(ship.weapons, dt);
      friends.update(ship, t);
      const boost = ship.y < ship.py ? 1.35 : 1;
      flames.forEach((f, i) => { f.width = 9; f.height = (24 + Math.sin(t * 45 + i) * 3) * boost; });
    },
  };
}
