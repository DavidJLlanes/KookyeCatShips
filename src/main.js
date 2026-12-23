import { createStage } from './render/stage.js';
import { makeTextures } from './render/textures.js';
import { createInput } from './input/state.js';
import { bindTouch } from './input/touch.js';
import { bindKeyboard } from './input/keyboard.js';
import { createGamepad } from './input/gamepad.js';
import { readIntent } from './core/intent.js';
import { createQuality } from './core/quality.js';
import { createGame } from './app/game.js';
import { createStress } from './app/stress.js';
import { createScene } from './app/scene.js';
import { createFlow } from './app/flow.js';
import { createPause } from './app/pause.js';
import { startLoop } from './app/loop.js';
import { createHud } from './ui/hud.js';
import { createPadNav } from './ui/padNav.js';
import { createSynth } from './audio/synth.js';
import { playEvents } from './audio/sfx.js';
import { loadSave, writeSave } from './storage/save.js';

async function boot() {
  const host = document.getElementById('game');
  const view = await createStage(host);
  const textures = await makeTextures();
  const input = createInput();
  const game = createGame(view.height);
  const stress = createStress();
  const quality = createQuality();
  const synth = createSynth();
  const save = loadSave();
  const scene = createScene(view, textures, game, stress);
  const flow = createFlow({ game, save, input, onStart: () => scene.clear() });
  const pause = createPause((on) => hud.setPaused(on), () => flow.playing);
  const hud = createHud({
    onPause: pause.toggle,
    onExit: () => { pause.toggle(); flow.exit(); },
    onStress: () => (stress.on = !stress.on),
    onMute: () => { synth.mute((save.muted = !save.muted)); writeSave(save); return save.muted; },
  });
  document.getElementById('mute').setAttribute('aria-pressed', save.muted);
  const nav = createPadNav();

  // Los navegadores solo dejan sonar tras un gesto del jugador
  const unlock = () => { synth.unlock(); synth.mute(save.muted); };
  for (const type of ['pointerup', 'touchend', 'keydown']) addEventListener(type, unlock);
  bindTouch(host, input);
  bindKeyboard(input, pause.toggle);
  addEventListener('resize', () => { view.resize(); game.resize(view.height); });

  startLoop({
    poll: createGamepad(input, pause.toggle, undefined, nav.confirm, nav.move),
    isPaused: () => pause.on || flow.blocking,
    step(dt) {
      const intent = readIntent(input, view.scale);
      game.step(dt, intent);
      stress.step(dt * intent.timeScale, game.height);
    },
    draw(alpha, dt, realDt) {
      if (input.source !== 'none') hud.hideHint();
      if (pause.on) { input.drag.x = 0; input.drag.y = 0; }
      else if (quality.frame(realDt)) scene.setQuality(quality.level);
      const events = game.events.splice(0);
      scene.events(events);
      playEvents(synth, events);
      scene.draw(alpha, dt);
      flow.update(dt);
      hud.update(quality, game);
    },
  });
}

boot().catch((err) => {
  console.error(err);
  const box = document.getElementById('error');
  box.textContent = 'No se ha podido arrancar el juego. Comprueba que el navegador tiene WebGL activado.';
  box.hidden = false;
});
