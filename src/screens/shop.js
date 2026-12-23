import { UPGRADES, REPAIR_COST } from '../journey/upgrades.js';
import { nextCost, buy, repair, maxHull } from '../core/campaign.js';

/** Taller: reparar y comprar mejoras permanentes. */
export function openShop({ panel, save, persist, done, title }) {
  const c = save.campaign;
  const again = () => { persist(); openShop({ panel, save, persist, done, title }); };
  const offers = UPGRADES.map((u) => {
    const cost = nextCost(c, u.id), level = c.upgrades[u.id] || 0;
    const tag = cost === null ? 'al máximo' : `◆ ${cost}`;
    return { label: `${u.name} ${'●'.repeat(level)}${'○'.repeat(u.cost.length - level)} · ${tag}`,
      disabled: cost === null || c.crystals < cost, run: () => { buy(c, u.id); again(); } };
  });
  panel.show({
    title,
    lines: [`Tienes ◆ ${c.crystals} cristales · casco ♥ ${c.hull}/${maxHull(c)}`,
      UPGRADES.map((u) => `${u.name}: ${u.desc.toLowerCase()}`).join('. ') + '.'],
    actions: [
      { label: `Reparar ♥ +1 · ◆ ${REPAIR_COST}`, disabled: c.hull >= maxHull(c) || c.crystals < REPAIR_COST,
        run: () => { repair(c); again(); } },
      ...offers,
      { label: 'Volver al mapa', run: done },
    ],
  });
}
