const $ = (id) => document.getElementById(id);

/** Pantalla de victoria o derrota. */
export function createEnd({ onNext, onRetry, onMenu }) {
  const hide = (fn) => () => { $('end').hidden = true; fn(); };
  $('next').addEventListener('click', hide(onNext));
  $('retry').addEventListener('click', hide(onRetry));
  $('to-menu').addEventListener('click', hide(onMenu));
  return {
    show({ won, score, stars, hasNext }) {
      $('end-title').textContent = won ? 'Misión cumplida' : 'Nave destruida';
      $('end-stars').textContent = won ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
      $('end-score').textContent = `Puntos: ${score}`;
      $('next').hidden = !(won && hasNext);
      $('end').hidden = false;
      $(won && hasNext ? 'next' : 'retry').focus({ preventScroll: true });
    },
  };
}
