import { createSynth } from './synth.js';
import { createMusic } from './music/player.js';

/** Sonido completo: aplica los ajustes y se despierta con el primer gesto del jugador. */
export function createAudio(save) {
  const synth = createSynth();
  const refresh = () => {
    synth.set('sfx', !save.muted && save.settings.sfx);
    synth.set('music', !save.muted && save.settings.music);
  };
  refresh();
  // Los navegadores solo dejan sonar tras un gesto
  for (const type of ['pointerup', 'touchend', 'keydown']) addEventListener(type, synth.unlock);
  document.addEventListener('visibilitychange', () => synth.sleep(document.hidden));
  return { synth, music: createMusic(synth), refresh };
}
