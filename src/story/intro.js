import { sky, rays } from './scenery.js';

const bolt = `<path d="M196 8 L150 120 L206 150 L132 250 L190 272 L150 430 L236 268 L184 240 L262 140 L202 118 L250 16 Z"
  fill="#e9fdff" stroke="#46c8ff" stroke-width="9" stroke-linejoin="round"/>`;
const waves = [40, 70, 100].map((r) =>
  `<circle cx="270" cy="130" r="${r}" fill="none" stroke="#4dff9a" stroke-width="5" opacity="${1 - r / 130}"/>`).join('');

/** `ships` son [x, y, tamaño, giro] de cada nave que aparece. */
export default [
  { caption: 'El salto duró un segundo de más.', shout: '¡KRRAAK!', ships: [[132, 292, 0.45, 32]],
    art: sky('#0a0f2c') + rays(180, 190, '#7fe7ff') + bolt },
  { caption: 'Al otro lado no había nada conocido. Ni un solo faro.', shout: '…', ships: [[170, 270, 0.4, 68]],
    art: `${sky('#05060f')}<circle cx="300" cy="420" r="150" fill="#3a2350"/><circle cx="270" cy="390" r="24" fill="#2b1a3d"/>
      <g fill="#8a93a8" opacity=".5"><circle cx="105" cy="300" r="16"/><circle cx="76" cy="322" r="23"/><circle cx="38" cy="338" r="30"/></g>` },
  { caption: 'Entonces, una señal. Otros pilotos, igual de perdidos.', shout: '¡BIP, BIP!',
    ships: [[110, 320, 0.4, 40], [270, 130, 0.16, 210]], art: sky('#06121c') + waves },
  { caption: '—Volveremos a casa. Juntos.', shout: '¡VAMOS!',
    ships: [[180, 290, 0.42, 0], [80, 350, 0.28, 0], [280, 350, 0.28, 0]],
    art: `${sky('#101a4a')}${rays(180, 80, '#ffe27a')}<circle cx="180" cy="80" r="34" fill="#fff6c8"/>` },
];
