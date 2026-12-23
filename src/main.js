import { createStage } from './render/stage.js';
import { makeTextures } from './render/textures.js';
import { createInput } from './input/state.js';
import { bindTouch } from './input/touch.js';
import { bindKeyboard } from './input/keyboard.js';
import { createGamepad } from './input/gamepad.js';
import { readIntent } from './core/intent.js';
import { createQuality } from './core/quality.js';
import { createGame } from './app/game.js';
import { createScene } from './app/scene.js';
import { createFlow } from './app/flow.js';
import { createPause } from './app/pause.js';
import { startLoop } from './app/loop.js';
import { createHud } from './ui/hud.js';
import { createPadNav } from './ui/padNav.js';
import { createAudio } from './audio/setup.js';
import { playEvents } from './audio/sfx.js';
import { loadSave, writeSave } from './storage/save.js';
import { registerWorker } from './pwa/register.js';
import { ENEMIES } from './enemies/registry.js';
import { STAGES } from './journey/stages.js';

async function boot() {
  const host = document.getElementById('game');
  const view = await createStage(host);
  const textures = await makeTextures();
  const input = createInput();
  const game = createGame(view.height);
  const quality = createQuality();
  const save = loadSave();
  const audio = createAudio(save);
  const scene = createScene(view, textures, game);
  const flow = createFlow({ game, save, input, onSettings: audio.refresh,
    onStart: () => { scene.clear(); scene.jump(); scene.tint(STAGES[save.campaign.stage || 0].tint); } });
  const pause = createPause((on) => hud.setPaused(on), () => flow.playing);
  const hud = createHud({
    onPause: pause.toggle,
    onExit: () => { pause.toggle(); flow.exit(); },
    onMute: () => { save.muted = !save.muted; audio.refresh(); writeSave(save); return save.muted; },
  });
  document.getElementById('mute').setAttribute('aria-pressed', save.muted);
  const nav = createPadNav();

  bindTouch(host, input);
  bindKeyboard(input, pause.toggle);
  addEventListener('resize', () => { view.resize(); game.resize(view.height); });

  startLoop({
    poll: createGamepad(input, pause.toggle, undefined, nav.confirm, nav.move),
    isPaused: () => pause.on || flow.blocking,
    step: (dt) => game.step(dt, readIntent(input, view.scale)),
    draw(alpha, dt, realDt) {
      if (input.source !== 'none') hud.hideHint();
      if (pause.on) { input.drag.x = 0; input.drag.y = 0; }
      else if (quality.frame(realDt)) scene.setQuality(quality.level);
      const events = game.events.splice(0);
      scene.events(events);
      playEvents(audio.synth, events);
      if (save.settings.vibrate && events.some((e) => e.type === 'hurt')) navigator.vibrate?.(90);
      const boss = game.enemies.items.some((e) => e.alive && ENEMIES[e.type].boss);
      audio.music.update(!flow.playing ? 'calm' : boss ? 'boss' : 'combat');
      scene.draw(flow.blocking ? 1 : alpha, pause.on ? 0 : realDt); // el fondo sigue vivo en los menús
      flow.update(dt);
      hud.update(quality, game, save.settings.fps);
    },
  });
}

registerWorker();
boot().catch((err) => {
  console.error(err);
  const box = document.getElementById('error');
  box.textContent = 'No se ha podido arrancar el juego. Comprueba que el navegador tiene WebGL activado.';
  box.hidden = false;
});
