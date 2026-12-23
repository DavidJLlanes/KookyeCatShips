import { freshCampaign } from '../core/campaign.js';

const KEY = 'kookyecat-ships';
export const VERSION = 2;
const settings = () => ({ music: true, sfx: true, vibrate: true, fps: false });
const fresh = () => ({ version: VERSION, missions: {}, seen: {}, muted: false, settings: settings(), campaign: freshCampaign() });

/** La versión 1 no tenía viaje: se conservan récords y se convierten en cristales. */
function migrate(data) {
  if (data?.version === 1) {
    const out = { ...fresh(), ...data, version: VERSION, settings: settings(), campaign: freshCampaign() };
    out.campaign.crystals = Object.values(out.missions).reduce((n, m) => n + Math.floor(m.best / 100), 0);
    return out;
  }
  return data?.version === VERSION ? { ...fresh(), ...data, settings: { ...settings(), ...data.settings } } : fresh();
}

/** Progreso en este dispositivo. Si el almacenamiento falla (modo privado), se juega sin guardar. */
export function loadSave(storage = globalThis.localStorage) {
  try {
    return migrate(JSON.parse(storage.getItem(KEY)));
  } catch {
    return fresh();
  }
}

export function writeSave(data, storage = globalThis.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
