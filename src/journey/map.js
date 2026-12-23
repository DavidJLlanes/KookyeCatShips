/**
 * Mapa de la etapa 1, de abajo (row 0) arriba. `x` de 0 a 100. `next` son los saltos posibles.
 * Tipos: combat, elite (doble premio), rescue (rescata un piloto), shop (seguro), event.
 */
export const NODES = [
  { id: 'start', row: 0, x: 50, type: 'combat', mission: 'm1', name: 'Al otro lado', next: ['hunt', 'sos1'] },
  { id: 'hunt', row: 1, x: 25, type: 'combat', mission: 'm2', name: 'Campo de caza', next: ['dock1', 'echo'] },
  { id: 'sos1', row: 1, x: 75, type: 'rescue', mission: 'r1', pilot: 'nova', name: 'Señal de socorro', next: ['dock1', 'echo'] },
  { id: 'dock1', row: 2, x: 25, type: 'shop', name: 'Astillero perdido', next: ['fleet', 'sos2'] },
  { id: 'echo', row: 2, x: 75, type: 'event', name: 'Zona desconocida', next: ['fleet', 'sos2'] },
  { id: 'fleet', row: 3, x: 25, type: 'elite', mission: 'm3', name: 'La flota', next: ['dock2'] },
  { id: 'sos2', row: 3, x: 75, type: 'rescue', mission: 'r2', pilot: 'bruno', name: 'Carguero varado', next: ['dock2'] },
  { id: 'dock2', row: 4, x: 50, type: 'shop', name: 'Último astillero', next: ['boss'] },
  { id: 'boss', row: 5, x: 50, type: 'boss', mission: 'm4', name: 'El Guardián de la grieta', next: [] },
];
export const nodeById = (id) => NODES.find((n) => n.id === id);
export const KINDS = {
  combat: { icon: '⚔', label: 'Combate' },
  elite: { icon: '☠', label: 'Combate duro · doble de cristales' },
  rescue: { icon: '✚', label: 'Rescate de un piloto' },
  shop: { icon: '⚙', label: 'Taller · sistema seguro' },
  event: { icon: '?', label: 'Desconocido' },
  boss: { icon: '✦', label: 'Jefe de la etapa' },
};
