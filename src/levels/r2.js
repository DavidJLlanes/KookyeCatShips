import { row, item, mission } from './waves.js';

/** Rescate de Bruno: el carguero está rodeado. */
export default mission(
  item(2, 'spread'),
  row(3, 'fighter', [120, 300, 80, 340], 0.4),
  row(11, 'bomber', [210]),
  item(18, 'missiles'),
  row(24, 'kamikaze', [50, 370, 120, 300], 0.6),
  row(32, 'turret', [100, 320]),
  item(40, 'repair'),
  row(44, 'fighter', [60, 150, 270, 360], 0.3),
  row(52, 'bomber', [210]),
);
