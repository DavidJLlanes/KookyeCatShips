/** Piezas comunes de las viñetas (lienzo de 360 × 440). */
export const sky = (color) => `<rect width="360" height="440" fill="${color}"/>` +
  Array.from({ length: 46 }, (_, i) =>
    `<circle cx="${(i * 83) % 360}" cy="${(i * 137) % 440}" r="${1 + (i % 3) * 0.5}" fill="#fff" opacity=".7"/>`).join('');

export const rays = (x, y, color) => Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return `<path d="M${x} ${y} l${Math.cos(a) * 420} ${Math.sin(a) * 420}" stroke="${color}" stroke-width="${1 + (i % 4)}" opacity=".28"/>`;
}).join('');
