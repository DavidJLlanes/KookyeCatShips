/** Viñeta 1: el salto que sale mal. */
const stars = Array.from({ length: 46 }, (_, i) =>
  `<circle cx="${(i * 83) % 360}" cy="${(i * 137) % 440}" r="${1 + (i % 3) * 0.5}" fill="#fff" opacity=".7"/>`).join('');
const rays = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return `<path d="M180 190 L${180 + Math.cos(a) * 420} ${190 + Math.sin(a) * 420}" stroke="#7fe7ff" stroke-width="${1 + (i % 4)}" opacity=".28"/>`;
}).join('');

export default {
  caption: 'El salto duró un segundo de más.',
  shout: '¡KRRAAK!',
  art: `<rect width="360" height="440" fill="#0a0f2c"/>${stars}${rays}
    <path d="M196 8 L150 120 L206 150 L132 250 L190 272 L150 430 L236 268 L184 240 L262 140 L202 118 L250 16 Z"
      fill="#e9fdff" stroke="#46c8ff" stroke-width="9" stroke-linejoin="round"/>`,
};
