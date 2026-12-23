import { Container, Graphics } from '../../vendor/pixi.min.js';

/** Lo que aporta la flota, a la vista: el dron y el escudo. */
export function createCompanions() {
  const root = new Container();
  const drone = new Graphics()
    .poly([0, -10, 9, 6, 0, 2, -9, 6]).fill(0x1f7a52).stroke({ width: 1.5, color: 0x4dff9a })
    .circle(0, 0, 2.5).fill(0xffffff);
  const shield = new Graphics().circle(0, 0, 44).stroke({ width: 2, color: 0x7fe7ff });
  root.addChild(shield, drone);
  return {
    root,
    update(ship, t) {
      drone.visible = !!ship.weapons.drone;
      drone.position.set(46 + Math.sin(t * 3) * 3, -4 + Math.cos(t * 4) * 3);
      shield.visible = ship.shield > 0;
      shield.alpha = 0.5 + Math.sin(t * 5) * 0.2;
    },
  };
}
