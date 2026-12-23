/** Sonidos sintetizados, con un canal para efectos y otro para música. */
export function createSynth() {
  let ctx = null, noise = null;
  const buses = {};
  const levels = { sfx: 0.5, music: 0.22 };
  const on = { sfx: true, music: true };
  const apply = () => { for (const k in buses) buses[k].gain.value = on[k] ? levels[k] : 0; };
  const unlock = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      for (const k in levels) (buses[k] = ctx.createGain()).connect(ctx.destination);
      apply();
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state !== 'running' && !document.hidden) ctx.resume();
  };
  const envelope = (volume, start, length, bus) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(volume, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + length);
    g.connect(buses[bus]);
    return g;
  };
  return {
    unlock,
    get now() { return ctx?.state === 'running' ? ctx.currentTime : null; },
    set(channel, value) { on[channel] = value; apply(); },
    sleep(hidden) { if (ctx) ctx[hidden ? 'suspend' : 'resume'](); },
    tone(from, to, length, volume, type = 'square', delay = 0, bus = 'sfx') {
      if (!ctx) return;
      const t = ctx.currentTime + delay, o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(from, t);
      o.frequency.exponentialRampToValueAtTime(to, t + length);
      o.connect(envelope(volume, t, length, bus));
      o.start(t);
      o.stop(t + length);
    },
    boom(length, volume, cutoff, delay = 0, bus = 'sfx') {
      if (!ctx) return;
      const t = ctx.currentTime + delay, src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
      src.buffer = noise;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(cutoff, t);
      f.frequency.exponentialRampToValueAtTime(80, t + length);
      src.connect(f).connect(envelope(volume, t, length, bus));
      src.start(t);
      src.stop(t + length);
    },
  };
}
