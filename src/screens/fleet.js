import { PILOTS } from '../journey/pilots.js';
import { shipSvg } from '../ship/art.js';

/** La nave nodriza: gana un hangar ocupado con cada piloto. */
function mothership(pilots) {
  const bays = Object.entries(PILOTS).map(([id, p], i) => {
    const x = i ? 222 : 38, here = pilots.includes(id);
    const ship = here ? shipSvg(0.22).replace('<svg ', `<svg x="${x + 16}" y="42" `) : '';
    return `<rect x="${x}" y="34" width="100" height="100" rx="14" fill="#101a3d" stroke="${here ? p.color : '#2b3a6b'}" stroke-width="3"/>
      ${ship}<text x="${x + 50}" y="154" text-anchor="middle" fill="#eef3ff" font-size="15">${here ? p.name : 'Vacío'}</text>`;
  }).join('');
  return `<svg viewBox="0 0 360 170" role="img" aria-label="Nave nodriza con ${pilots.length} pilotos">
    <path d="M180 4 L232 60 L232 120 L206 150 L154 150 L128 120 L128 60 Z" fill="#56627f" stroke="#c3cee8" stroke-width="3"/>
    <circle cx="180" cy="66" r="15" fill="#4ff0ff"/>${bays}</svg>`;
}

export function openFleet({ panel, save, done }) {
  const { pilots } = save.campaign;
  panel.show({
    title: 'Tu flota',
    art: mothership(pilots),
    lines: pilots.length
      ? pilots.map((id) => `${PILOTS[id].name}: ${PILOTS[id].gift.toLowerCase()}.`)
      : ['Todavía vuelas solo. Busca las señales de socorro (✚).'],
    actions: [{ label: 'Volver al mapa', run: done }],
  });
}
