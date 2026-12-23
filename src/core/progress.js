/** 1 estrella por ganar, 2 con 3 corazones o más y 3 sin perder ninguno al acabar. */
export const starsFor = (won, hull, max) => (!won ? 0 : hull >= max ? 3 : hull >= 3 ? 2 : 1);

/** Guarda lo mejor de cada misión: nunca empeora. */
export function record(save, id, { score, stars }) {
  const old = save.missions[id] || { best: 0, stars: 0 };
  save.missions[id] = { best: Math.max(old.best, score), stars: Math.max(old.stars, stars) };
}

/** Una misión se abre al superar la anterior. */
export const isOpen = (save, missions, i) => i === 0 || (save.missions[missions[i - 1].id]?.stars || 0) > 0;
