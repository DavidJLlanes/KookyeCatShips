/** Cada etapa rellena el mapa común. `tough` multiplica la resistencia enemiga y
 * `haste` el tiempo entre sus disparos (menos es más rápido). */
const node = (mission, name, pilot) => ({ mission, name, pilot });

export const STAGES = [
  { name: 'La grieta', tint: 0xffffff, tough: 0.7, haste: 1.2, nodes: {
    start: node('m1', 'Al otro lado'), hunt: node('m2', 'Campo de caza'), sos1: node('r1', 'Señal de socorro', 'nova'),
    fleet: node('m3', 'La flota'), sos2: node('r2', 'Carguero varado', 'bruno'), boss: node('m4', 'El Guardián de la grieta'),
  } },
  { name: 'El cinturón de hielo', tint: 0x55ddff, tough: 1, haste: 1.1, nodes: {
    start: node('h1', 'Primer frío'), hunt: node('h2', 'Lluvia de cristal'), sos1: node('h3', 'Baliza helada', 'iris'),
    fleet: node('h4', 'La muralla'), sos2: node('h5', 'El mecánico', 'teo'), boss: node('h6', 'El Coloso de hielo'),
  } },
  { name: 'La nebulosa roja', tint: 0xff6a55, tough: 1.2, haste: 1, nodes: {
    start: node('n1', 'Niebla roja'), hunt: node('n2', 'Los sembradores'), sos1: node('n3', 'Eco perdido', 'vega'),
    fleet: node('n4', 'El enjambre'), sos2: node('n5', 'Último refugio', 'kai'), boss: node('n6', 'La Reina de la nebulosa'),
  } },
];
/** Una etapa se abre al vencer al jefe de la anterior. */
export const stageOpen = (save, i) => i === 0 || (save.missions[STAGES[i - 1].nodes.boss.mission]?.stars || 0) > 0;
