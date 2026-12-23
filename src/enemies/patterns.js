import { spawnBullet } from '../core/bullets.js';

const shoot = (g, kind, x, y, vx, vy, radius) => {
  const b = spawnBullet(g.shots, x, y, vx, vy);
  if (b) Object.assign(b, { kind, radius });
  return b;
};

/** Los disparos enemigos. Un patrón nuevo es una función más. */
export const PATTERNS = {
  snipe(g, e) {
    const a = Math.atan2(g.ship.y - e.y, g.ship.x - e.x);
    shoot(g, 'orb', e.x, e.y, Math.cos(a) * 250, Math.sin(a) * 250, 6);
  },
  straight(g, e) { shoot(g, 'orb', e.x, e.y + 14, 0, 260, 6); },
  aimed(g, e) {
    const a = Math.atan2(g.ship.y - e.y, g.ship.x - e.x);
    for (const speed of [230, 275, 320]) shoot(g, 'needle', e.x, e.y, Math.cos(a) * speed, Math.sin(a) * speed, 5);
  },
  ring(g, e) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      shoot(g, 'ring', e.x, e.y, Math.cos(a) * 155, Math.sin(a) * 155, 6);
    }
  },
  spiral(g, e) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + e.t * 1.3;
      shoot(g, 'ring', e.x, e.y, Math.cos(a) * 165, Math.sin(a) * 165, 6);
    }
  },
  cross(g, e) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + e.t * 0.6;
      shoot(g, 'needle', e.x, e.y, Math.cos(a) * 190, Math.sin(a) * 190, 5);
    }
  },
  mine(g, e) { shoot(g, 'mine', e.x, e.y, 0, 60, 11); },
};
