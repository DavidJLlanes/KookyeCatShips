const $ = (id) => document.getElementById(id);

/** Una ventana común: título, texto, dibujo opcional y botones. */
export function createPanel() {
  const hide = () => { $('panel').hidden = true; };
  return {
    hide,
    show({ title, lines = [], art = '', actions }) {
      $('panel-title').textContent = title;
      $('panel-art').innerHTML = art;
      $('panel-text').replaceChildren(...lines.filter(Boolean).map((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
      }));
      $('panel-actions').replaceChildren(...actions.map(({ label, run, disabled }) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.disabled = !!disabled;
        b.addEventListener('click', () => { hide(); run(); });
        return b;
      }));
      $('panel').hidden = false;
      $('panel-actions').querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
    },
  };
}
