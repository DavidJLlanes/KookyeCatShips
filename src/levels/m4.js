import { row, item, mission } from './waves.js';

/** Misión 4: la escolta y el Guardián de la grieta. */
export default mission(
  item(1, 'spread'),
  row(3, 'fighter', [90, 330, 150, 270], 0.4),
  item(8, 'missiles'),
  row(13, 'kamikaze', [60, 360, 210], 0.7),
  item(18, 'laser'),
  item(24, 'spread'),
  row(30, 'bossCore', [210]),
  row(30, 'bossWing', [138, 282]),
  item(55, 'repair'),
  item(75, 'missiles'),
  item(90, 'repair'),
);
