const KEY = 'kookyecat-ships';
export const VERSION = 1;
const fresh = () => ({ version: VERSION, missions: {}, seen: {}, muted: false });

/** Progreso en este dispositivo. Si el almacenamiento falla (modo privado), se juega sin guardar. */
export function loadSave(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage.getItem(KEY));
    return data?.version === VERSION ? { ...fresh(), ...data } : fresh();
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
