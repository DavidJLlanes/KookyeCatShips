/** Lo que el jugador pide, venga de donde venga. */
export function createInput() {
  return {
    source: 'none',            // touch | pad | keys | none
    drag: { x: 0, y: 0 },      // arrastre pendiente, en píxeles de pantalla
    touching: false,
    pad: { x: 0, y: 0, fire: false },
    keys: { x: 0, y: 0, fire: false },
    autofire: false,
  };
}
