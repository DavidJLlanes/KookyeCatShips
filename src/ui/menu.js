import { isOpen } from '../core/progress.js';

const $ = (id) => document.getElementById(id);

/** Lista de misiones con sus estrellas y mejor puntuación. */
export function createMenu({ missions, onPlay, onStory }) {
  $('story').addEventListener('click', onStory);
  return {
    show(save) {
      $('missions').replaceChildren(...missions.map((m, i) => {
        const b = document.createElement('button');
        const got = save.missions[m.id];
        const open = isOpen(save, missions, i);
        b.type = 'button';
        b.disabled = !open;
        const stars = got?.stars || 0;
        const info = !open ? 'Bloqueada' : got ? `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} · ${got.best}` : 'Nueva';
        b.innerHTML = `<strong>${i + 1}. ${m.name}</strong><span>${info}</span>`;
        b.addEventListener('click', () => onPlay(i));
        return b;
      }));
      $('menu').hidden = false;
      [...$('missions').children].filter((b) => !b.disabled).pop().focus({ preventScroll: true });
    },
    hide() { $('menu').hidden = true; },
  };
}
