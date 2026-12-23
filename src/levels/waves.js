/** Ayudas para escribir misiones. `at` en segundos; `x` en unidades del mundo (0 a 420). */
export const row = (at, type, xs, gap = 0) => xs.map((x, i) => ({ at: at + i * gap, type, x }));
export const item = (at, pickup) => [{ at, pickup }];
export const mission = (...groups) => groups.flat().sort((a, b) => a.at - b.at);
