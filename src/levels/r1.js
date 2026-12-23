import { row, item, mission } from './waves.js';

/** Rescate de Nova, alrededor de un minuto. */
export default mission(
  row(2, 'kamikaze', [100, 320], 0.6),
  item(5, 'spread'),
  row(9, 'fighter', [80, 180, 280, 340], 0.5),
  row(18, 'turret', [210]),
  row(24, 'kamikaze', [60, 360, 160, 260], 0.8),
  item(32, 'missiles'),
  row(36, 'fighter', [330, 250, 170, 90], 0.4),
  row(46, 'turret', [90, 330]),
);
