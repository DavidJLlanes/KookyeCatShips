/** Activa el juego sin conexión; si el navegador no puede, se juega igual. */
export function registerWorker() {
  if (!('serviceWorker' in navigator)) return;
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
