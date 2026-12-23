import { sky, rays } from './scenery.js';

const ice = [[40, 120], [250, 90], [300, 260], [60, 330], [180, 170]].map(([x, y], i) =>
  `<path d="M${x} ${y} l${22 + i * 4} -30 l26 34 l-14 ${30 + i * 3} l-30 -6 z" fill="#4f9fd0" stroke="#e8fbff" stroke-width="3"/>`).join('');
const cloud = [[60, 110, 90], [260, 80, 110], [180, 200, 80], [330, 300, 100]].map(([x, y, r]) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#b3263d" opacity=".35"/>`).join('');
const fleet = [[180, 280, 0.36, 0], [80, 340, 0.24, 0], [280, 340, 0.24, 0]];
const panel = (caption, shout, art) => ({ caption, shout, art, ships: fleet });

/** Entrada y final de cada etapa a partir de la segunda (índice de etapa). */
export const STAGE_STORY = {
  1: {
    intro: [panel('Al otro lado de la grieta, todo era hielo.', '¡BRRR!', sky('#06182c') + ice)],
    outro: [panel('El Coloso se hizo añicos. Casa ya aparecía en las cartas.', '¡CRAAAC!', sky('#0a2038') + rays(180, 130, '#bfefff') + ice)],
  },
  2: {
    intro: [panel('Solo quedaba una nube roja entre ellos y casa.', '…', sky('#1c0610') + cloud)],
    outro: [panel('La Reina cayó y, tras la niebla, brilló una estrella conocida.', '¡EN CASA!',
      `${sky('#101a4a')}${rays(180, 100, '#ffe27a')}<circle cx="180" cy="100" r="46" fill="#fff6c8"/>`)],
  },
};
