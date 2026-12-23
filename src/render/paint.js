/** Dibujos en canvas 2D de las texturas pequeñas. */
const radial = (g, x, y, r, stops) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([at, color]) => gr.addColorStop(at, color));
  return gr;
};

const oval = (g, w, h, stops) => {
  g.save();
  g.scale(1, h / w);
  g.fillStyle = radial(g, w / 2, w / 2, w / 2, stops);
  g.fillRect(0, 0, w, w);
  g.restore();
};

export function paintBolt(g, w, h) {
  oval(g, w, h, [[0, '#ffffff'], [0.3, '#9ff6ff'], [0.6, 'rgba(40,160,255,.55)'], [1, 'rgba(40,90,255,0)']]);
}

export function paintFlame(g, w, h) {
  oval(g, w, h, [[0, '#ffffff'], [0.35, '#4ff0ff'], [1, 'rgba(42,91,255,0)']]);
}

export function paintStars(g, w, h, depth) {
  for (let i = 0; i < 150 / depth; i++) {
    g.globalAlpha = 0.25 + Math.random() * 0.25 * depth;
    g.fillStyle = Math.random() < 0.15 ? '#9fd8ff' : '#ffffff';
    g.beginPath();
    g.arc(Math.random() * w, Math.random() * h, 0.5 + Math.random() * depth * 0.55, 0, 7);
    g.fill();
  }
}

export function paintNebula(g, w) {
  g.fillStyle = radial(g, w / 2, w / 2, w / 2, [[0, 'rgba(90,70,220,.35)'], [1, 'rgba(20,20,90,0)']]);
  g.fillRect(0, 0, w, w);
}
