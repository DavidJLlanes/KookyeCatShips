/** Reserva de objetos reutilizables: en partida no se crea ni se destruye memoria. */
export function createPool(size, make) {
  const items = Array.from({ length: size }, () => ({ ...make(), alive: false }));
  return {
    items,
    take() {
      const it = items.find((i) => !i.alive);
      if (it) it.alive = true;
      return it || null;
    },
    free(it) { it.alive = false; },
  };
}
