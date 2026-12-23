import { LEVELS } from '../config/quality.js';
import { HULL } from '../config/combat.js';

const $ = (id) => document.getElementById(id);
const press = (id, fn) => $(id).addEventListener('click', (e) => { e.currentTarget.blur(); fn(e); });

export function createHud({ onStress, onPause, onMute }) {
  const shown = {};
  const set = (id, text) => { if (shown[id] !== text) $(id).textContent = shown[id] = text; };
  press('stress', (e) => e.target.setAttribute('aria-pressed', onStress()));
  press('mute', (e) => e.target.setAttribute('aria-pressed', onMute()));
  press('pause', onPause);
  press('resume', onPause);
  return {
    update(quality, game) {
      set('fps', `${Math.round(quality.fps)} fps · ${LEVELS[quality.level].name}`);
      set('hull', '♥'.repeat(game.ship.hull) + '♡'.repeat(HULL - game.ship.hull));
      set('score', String(game.score));
    },
    setPaused(paused) { $('paused').hidden = !paused; },
    hideHint() { $('hint').classList.add('gone'); },
  };
}
