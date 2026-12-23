import { Texture } from '../../vendor/pixi.min.js';

/** Dibuja una vez en un canvas y lo convierte en textura. */
export function bake(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  return Texture.from(c);
}

export function poly(g, points, fill, stroke, width = 3) {
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  if (stroke) { g.lineWidth = width; g.strokeStyle = stroke; g.stroke(); }
}

export function dot(g, x, y, r, fill) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

export function glow(g, x, y, r, stops) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([at, color]) => gr.addColorStop(at, color));
  dot(g, x, y, r, gr);
}
