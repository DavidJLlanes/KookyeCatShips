import { LEVELS } from '../config/quality.js';

const $ = (id) => document.getElementById(id);

export function createHud({ onStress, onPause }) {
  let text = '';
  $('stress').addEventListener('click', (e) => {
    e.currentTarget.setAttribute('aria-pressed', onStress());
    e.currentTarget.blur();
  });
  $('pause').addEventListener('click', (e) => { e.currentTarget.blur(); onPause(); });
  $('resume').addEventListener('click', (e) => { e.currentTarget.blur(); onPause(); });
  return {
    update(quality) {
      const next = `${Math.round(quality.fps)} fps · calidad ${LEVELS[quality.level].name}`;
      if (next !== text) $('fps').textContent = text = next;
    },
    setPaused(paused) { $('paused').hidden = !paused; },
    hideHint() { $('hint').classList.add('gone'); },
  };
}
