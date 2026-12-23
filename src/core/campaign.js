import { nodeById } from '../journey/map.js';
import { UPGRADES, REPAIR_COST } from '../journey/upgrades.js';
import { HULL } from '../config/combat.js';

export const freshCampaign = () =>
  ({ at: null, safe: null, cleared: [], hull: HULL, crystals: 0, upgrades: {}, pilots: [] });

export const maxHull = (c) => HULL + (c.upgrades.hull || 0);
export const nextIds = (c) => (c.at ? nodeById(c.at).next : ['start']);
export const isDone = (c, id) => c.cleared.includes(id);

/** Llegar a un sistema ya superado o resuelto. Los talleres son puntos seguros. */
export function arrive(c, id) {
  if (!isDone(c, id)) c.cleared.push(id);
  c.at = id;
  if (nodeById(id).type === 'shop') c.safe = id;
}

/** Resultado de una misión: lo reunido se conserva siempre; al caer se vuelve al punto seguro. */
export function finishMission(c, node, { won, score, hull }) {
  const crystals = Math.floor(score / 100) * (won && node.type === 'elite' ? 2 : 1);
  c.crystals += crystals;
  const pilot = won && node.pilot && !c.pilots.includes(node.pilot) ? node.pilot : null;
  if (pilot) c.pilots.push(pilot);
  if (won) { c.hull = hull; arrive(c, node.id); }
  else { c.hull = maxHull(c); c.at = c.safe; }
  return { crystals, pilot };
}

export function nextCost(c, id) {
  return UPGRADES.find((u) => u.id === id).cost[c.upgrades[id] || 0] ?? null;
}

export function buy(c, id) {
  const cost = nextCost(c, id);
  if (cost === null || c.crystals < cost) return false;
  c.crystals -= cost;
  c.upgrades[id] = (c.upgrades[id] || 0) + 1;
  if (id === 'hull') c.hull++;
  return true;
}

export function repair(c) {
  if (c.hull >= maxHull(c) || c.crystals < REPAIR_COST) return false;
  c.crystals -= REPAIR_COST;
  c.hull++;
  return true;
}

export function applyEvent(c, event) {
  c.crystals += event.crystals;
  c.hull = Math.max(1, Math.min(maxHull(c), c.hull + event.hull));
}

/** Con qué sale la nave a una misión. */
export function loadout(c) {
  const { central = 0, spread, missiles, laser } = c.upgrades;
  const weapons = { central: 1 + central };
  Object.entries({ spread, missiles, laser }).forEach(([id, lv]) => { if (lv) weapons[id] = lv; });
  if (c.pilots.includes('nova')) weapons.drone = 1;
  return { hull: c.hull, maxHull: maxHull(c), weapons, shield: c.pilots.includes('bruno') ? 1 : 0 };
}
