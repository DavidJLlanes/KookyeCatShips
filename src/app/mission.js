import { MISSIONS } from '../levels/index.js';
import { STAGES } from '../journey/stages.js';
import { PILOTS } from '../journey/pilots.js';
import { finishMission, loadout, freshCampaign, maxHull } from '../core/campaign.js';
import { starsFor, record } from '../core/progress.js';

export function startMission(game, save, node) {
  game.reset(MISSIONS.find((m) => m.id === node.mission), loadout(save.campaign), STAGES[save.campaign.stage || 0].tough);
}

/** Apunta el resultado y devuelve lo que hay que contar al jugador. */
export function endMission(game, save, node) {
  const won = game.status === 'won';
  const stars = starsFor(won, game.ship.hits);
  if (won) record(save, node.mission, { score: game.score, stars });
  const { crystals, pilot } = finishMission(save.campaign, node, { won, score: game.score, hull: game.ship.hull });
  return {
    won,
    title: won ? 'Misión cumplida' : 'Nave destruida',
    lines: [
      won && '★'.repeat(stars) + '☆'.repeat(3 - stars),
      `Puntos: ${game.score} · ◆ +${crystals}`,
      pilot && `${PILOTS[pilot].name} se une a tu flota: ${PILOTS[pilot].gift.toLowerCase()}.`,
      !won && 'Vuelves al último sistema seguro. Conservas cristales, mejoras y pilotos.',
    ],
  };
}

/** Tras vencer al jefe se puede volver a recorrer la etapa con todo lo ganado. */
export function newVoyage(save, stage = save.campaign.stage || 0) {
  const { crystals, upgrades, pilots } = save.campaign;
  save.campaign = { ...freshCampaign(), stage, crystals, upgrades, pilots };
  save.campaign.hull = maxHull(save.campaign);
}
