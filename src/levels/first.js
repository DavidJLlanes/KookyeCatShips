/** Primera misión, unos dos minutos. `at` en segundos; `x` en unidades del mundo. */
const row = (at, type, xs, gap = 0) => xs.map((x, i) => ({ at: at + i * gap, type, x }));
const item = (at, pickup) => [{ at, pickup }];

export default [
  ...row(2, 'fighter', [110, 210, 310], 0.5),
  ...row(8, 'fighter', [320, 250, 180, 110], 0.6),
  ...item(13, 'spread'),
  ...row(17, 'fighter', [90, 330, 150, 270], 0.4),
  ...row(25, 'kamikaze', [70, 350, 210], 1),
  ...row(33, 'turret', [120, 300]),
  ...item(40, 'missiles'),
  ...row(46, 'fighter', [80, 160, 260, 340], 0.3),
  ...row(52, 'kamikaze', [60, 360, 120, 300], 0.7),
  ...row(62, 'bomber', [210]),
  ...item(70, 'repair'),
  ...item(76, 'laser'),
  ...row(80, 'turret', [90, 330]),
  ...row(83, 'fighter', [150, 270, 210], 0.8),
  ...item(90, 'spread'),
  ...row(94, 'kamikaze', [50, 370, 130, 290, 210], 0.6),
  ...item(98, 'repair'),
  ...row(102, 'bomber', [130, 290], 3),
  ...row(108, 'fighter', [80, 340, 180, 240], 0.7),
].sort((a, b) => a.at - b.at);
