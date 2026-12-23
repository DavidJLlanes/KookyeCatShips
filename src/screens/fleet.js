import { PILOTS } from '../journey/pilots.js';
import { shipSvg } from '../ship/art.js';

/** La nave nodriza: gana un hangar ocupado con cada piloto. */
function mothership(pilots) {
  const bays = Object.entries(PILOTS).map(([id, p], i) => {
    const x = 14 + (i % 2) * 120 + (i % 2) * 92, y = 14 + Math.floor(i / 2) * 118, here = pilots.includes(id);
    const ship = here ? shipSvg(0.18).replace('<svg ', `<svg x="${x + 32}" y="${y + 6}" `) : '';
    return `<rect x="${x}" y="${y}" width="120" height="86" rx="14" fill="#101a3d" stroke="${here ? p.color : '#2b3a6b'}" stroke-width="3"/>
      ${ship}<text x="${x + 60}" y="${y + 104}" text-anchor="middle" fill="#eef3ff" font-size="14">${here ? p.name : 'Vacío'}</text>`;
  }).join('');
  return `<svg viewBox="0 0 360 370" role="img" aria-label="Nave nodriza con ${pilots.length} pilotos">
    <path d="M180 6 L214 60 L214 320 L196 364 L164 364 L146 320 L146 60 Z" fill="#56627f" stroke="#c3cee8" stroke-width="3"/>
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
