import { TRACKS, freq } from './tracks.js';

/** Programa las notas con un poco de adelanto para que el ritmo no tiemble. */
export function createMusic(synth) {
  let name = null, step = 0, next = 0;
  const play = (track, delay, length) => {
    const bar = Math.floor(step / 16) % track.chords.length, i = step % 16;
    const note = (n, vol, type, len) => {
      if (n === null) return;
      const f = freq(track.root, n + track.chords[bar]);
      synth.tone(f, f, len, vol, type, delay, 'music');
    };
    note(track.bass[i], 0.5, 'triangle', length * 1.8);
    note(track.lead[i], 0.16, 'square', length * 2.2);
    if (!track.drums) return;
    if (i % 4 === 0) synth.tone(150, 40, 0.12, 0.8, 'sine', delay, 'music');
    if (i % 2 === 1) synth.boom(0.04, 0.12, 8000, delay, 'music');
    if (i % 8 === 4) synth.boom(0.12, 0.4, 3000, delay, 'music');
  };
  return {
    update(wanted) {
      const now = synth.now;
      if (now === null) return;
      if (wanted !== name) [name, step, next] = [wanted, 0, now + 0.05];
      const track = TRACKS[name], length = 60 / track.bpm / 4;
      if (next < now - 0.2) next = now + 0.05; // tras una pausa no se amontonan notas
      for (; next < now + 0.2; next += length, step++) play(track, Math.max(0, next - now), length);
    },
  };
}
