/** Recorrido común del jefe: núcleo y alas usan el mismo y se mueven como una sola nave. */
export function bossMove(e, dt, offsetX = 0, offsetY = 0) {
  const enter = Math.min(1, e.t / 3);
  e.x = 210 + offsetX + Math.sin(e.t * 0.5) * 55;
  e.y = -40 + (190 + offsetY) * enter;
}
