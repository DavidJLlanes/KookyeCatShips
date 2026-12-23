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
import { createPause } from './app/pause.js';
import { startLoop } from './app/loop.js';
import { createHud } from './ui/hud.js';

async function boot() {
  const host = document.getElementById('game');
  const view = await createStage(host);
  const textures = await makeTextures();
  const input = createInput();
  const game = createGame(view.height);
  const stress = createStress();
  const quality = createQuality();
  const scene = createScene(view, textures, game, stress);
  let hud;
  const pause = createPause((on) => hud.setPaused(on));
  hud = createHud({ onPause: pause.toggle, onStress: () => (stress.on = !stress.on) });

  bindTouch(host, input);
  bindKeyboard(input, pause.toggle);
  addEventListener('resize', () => { view.resize(); game.resize(view.height); });

  startLoop({
    poll: createGamepad(input, pause.toggle),
    isPaused: () => pause.on,
    step(dt) {
      const intent = readIntent(input, view.scale);
      game.step(dt, intent);
      stress.step(dt * intent.timeScale, game.height);
    },
    draw(alpha, dt, realDt) {
      if (input.source !== 'none') hud.hideHint();
      if (pause.on) { input.drag.x = 0; input.drag.y = 0; }
      else if (quality.frame(realDt)) scene.setQuality(quality.level);
      scene.draw(alpha, dt);
      hud.update(quality);
    },
  });
}

boot().catch((err) => {
  console.error(err);
  const box = document.getElementById('error');
  box.textContent = 'No se ha podido arrancar el juego. Comprueba que el navegador tiene WebGL activado.';
  box.hidden = false;
});
