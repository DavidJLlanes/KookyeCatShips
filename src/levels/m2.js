import { row, item, mission } from './waves.js';

/** Misión 2: oleadas de kamikazes entre el fuego de las torretas. */
export default mission(
  row(2, 'kamikaze', [90, 330, 210], 0.8),
  item(6, 'missiles'),
  row(10, 'fighter', [60, 140, 220, 300, 370], 0.4),
  row(19, 'turret', [100, 320]),
  row(23, 'kamikaze', [40, 380, 110, 310], 0.9),
  item(32, 'spread'),
  row(36, 'fighter', [340, 270, 200, 130, 60], 0.5),
  row(46, 'bomber', [210]),
  row(52, 'kamikaze', [60, 360], 0.5),
  item(58, 'repair'),
  item(62, 'laser'),
  row(66, 'turret', [70, 210, 350], 0.8),
  row(78, 'fighter', [100, 320, 160, 260], 0.5),
  row(84, 'kamikaze', [50, 370, 130, 290, 210, 90], 0.6),
  item(92, 'spread'),
  row(96, 'bomber', [140, 280], 4),
);
