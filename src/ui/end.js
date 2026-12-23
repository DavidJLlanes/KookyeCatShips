const $ = (id) => document.getElementById(id);

/** Pantalla de victoria o derrota; aparece un momento después para ver la explosión. */
export function createEnd(onRetry) {
  let wait = 0;
  const api = {
    get open() { return !$('end').hidden; },
    retry() {
      if (!api.open) return;
      $('end').hidden = true;
      wait = 0;
      onRetry();
    },
    update(game, dt) {
      if (game.status === 'play' || api.open) return;
      wait += dt;
      if (wait < 1.4) return;
      $('end-title').textContent = game.status === 'won' ? 'Misión cumplida' : 'Nave destruida';
      $('end-score').textContent = `Puntos: ${game.score}`;
      $('end').hidden = false;
      $('retry').focus({ preventScroll: true });
    },
  };
  $('retry').addEventListener('click', api.retry);
  return api;
}
