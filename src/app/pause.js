/** Estado de pausa; también se activa solo al salir de la pestaña. */
export function createPause(onChange, canPause = () => true) {
  const pause = { on: false };
  const set = (on) => { pause.on = on; onChange(on); };
  pause.toggle = () => { if (pause.on || canPause()) set(!pause.on); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && canPause()) set(true); });
  return pause;
}
