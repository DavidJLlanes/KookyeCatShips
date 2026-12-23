import { poly, dot, glow } from './canvas.js';

const eye = (g, x, y, r) => glow(g, x, y, r, [[0, '#fff'], [0.4, '#ff5db1'], [1, 'rgba(255,40,140,0)']]);
/** Refleja una lista de puntos para hacer la otra mitad (lienzo de 128). */
const mirror = (pts) => pts.map(([x, y]) => [128 - x, y]);
const both = (g, pts, fill, stroke) => { poly(g, pts, fill, stroke); poly(g, mirror(pts), fill, stroke); };

/** Todos miran hacia abajo, en rojos y morados para no confundirse con tu nave. */
export const ENEMY_ART = {
  fighter(g) {
    both(g, [[58, 40], [8, 20], [20, 62], [56, 78]], '#7a1f4e', '#ff6f91');
    poly(g, [[64, 118], [46, 62], [52, 22], [76, 22], [82, 62]], '#b83267', '#ffb0c4');
    eye(g, 64, 66, 16);
  },
  kamikaze(g) {
    both(g, [[54, 30], [20, 10], [40, 66]], '#a83a12', '#ffb36b');
    poly(g, [[64, 124], [36, 48], [64, 6], [92, 48]], '#e0561c', '#ffd2a0');
    eye(g, 64, 58, 20);
  },
  turret(g) {
    poly(g, [[36, 12], [92, 12], [118, 40], [118, 86], [92, 114], [36, 114], [10, 86], [10, 40]], '#3d2470', '#b58cff', 4);
    both(g, [[10, 46], [2, 52], [2, 76], [10, 82]], '#b58cff');
    dot(g, 64, 62, 30, '#211144');
    poly(g, [[56, 70], [72, 70], [70, 126], [58, 126]], '#8a63d8', '#e0ccff', 2);
    eye(g, 64, 60, 24);
  },
  bomber(g) {
    both(g, [[48, 24], [4, 44], [2, 84], [24, 100], [44, 82]], '#4a1c5e', '#d479ff');
    poly(g, [[44, 6], [84, 6], [100, 44], [92, 104], [64, 124], [36, 104], [28, 44]], '#6b2a86', '#f0b8ff', 4);
    for (const x of [18, 110]) eye(g, x, 72, 12);
    eye(g, 64, 58, 30);
  },
};
