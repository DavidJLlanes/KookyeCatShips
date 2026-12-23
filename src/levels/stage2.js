import { row, item, mission } from './waves.js';

/** Etapa 2: el cinturón de hielo. */
export const h1 = mission(row(2, 'crystal', [110, 310], 1), item(6, 'plasma'),
  row(12, 'fighter', [80, 180, 280, 340], 0.4), row(22, 'crystal', [210, 90, 330], 1.5), row(34, 'kamikaze', [60, 360, 210], 0.7),
  item(40, 'spread'), row(46, 'turret', [100, 320]), row(58, 'crystal', [70, 210, 350], 1), row(70, 'bomber', [210]));
export const h2 = mission(item(2, 'spread'), row(3, 'crystal', [80, 340, 150, 270], 0.9), row(14, 'kamikaze', [50, 370, 130, 290], 0.6),
  item(20, 'plasma'), row(24, 'fighter', [60, 140, 220, 300, 370], 0.3), row(36, 'crystal', [210, 100, 320], 1),
  item(46, 'repair'), row(50, 'turret', [70, 350]), row(54, 'crystal', [160, 260], 1), row(66, 'bomber', [130, 290], 3));
export const h3 = mission(item(2, 'missiles'), row(3, 'fighter', [120, 300, 80, 340], 0.4), row(12, 'crystal', [210, 100], 2),
  item(20, 'plasma'), row(24, 'kamikaze', [60, 360, 110, 310], 0.6), row(34, 'turret', [210]), row(40, 'crystal', [80, 340], 0.5));
export const h4 = mission(item(1, 'spread'), item(4, 'plasma'), row(6, 'bomber', [210]), row(14, 'crystal', [80, 340], 0.5),
  item(20, 'missiles'), row(26, 'turret', [70, 210, 350], 0.6), row(38, 'fighter', [60, 130, 200, 270, 340], 0.3),
  item(46, 'repair'), row(50, 'bomber', [100, 320], 2), row(62, 'crystal', [210, 110, 310], 0.8),
  item(70, 'laser'), row(74, 'kamikaze', [40, 380, 120, 300, 200], 0.5), row(86, 'bomber', [90, 330], 2));
export const h5 = mission(item(2, 'plasma'), row(3, 'crystal', [100, 320], 1), row(10, 'fighter', [340, 270, 200, 130], 0.4),
  item(18, 'spread'), row(22, 'turret', [90, 330]), row(32, 'kamikaze', [80, 340, 210], 0.6),
  item(40, 'repair'), row(44, 'bomber', [210]), row(52, 'crystal', [60, 360], 0.5));
export const h6 = mission(item(1, 'spread'), row(3, 'crystal', [100, 320], 1), item(8, 'plasma'),
  row(14, 'kamikaze', [60, 360, 210], 0.7), item(18, 'laser'), item(24, 'missiles'),
  row(30, 'iceCore', [210]), row(30, 'iceShard', [90, 150, 270, 330]), item(55, 'repair'), item(70, 'spread'),
  item(85, 'repair'), item(105, 'missiles'));
