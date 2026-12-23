import { sky, rays } from './scenery.js';

const wreck = [[90, 90], [160, 60], [250, 100], [210, 160], [120, 170]].map(([x, y], i) =>
  `<path d="M${x} ${y} l${30 + i * 4} 8 l-14 ${28 - i * 2} l-22 -10 z" fill="#63204f" stroke="#ff91b8" stroke-width="3"/>`).join('');

export default [
  { caption: 'El Guardián cayó. La grieta quedó abierta.', shout: '¡BOOOM!', ships: [[180, 330, 0.4, 0]],
    art: sky('#1a0a22') + rays(180, 120, '#ff9d4f') + wreck },
];
