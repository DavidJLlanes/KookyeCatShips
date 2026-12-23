/** Mejoras permanentes del taller. `cost` es el precio de cada nivel. */
export const UPGRADES = [
  { id: 'hull', name: 'Blindaje', desc: '+1 corazón máximo', cost: [60, 120] },
  { id: 'central', name: 'Cañón pesado', desc: 'El cañón del morro pega más fuerte', cost: [80, 160] },
  { id: 'spread', name: 'Abanico de serie', desc: 'Sales con cañones en las alas', cost: [90, 180] },
  { id: 'missiles', name: 'Misiles de serie', desc: 'Sales con misiles teledirigidos', cost: [110, 220] },
  { id: 'laser', name: 'Láser de serie', desc: 'Sales con el rayo del núcleo', cost: [140, 280] },
  { id: 'plasma', name: 'Plasma de serie', desc: 'Sales con esferas que atraviesan', cost: [160, 320] },
];
export const REPAIR_COST = 15;
