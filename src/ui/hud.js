import { LEVELS } from '../config/quality.js';
import { ENEMIES } from '../enemies/registry.js';

const $ = (id) => document.getElementById(id);
const press = (id, fn) => $(id).addEventListener('click', (e) => { e.currentTarget.blur(); fn(e); });

export function createHud({ onStress, onPause, onMute, onExit }) {
  const shown = {};
  const set = (id, text) => { if (shown[id] !== text) $(id).textContent = shown[id] = text; };
  press('stress', (e) => e.target.setAttribute('aria-pressed', onStress()));
  press('mute', (e) => e.target.setAttribute('aria-pressed', onMute()));
  press('pause', onPause);
  press('resume', onPause);
  press('exit', onExit);
  return {
    update(quality, game) {
      set('fps', `${Math.round(quality.fps)} fps · ${LEVELS[quality.level].name}`);
      set('hull', '♥'.repeat(game.ship.hull) + '♡'.repeat(game.ship.maxHull - game.ship.hull) +
        (game.ship.shield ? ' ◈' : ''));
      set('score', String(game.score));
      let hp = 0, max = 0;
      for (const e of game.enemies.items) {
        if (e.alive && ENEMIES[e.type].boss) { hp += e.hp; max += ENEMIES[e.type].hp; }
      }
      $('boss').hidden = !max;
      if (max) $('boss').value = hp / max;
    },
    setPaused(paused) {
      $('paused').hidden = !paused;
      if (paused) $('resume').focus({ preventScroll: true });
    },
    hideHint() { $('hint').classList.add('gone'); },
  };
}
