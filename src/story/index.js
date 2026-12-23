import intro from './intro.js';
import outro from './outro.js';
import { STAGE_STORY } from './stages.js';

/** Viñetas y marca de "ya vista" de una etapa. `moment` es 'intro' u 'outro'. */
export function storyFor(stage, moment) {
  if (stage === 0) return { panels: moment === 'intro' ? intro : outro, key: moment };
  return { panels: STAGE_STORY[stage][moment], key: `${moment}${stage + 1}` };
}
