import { writeSave } from '../storage/save.js';
import { createMapView } from '../ui/mapView.js';
import { createPanel } from '../ui/panel.js';
import { createComic } from '../ui/comic.js';
import { openNode } from '../screens/node.js';
import { openFleet } from '../screens/fleet.js';
import { openSettings } from '../screens/settings.js';
import { openStages } from '../screens/stages.js';
import { STAGES } from '../journey/stages.js';
import { showTitle } from '../ui/title.js';
import { showBanner } from '../ui/banner.js';
import { startMission, endMission, newVoyage } from './mission.js';
import { storyFor } from '../story/index.js';

/** Qué pantalla toca: historia, mapa, partida o resultado. */
export function createFlow({ game, save, input, onStart, onSettings }) {
  let state = 'title', node = null, wait = 0;
  const comic = createComic(), panel = createPanel();
  const persist = () => { writeSave(save); onSettings(); };
  const clear = () => Object.assign(input, { touching: false, source: 'none', drag: { x: 0, y: 0 } });
  const map = createMapView({
    onNode: (n) => openNode(context(), n),
    onFleet: () => { map.hide(); openFleet(context()); },
    onStory: () => story(storyFor(stage(), 'intro'), toMap),
    onStages: () => openStages(context()),
    onSettings: () => openSettings(context()),
  });
  const context = () => { map.hide(); return { panel, save, persist, done: toMap, play, goTo }; };

  const stage = () => save.campaign.stage || 0;
  /** Entra en una etapa: cuenta su historia la primera vez. */
  function goTo() {
    const first = storyFor(stage(), 'intro');
    if (save.seen[first.key]) toMap();
    else story(first, toMap);
  }
  function toMap() {
    state = 'map';
    panel.hide();
    map.show(save);
  }
  function story({ panels, key }, then) {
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
      const voyage = (label, to) => ({ label, run: () => { newVoyage(save, to); persist(); goTo(); } });
      if (boss && stage() < STAGES.length - 1) actions.unshift(voyage('Siguiente etapa', stage() + 1));
      if (boss) actions.push(voyage('Repetir la etapa (conservas mejoras)', stage()));
      panel.show({ ...result, actions });
    };
    const ending = storyFor(stage(), 'outro');
    if (result.won && node.type === 'boss' && !save.seen[ending.key]) story(ending, show);
    else { state = 'result'; show(); }
  }

  showTitle(goTo);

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
