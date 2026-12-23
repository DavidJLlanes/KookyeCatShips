import m1 from './m1.js';
import m2 from './m2.js';
import m3 from './m3.js';
import m4 from './m4.js';
import r1 from './r1.js';
import r2 from './r2.js';

/** Misiones de la etapa 1. Una misión nueva es un archivo y una línea aquí. */
export const MISSIONS = [
  { id: 'm1', name: 'Al otro lado', waves: m1 },
  { id: 'm2', name: 'Campo de caza', waves: m2 },
  { id: 'm3', name: 'La flota', waves: m3 },
  { id: 'm4', name: 'El Guardián de la grieta', waves: m4, boss: true },
  { id: 'r1', name: 'Señal de socorro', waves: r1 },
  { id: 'r2', name: 'Carguero varado', waves: r2 },
];
