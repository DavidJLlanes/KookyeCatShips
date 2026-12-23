/** Convierte lo que ha pasado en la partida en efectos visuales. Devuelve la sacudida. */
export function react(events, particles) {
  let shake = 0;
  for (const e of events) {
    if (e.type === 'hit') particles.burst(e.x, e.y, 3, 90, 7);
    if (e.type === 'boom') {
      particles.burst(e.x, e.y, e.size, 160 + e.size * 3, 8 + e.size * 0.25);
      if (e.size > 25) shake = Math.max(shake, 8);
    }
    if (e.type === 'hurt') { particles.burst(e.x, e.y, 18, 220, 14); shake = 12; }
    if (e.type === 'pickup') particles.burst(e.x, e.y, 14, 120, 10);
  }
  return shake;
}
