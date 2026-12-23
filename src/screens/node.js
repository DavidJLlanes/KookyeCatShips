import { KINDS } from '../journey/map.js';
import { EVENTS } from '../journey/events.js';
import { PILOTS } from '../journey/pilots.js';
import { arrive, applyEvent, isDone } from '../core/campaign.js';
import { openShop } from './shop.js';

function openEvent({ panel, save, persist, done }, node) {
  const settle = (event) => {
    arrive(save.campaign, node.id);
    if (event) applyEvent(save.campaign, event);
    persist();
  };
  panel.show({
    title: node.name,
    lines: ['Tus sensores detectan algo. Puede ser un premio… o un problema.'],
    actions: [
      { label: 'Investigar', run: () => {
        const e = EVENTS[Math.floor(Math.random() * EVENTS.length)];
        settle(e);
        const hull = e.hull ? ` · casco ${e.hull > 0 ? '+' : ''}${e.hull}` : '';
        panel.show({ title: node.name, lines: [e.text, `◆ +${e.crystals}${hull}`], actions: [{ label: 'Continuar', run: done }] });
      } },
      { label: 'Pasar de largo', run: () => { settle(null); done(); } },
    ],
  });
}

/** La ficha de un sistema y lo que ocurre al saltar a él. */
export function openNode(ctx, node) {
  const { panel, save, persist, done, play } = ctx;
  const solved = isDone(save.campaign, node.id);
  const enter = () => {
    if (node.type === 'shop') {
      arrive(save.campaign, node.id);
      persist();
      openShop({ ...ctx, title: node.name });
    } else if (solved) { arrive(save.campaign, node.id); persist(); done(); }
    else if (node.type === 'event') openEvent(ctx, node);
    else play(node);
  };
  const here = save.campaign.at === node.id;
  const main = node.type === 'shop' ? 'Entrar al taller' : solved ? 'Saltar (ya superado)' : 'Saltar';
  panel.show({
    title: node.name,
    lines: [KINDS[node.type].label, node.pilot && !solved && `Alguien llamado ${PILOTS[node.pilot].name} pide ayuda.`],
    actions: [
      (!here || node.type === 'shop') && { label: main, run: enter },
      node.mission && solved && { label: 'Repetir misión', run: () => play(node) },
      { label: 'Volver al mapa', run: done },
    ].filter(Boolean),
  });
}
