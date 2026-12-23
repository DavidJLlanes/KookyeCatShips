import { glow, poly, dot } from './canvas.js';
import { paintBolt } from './paint.js';

const orb = (inner, outer) => (g, w) => glow(g, w / 2, w / 2, w / 2,
  [[0, '#fff'], [0.35, inner], [1, outer]]);

/** Proyectiles: cada uno [ancho, alto de textura, ancho y alto en el mundo, dibujo]. */
export const SHOT_ART = {
  bolt: [24, 64, 12, 32, paintBolt],
  fan: [32, 32, 14, 14, orb('#8dffb0', 'rgba(20,200,120,0)')],
  missile: [32, 64, 11, 24, (g) => {
    glow(g, 16, 52, 12, [[0, '#fff'], [0.5, '#ffb347'], [1, 'rgba(255,100,0,0)']]);
    poly(g, [[16, 2], [23, 18], [23, 40], [30, 50], [2, 50], [9, 40], [9, 18]], '#e8eefc', '#ff8a2a', 2);
  }],
  plasma: [64, 64, 30, 30, orb('#d98bff', 'rgba(150,40,255,0)')],
  orb: [32, 32, 16, 16, orb('#ff7ac8', 'rgba(255,30,130,0)')],
  needle: [32, 32, 13, 13, orb('#ffd24a', 'rgba(255,120,0,0)')],
  ring: [32, 32, 17, 17, orb('#c48bff', 'rgba(130,40,255,0)')],
  mine: [64, 64, 30, 30, (g) => {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      dot(g, 32 + Math.cos(a) * 24, 32 + Math.sin(a) * 24, 6, '#ff9d5c');
    }
    dot(g, 32, 32, 20, '#4a1030');
    glow(g, 32, 32, 14, [[0, '#fff'], [0.5, '#ff4f6d'], [1, 'rgba(255,0,60,0)']]);
  }],
};
export const PICKUP_STYLE = {
  spread: ['#4dff9a', 'A'], missiles: ['#ff9a3c', 'M'], laser: ['#5fd8ff', 'L'], repair: ['#ff6f91', '+'], plasma: ['#d98bff', 'P'],
};

export function paintPickup(g, [color, letter]) {
  glow(g, 48, 48, 48, [[0.4, color], [1, 'rgba(0,0,0,0)']]);
  dot(g, 48, 48, 30, '#0d1433');
  g.lineWidth = 5;
  g.strokeStyle = color;
  g.stroke();
  g.fillStyle = '#fff';
  g.font = 'bold 36px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(letter, 48, 50);
}
