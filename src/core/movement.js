const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/**
 * Mueve la nave: `drag` es el arrastre del dedo (ya en unidades del mundo) y `axis` la
 * dirección del mando o el teclado (de -1 a 1).
 */
export function moveShip(ship, { drag, axis }, dt, { width, height, margin, speed }) {
  const len = Math.hypot(axis.x, axis.y);
  const k = len > 1 ? 1 / len : 1;
  ship.px = ship.x;
  ship.py = ship.y;
  ship.x = clamp(ship.x + drag.x + axis.x * k * speed * dt, margin, width - margin);
  ship.y = clamp(ship.y + drag.y + axis.y * k * speed * dt, margin, height - margin);
}
