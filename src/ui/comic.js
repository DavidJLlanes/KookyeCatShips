import { shipSvg } from '../ship/art.js';

/** Muestra una viñeta a pantalla completa y avisa al pasarla. */
export function createComic(onDone) {
  const root = document.getElementById('comic');
  const next = document.getElementById('comic-next');
  let open = false;
  const close = () => {
    if (!open) return;
    open = false;
    root.hidden = true;
    onDone();
  };
  next.addEventListener('click', close);
  return {
    get open() { return open; },
    close,
    show(panel) {
      const ship = shipSvg(0.45).replace('<svg ', '<svg x="62" y="206" ');
      document.getElementById('comic-art').innerHTML =
        `<svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${panel.caption}">
          ${panel.art}<g transform="rotate(32 132 292)">${ship}</g></svg>`;
      document.getElementById('comic-caption').textContent = panel.caption;
      document.getElementById('comic-shout').textContent = panel.shout;
      root.hidden = false;
      open = true;
      next.focus({ preventScroll: true });
    },
  };
}
