import { NODES, KINDS, nodeById } from '../journey/map.js';
import { nextIds, isDone, maxHull } from '../core/campaign.js';

const $ = (id) => document.getElementById(id);
const top = (node) => 92 - node.row * 16.5; // porcentaje desde arriba

const lines = () => NODES.flatMap((n) => n.next.map((id) => {
  const m = nodeById(id);
  return `<line x1="${n.x}" y1="${top(n)}" x2="${m.x}" y2="${top(m)}"/>`;
})).join('');

/** El mapa de la etapa: solo se puede saltar a los sistemas conectados. */
export function createMapView({ onNode, onFleet, onStory, onSettings }) {
  $('fleet').addEventListener('click', onFleet);
  $('story').addEventListener('click', onStory);
  $('settings').addEventListener('click', onSettings);
  return {
    show(save) {
      const c = save.campaign, open = nextIds(c);
      $('map-status').textContent = `♥ ${c.hull}/${maxHull(c)}   ◆ ${c.crystals}`;
      $('map-lines').innerHTML = lines();
      $('map-nodes').replaceChildren(...NODES.map((n) => {
        const b = document.createElement('button');
        const stars = save.missions[n.mission]?.stars || 0;
        b.type = 'button';
        b.className = `node ${n.type}${isDone(c, n.id) ? ' done' : ''}${c.at === n.id ? ' here' : ''}`;
        b.disabled = !open.includes(n.id) && c.at !== n.id;
        b.style.left = `${n.x}%`;
        b.style.top = `${top(n)}%`;
        b.setAttribute('aria-label', `${n.name}. ${KINDS[n.type].label}`);
        b.innerHTML = `<i>${c.at === n.id ? '▲' : KINDS[n.type].icon}</i><small>${'★'.repeat(stars)}</small>`;
        b.addEventListener('click', () => onNode(n));
        return b;
      }));
      $('map').hidden = false;
      $('map-nodes').querySelector('button:not(:disabled):not(.here)')?.focus({ preventScroll: true });
    },
    hide() { $('map').hidden = true; },
  };
}
