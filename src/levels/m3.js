import { row, item, mission } from './waves.js';

/** Misión 3: la flota enemiga, con bombarderos en cabeza. */
export default mission(
  item(1, 'spread'),
  row(3, 'fighter', [80, 340, 140, 280, 210], 0.4),
  row(10, 'bomber', [210]),
  item(14, 'missiles'),
  row(20, 'turret', [80, 340]),
  row(24, 'fighter', [150, 270, 100, 320], 0.5),
  row(34, 'kamikaze', [60, 360, 110, 310, 160, 260], 0.5),
  item(42, 'repair'),
  row(46, 'bomber', [110, 310], 1),
  item(52, 'laser'),
  item(68, 'repair'),
  row(60, 'turret', [120, 210, 300], 0.6),
  row(64, 'kamikaze', [40, 380], 0.3),
  row(74, 'fighter', [60, 130, 200, 270, 340], 0.3),
  item(80, 'spread'),
  row(84, 'fighter', [340, 270, 200, 130, 60], 0.3),
  item(90, 'repair'),
  row(94, 'bomber', [120, 300], 3),
  row(100, 'kamikaze', [70, 350, 210], 1.2),
);
