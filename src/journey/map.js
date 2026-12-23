import { STAGES } from './stages.js';

/**
 * Forma común del mapa, de abajo (row 0) arriba. `x` de 0 a 100. `next` son los saltos posibles.
 * Tipos: combat, elite (doble premio), rescue (rescata un piloto), shop (seguro), event.
 */
const SHAPE = [
  { id: 'start', row: 0, x: 50, type: 'combat', next: ['hunt', 'sos1'] },
  { id: 'hunt', row: 1, x: 25, type: 'combat', next: ['dock1', 'echo'] },
  { id: 'sos1', row: 1, x: 75, type: 'rescue', next: ['dock1', 'echo'] },
  { id: 'dock1', row: 2, x: 25, type: 'shop', name: 'Astillero perdido', next: ['fleet', 'sos2'] },
  { id: 'echo', row: 2, x: 75, type: 'event', name: 'Zona desconocida', next: ['fleet', 'sos2'] },
  { id: 'fleet', row: 3, x: 25, type: 'elite', next: ['dock2'] },
  { id: 'sos2', row: 3, x: 75, type: 'rescue', next: ['dock2'] },
  { id: 'dock2', row: 4, x: 50, type: 'shop', name: 'Último astillero', next: ['boss'] },
  { id: 'boss', row: 5, x: 50, type: 'boss', next: [] },
];
export const nodesFor = (stage = 0) => SHAPE.map((n) => ({ ...n, ...STAGES[stage].nodes[n.id] }));
export const nodeById = (stage, id) => nodesFor(stage).find((n) => n.id === id);
export const KINDS = {
  combat: { icon: '⚔', label: 'Combate' },
  elite: { icon: '☠', label: 'Combate duro · doble de cristales' },
  rescue: { icon: '✚', label: 'Rescate de un piloto' },
  shop: { icon: '⚙', label: 'Taller · sistema seguro' },
  event: { icon: '?', label: 'Desconocido' },
  boss: { icon: '✦', label: 'Jefe de la etapa' },
};
