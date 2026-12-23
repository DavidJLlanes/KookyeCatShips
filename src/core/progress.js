/** 3 estrellas sin recibir golpes, 2 con dos golpes como mucho, 1 por ganar. */
export const starsFor = (won, hits) => (!won ? 0 : hits === 0 ? 3 : hits <= 2 ? 2 : 1);

/** Guarda lo mejor de cada misión: nunca empeora. */
export function record(save, id, { score, stars }) {
  const old = save.missions[id] || { best: 0, stars: 0 };
  save.missions[id] = { best: Math.max(old.best, score), stars: Math.max(old.stars, stars) };
}
