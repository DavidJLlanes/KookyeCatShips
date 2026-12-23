/** Estado de pausa; también se activa solo al salir de la pestaña. */
export function createPause(onChange) {
  const pause = { on: false };
  const set = (on) => { pause.on = on; onChange(on); };
  pause.toggle = () => set(!pause.on);
  document.addEventListener('visibilitychange', () => { if (document.hidden) set(true); });
  return pause;
}
