/** Los misiles giran hacia el enemigo visible más cercano. */
export function steerMissiles(g, dt) {
  for (const b of g.bullets.items) {
    if (!b.alive || b.kind !== 'missile') continue;
    let best = null, near = Infinity;
    for (const e of g.enemies.items) {
      const d = e.alive && !e.guarded && e.y > 0 ? (e.x - b.x) ** 2 + (e.y - b.y) ** 2 : Infinity;
      if (d < near) { near = d; best = e; }
    }
    const a = best ? Math.atan2(best.y - b.y, best.x - b.x) : -Math.PI / 2;
    const k = Math.min(1, dt * 5);
    b.vx += (Math.cos(a) * 520 - b.vx) * k;
    b.vy += (Math.sin(a) * 520 - b.vy) * k;
  }
}
