import { row, item, mission } from './waves.js';

/** Etapa 3: la nebulosa roja. */
export const n1 = mission(row(2, 'fighter', [90, 210, 330], 0.4), item(5, 'spread'), row(10, 'spinner', [210]),
  row(20, 'weaver', [30, 390], 2), item(26, 'plasma'), row(30, 'kamikaze', [60, 360, 130, 290], 0.5),
  row(40, 'spinner', [110, 310], 1), item(50, 'repair'), row(54, 'crystal', [80, 340]), row(64, 'bomber', [210]));
export const n2 = mission(item(2, 'missiles'), row(3, 'weaver', [30, 390, 40], 2.5), row(14, 'fighter', [80, 160, 260, 340], 0.3),
  item(20, 'spread'), row(24, 'turret', [100, 320]), row(30, 'weaver', [390, 30], 1.5),
  item(40, 'repair'), row(44, 'spinner', [210]), row(54, 'kamikaze', [40, 380, 110, 310, 210], 0.5), row(66, 'weaver', [30, 390], 1));
export const n3 = mission(item(2, 'spread'), row(3, 'kamikaze', [90, 330, 210], 0.6), row(10, 'spinner', [100]),
  item(18, 'plasma'), row(22, 'weaver', [390, 30], 2), row(32, 'fighter', [70, 140, 280, 350], 0.4),
  item(40, 'missiles'), row(44, 'spinner', [320]), row(50, 'turret', [120]));
export const n4 = mission(item(1, 'spread'), item(4, 'missiles'), row(5, 'fighter', [60, 130, 200, 270, 340], 0.2),
  row(12, 'spinner', [110, 310], 0.8), item(20, 'plasma'), row(24, 'kamikaze', [40, 380, 90, 330, 150, 270], 0.4),
  row(34, 'bomber', [210]), row(40, 'weaver', [30, 390], 1), item(48, 'repair'), row(52, 'turret', [70, 210, 350], 0.5),
  item(60, 'laser'), row(64, 'spinner', [210, 90, 330], 1.2), row(78, 'bomber', [110, 310], 2), item(84, 'repair'),
  row(90, 'kamikaze', [60, 360, 120, 300, 210], 0.3));
export const n5 = mission(item(2, 'plasma'), row(3, 'weaver', [30, 390], 1.5), row(10, 'crystal', [120, 300], 0.5),
  item(16, 'spread'), row(20, 'spinner', [210]), row(30, 'fighter', [330, 250, 170, 90], 0.3),
  item(38, 'repair'), row(42, 'bomber', [210]), row(50, 'spinner', [90, 330], 1));
export const n6 = mission(item(1, 'spread'), item(4, 'missiles'), row(5, 'weaver', [30, 390], 1), item(10, 'plasma'),
  row(14, 'spinner', [210]), item(18, 'laser'), item(24, 'spread'),
  row(30, 'redCore', [210]), row(30, 'redWing', [130, 290]), item(52, 'repair'), item(68, 'missiles'),
  item(82, 'repair'), item(100, 'plasma'), item(115, 'repair'));
