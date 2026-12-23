import { STAGES, stageOpen } from '../journey/stages.js';
import { newVoyage } from '../app/mission.js';

/** Elegir etapa: cambiar empieza una travesía nueva y conserva todo lo ganado. */
export function openStages({ panel, save, persist, done, goTo }) {
  const current = save.campaign.stage || 0;
  panel.show({
    title: 'Etapas',
    lines: ['Al cambiar de etapa empiezas su ruta desde abajo. Conservas cristales, mejoras y pilotos.'],
    actions: [
      ...STAGES.map((s, i) => ({
        label: `${i + 1}. ${s.name}${i === current ? ' (actual)' : stageOpen(save, i) ? '' : ' · bloqueada'}`,
        disabled: i === current || !stageOpen(save, i),
        run: () => { newVoyage(save, i); persist(); goTo(i); },
      })),
      { label: 'Volver al mapa', run: done },
    ],
  });
}
