import { MISSIONS } from '../levels/index.js';
import { HULL } from '../config/combat.js';
import { starsFor, record } from '../core/progress.js';
import { writeSave } from '../storage/save.js';
import { createMenu } from '../ui/menu.js';
import { createEnd } from '../ui/end.js';
import { createComic } from '../ui/comic.js';
import intro from '../story/intro.js';
import outro from '../story/outro.js';

/** Qué pantalla toca: historia, menú, partida o resultado. */
export function createFlow({ game, save, input, onStart }) {
  let state = 'menu', index = 0, wait = 0;
  const comic = createComic();
  const clear = () => Object.assign(input, { touching: false, source: 'none', drag: { x: 0, y: 0 } });
  const menu = createMenu({ missions: MISSIONS, onPlay: (i) => play(i), onStory: () => story(intro, 'intro', toMenu) });
  const end = createEnd({ onNext: () => play(index + 1), onRetry: () => play(index), onMenu: () => toMenu() });

  function toMenu() {
    state = 'menu';
    menu.show(save);
  }
  function story(panels, key, then) {
    state = 'comic';
    menu.hide();
    comic.show(panels, () => { save.seen[key] = true; writeSave(save); then(); });
  }
  function play(i) {
    index = i;
    wait = 0;
    clear();
    menu.hide();
    game.reset(MISSIONS[i]);
    onStart();
    state = 'playing';
  }
  function finish() {
    const won = game.status === 'won';
    const stars = starsFor(won, game.ship.hull, HULL);
    if (won) record(save, MISSIONS[index].id, { score: game.score, stars });
    writeSave(save);
    const result = () => {
      state = 'end';
      end.show({ won, stars, score: game.score, hasNext: index < MISSIONS.length - 1 });
    };
    if (won && MISSIONS[index].boss && !save.seen.outro) story(outro, 'outro', result);
    else result();
  }

  if (save.seen.intro) toMenu();
  else story(intro, 'intro', () => play(0));

  return {
    get playing() { return state === 'playing'; },
    /** El juego se detiene en el menú y en las viñetas. */
    get blocking() { return state === 'menu' || state === 'comic'; },
    exit() { clear(); toMenu(); },
    update(dt) {
      if (state !== 'playing' || game.status === 'play') return;
      wait += dt; // un momento para ver la última explosión
      if (wait >= 1.4) finish();
    },
  };
}
