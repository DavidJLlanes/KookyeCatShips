import { writeSave } from '../storage/save.js';
import { createMapView } from '../ui/mapView.js';
import { createPanel } from '../ui/panel.js';
import { createComic } from '../ui/comic.js';
import { openNode } from '../screens/node.js';
import { openFleet } from '../screens/fleet.js';
import { openSettings } from '../screens/settings.js';
import { showTitle } from '../ui/title.js';
import { showBanner } from '../ui/banner.js';
import { startMission, endMission, newVoyage } from './mission.js';
import intro from '../story/intro.js';
import outro from '../story/outro.js';

/** Qué pantalla toca: historia, mapa, partida o resultado. */
export function createFlow({ game, save, input, onStart, onSettings }) {
  let state = 'title', node = null, wait = 0;
  const comic = createComic(), panel = createPanel();
  const persist = () => { writeSave(save); onSettings(); };
  const clear = () => Object.assign(input, { touching: false, source: 'none', drag: { x: 0, y: 0 } });
  const map = createMapView({
    onNode: (n) => openNode(context(), n),
    onFleet: () => { map.hide(); openFleet(context()); },
    onStory: () => story(intro, 'intro', toMap),
    onSettings: () => openSettings(context()),
  });
  const context = () => { map.hide(); return { panel, save, persist, done: toMap, play }; };

  function toMap() {
    state = 'map';
    panel.hide();
    map.show(save);
  }
  function story(panels, key, then) {
    state = 'comic';
    map.hide();
    comic.show(panels, () => { save.seen[key] = true; persist(); then(); });
  }
  function play(next) {
    [node, wait, state] = [next, 0, 'playing'];
    clear();
    map.hide();
    panel.hide();
    startMission(game, save, node);
    showBanner(node.name);
    onStart();
  }
  function finish() {
    const result = endMission(game, save, node);
    persist();
    const show = () => {
      state = 'map';
      const boss = result.won && node.type === 'boss';
      const actions = [{ label: boss ? 'Ver el mapa' : 'Continuar', run: toMap }];
      if (boss) actions.push({ label: 'Nueva travesía (conservas mejoras)', run: () => { newVoyage(save); persist(); toMap(); } });
      panel.show({ ...result, actions });
    };
    if (result.won && node.type === 'boss' && !save.seen.outro) story(outro, 'outro', show);
    else { state = 'result'; show(); }
  }

  showTitle(() => (save.seen.intro ? toMap() : story(intro, 'intro', toMap)));

  return {
    get playing() { return state === 'playing'; },
    /** El juego se detiene en el mapa, sus ventanas y las viñetas. */
    get blocking() { return state === 'map' || state === 'comic' || state === 'title'; },
    exit() { clear(); toMap(); },
    update(dt) {
      if (state !== 'playing' || game.status === 'play') return;
      wait += dt; // un momento para ver la última explosión
      if (wait >= 1.4) finish();
    },
  };
}
