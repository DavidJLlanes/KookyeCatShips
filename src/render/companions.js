import { Container, Graphics } from '../../vendor/pixi.min.js';

/** Lo que aporta la flota, a la vista: el dron y el escudo. */
export function createCompanions() {
  const root = new Container();
  const drones = [1, -1].map((side) => Object.assign(new Graphics()
    .poly([0, -10, 9, 6, 0, 2, -9, 6]).fill(0x1f7a52).stroke({ width: 1.5, color: 0x4dff9a })
    .circle(0, 0, 2.5).fill(0xffffff), { side }));
  const shield = new Graphics().circle(0, 0, 44).stroke({ width: 2, color: 0x7fe7ff });
  root.addChild(shield, ...drones);
  return {
    root,
    update(ship, t) {
      drones.forEach((d, i) => {
        d.visible = (ship.weapons.drone || 0) > i;
        d.position.set(d.side * (46 + Math.sin(t * 3) * 3), -4 + Math.cos(t * 4 + i) * 3);
      });
      shield.visible = ship.shield > 0;
      shield.alpha = 0.5 + Math.sin(t * 5) * 0.2;
    },
  };
}
