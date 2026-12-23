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
import { createScreens } from './app/screens.js';
import { createPause } from './app/pause.js';
import { startLoop } from './app/loop.js';
import { createHud } from './ui/hud.js';
import { createSynth } from './audio/synth.js';
import { playEvents } from './audio/sfx.js';

async function boot() {
  const host = document.getElementById('game');
  const view = await createStage(host);
  const textures = await makeTextures();
  const input = createInput();
  const game = createGame(view.height);
  const stress = createStress();
  const quality = createQuality();
  const synth = createSynth();
  const scene = createScene(view, textures, game, stress);
  const screens = createScreens({ input, onRetry: () => { game.reset(); scene.clear(); } });
  let hud, muted = false;
  const pause = createPause((on) => hud.setPaused(on), () => !screens.blocking && !screens.end.open);
  hud = createHud({ onPause: pause.toggle, onStress: () => (stress.on = !stress.on),
    onMute: () => { synth.mute((muted = !muted)); return muted; } });

  // Los navegadores solo dejan sonar tras un gesto del jugador
  for (const type of ['pointerup', 'touchend', 'keydown']) addEventListener(type, synth.unlock);
  bindTouch(host, input);
  bindKeyboard(input, pause.toggle);
  addEventListener('resize', () => { view.resize(); game.resize(view.height); });

  startLoop({
    poll: createGamepad(input, pause.toggle, undefined, screens.confirm),
    isPaused: () => pause.on || screens.blocking,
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
      screens.end.update(game, dt);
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
