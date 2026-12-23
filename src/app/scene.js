import { Container } from '../../vendor/pixi.min.js';
import { createStarfield } from '../render/starfield.js';
import { createShipView } from '../render/shipView.js';
import { createBulletLayer } from '../render/bulletLayer.js';
import { createEnemyLayer, createPickupLayer } from '../render/entityLayer.js';
import { createParticles } from '../fx/particles.js';
import { react } from '../fx/react.js';
import { LEVELS } from '../config/quality.js';

/** Monta las capas de dibujo en orden y las actualiza juntas. */
export function createScene(view, textures, game, stress) {
  const sky = createStarfield(textures);
  const particles = createParticles(textures.spark);
  const layers = [
    createBulletLayer(stress.pool, textures.shots),
    createPickupLayer(game.pickups, textures),
    createEnemyLayer(game.enemies, textures),
    createBulletLayer(game.bullets, textures.shots),
  ];
  const shots = createBulletLayer(game.shots, textures.shots, { fallback: 'orb', additive: false });
  const ship = createShipView(textures);
  const field = new Container(); // lo que se sacude
  field.addChild(...layers.map((l) => l.root), ship.root, particles.root, shots.root);
  view.world.addChild(sky.root, field);
  let shake = 0;
  return {
    events(list) { shake = Math.max(shake, react(list, particles)); },
    clear: () => particles.clear(),
    draw(alpha, dt) {
      sky.update(dt);
      for (const l of layers) l.update(alpha);
      shots.update(alpha);
      ship.update(game.ship, alpha, dt);
      particles.update(dt);
      shake = Math.max(0, shake - dt * 40);
      field.position.set((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      view.app.render();
    },
    setQuality(level) {
      view.level = level;
      view.resize();
      sky.setDensity(LEVELS[level].stars);
      particles.amount = LEVELS[level].sparks;
    },
  };
}
