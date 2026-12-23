const jingle = (s, notes) => notes.forEach((n, i) => s.tone(n, n, 0.18, 0.18, 'triangle', i * 0.13));

const SOUNDS = {
  shot: (s) => s.tone(880, 320, 0.07, 0.04),
  hit: (s) => s.tone(240, 120, 0.05, 0.08),
  laser: (s) => s.tone(1400, 300, 0.6, 0.12, 'sawtooth'),
  boom: (s, e) => s.boom(0.25 + e.size / 90, 0.25 + e.size / 120, 900 + e.size * 30),
  hurt: (s) => { s.tone(200, 50, 0.4, 0.25, 'sawtooth'); s.boom(0.4, 0.5, 1200); },
  pickup: (s) => jingle(s, [520, 660, 880]),
  won: (s) => jingle(s, [523, 659, 784, 1047]),
  lost: (s) => jingle(s, [392, 330, 262, 196]),
};

/** Suena cada tipo de suceso una sola vez por fotograma. */
export function playEvents(synth, events) {
  const done = new Set();
  for (const e of events) {
    if (done.has(e.type)) continue;
    done.add(e.type);
    SOUNDS[e.type]?.(synth, e);
  }
}
