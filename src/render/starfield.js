import { Container, Sprite, TilingSprite } from '../../vendor/pixi.min.js';
import { WORLD_W, MAX_H } from '../config/world.js';

const SPEEDS = [22, 55, 120];

/** Fondo con tres profundidades de estrellas y una nebulosa. */
export function createStarfield(textures) {
  const root = new Container();
  const nebula = new Sprite(textures.nebula);
  nebula.anchor.set(0.5);
  nebula.scale.set(3);
  const layers = textures.stars.map((texture) => new TilingSprite({ texture, width: WORLD_W, height: MAX_H }));
  root.addChild(nebula, ...layers);
  let y = 200;
  return {
    root,
    update(dt) {
      layers.forEach((l, i) => { l.tilePosition.y = (l.tilePosition.y + SPEEDS[i] * dt) % 512; });
      y = y > MAX_H + 400 ? -400 : y + 12 * dt;
      nebula.position.set(WORLD_W * 0.65, y);
    },
    tint(color) { nebula.tint = color; },
    setDensity(amount) {
      layers[0].visible = amount > 0.5;
      nebula.visible = amount > 0.5;
      layers[2].alpha = amount;
    },
  };
}
