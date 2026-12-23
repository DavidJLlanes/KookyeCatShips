/** Rótulo breve al entrar en una misión. */
export function showBanner(text) {
  const el = document.getElementById('banner');
  el.textContent = text;
  el.classList.remove('show');
  void el.offsetWidth; // reinicia la animación
  el.classList.add('show');
}
