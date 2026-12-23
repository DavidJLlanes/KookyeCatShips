import { shipSvg, BOX, CENTER } from '../ship/art.js';

const $ = (id) => document.getElementById(id);
const place = ([x, y, size, turn]) => {
  const svg = shipSvg(size).replace('<svg ', `<svg x="${x - (CENTER.x - BOX.x) * size}" y="${y - (CENTER.y - BOX.y) * size}" `);
  return `<g transform="rotate(${turn} ${x} ${y})">${svg}</g>`;
};

/** Enseña una serie de viñetas y avisa al terminar o al saltarla. */
export function createComic() {
  let panels = [], i = 0, done = () => {};
  const draw = () => {
    const p = panels[i];
    $('comic-art').innerHTML = `<svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label="${p.caption}">${p.art}${p.ships.map(place).join('')}</svg>`;
    $('comic-caption').textContent = p.caption;
    $('comic-shout').textContent = p.shout;
    $('comic-next').textContent = i < panels.length - 1 ? 'Siguiente' : 'Continuar';
    const panel = $('comic-art').parentElement;
    panel.style.animation = 'none';
    void panel.offsetWidth; // reinicia la animación de entrada
    panel.style.animation = '';
  };
  const close = () => { $('comic').hidden = true; done(); };
  $('comic-next').addEventListener('click', () => (++i < panels.length ? draw() : close()));
  $('comic-skip').addEventListener('click', close);
  return {
    show(list, onDone) {
      [panels, i, done] = [list, 0, onDone];
      draw();
      $('comic').hidden = false;
      $('comic-next').focus({ preventScroll: true });
    },
  };
}
