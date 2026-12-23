/** Avanza las balas y libera las que salen de la pantalla. */
export function stepBullets(pool, dt, width, height) {
  for (const b of pool.items) {
    if (!b.alive) continue;
    b.px = b.x;
    b.py = b.y;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.y < -40 || b.y > height + 40 || b.x < -40 || b.x > width + 40) pool.free(b);
  }
}

export function spawnBullet(pool, x, y, vx, vy) {
  const b = pool.take();
  if (b) Object.assign(b, { x, y, px: x, py: y, vx, vy });
  return b;
}
