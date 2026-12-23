import { createStarfield } from '../render/starfield.js';
import { createShipView } from '../render/shipView.js';
import { createBulletLayer } from '../render/bulletLayer.js';
import { LEVELS } from '../config/quality.js';

/** Monta las capas de dibujo en orden y las actualiza juntas. */
export function createScene(view, textures, game, stress) {
  const sky = createStarfield(textures);
  const shots = createBulletLayer(game.bullets, textures.bolt);
  const load = createBulletLayer(stress.pool, textures.bolt, 10, 22);
  const ship = createShipView(textures);
  view.world.addChild(sky.root, load.root, shots.root, ship.root);
  return {
    draw(alpha, dt) {
      sky.update(dt);
      load.update(alpha);
      shots.update(alpha);
      ship.update(game.ship, alpha, dt);
      view.app.render();
    },
    setQuality(level) {
      view.level = level;
      view.resize();
      sky.setDensity(LEVELS[level].stars);
    },
  };
}
