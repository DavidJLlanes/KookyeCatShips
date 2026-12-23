import { shipSvg } from '../ship/art.js';

const $ = (id) => document.getElementById(id);

/** Portada: el primer toque sirve además para que el navegador permita el sonido. */
export function showTitle(onStart) {
  $('title-art').innerHTML = shipSvg(0.6);
  $('title').hidden = false;
  $('start').addEventListener('click', () => { $('title').hidden = true; onStart(); }, { once: true });
  $('start').focus({ preventScroll: true });
}
