/** Sonidos sintetizados: un tono que se desliza o un golpe de ruido. */
export function createSynth() {
  let ctx = null, out = null, noise = null;
  const unlock = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      out = ctx.createGain();
      out.gain.value = 0.5;
      out.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state !== 'running') ctx.resume();
  };
  const envelope = (volume, start, length) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(volume, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + length);
    g.connect(out);
    return g;
  };
  return {
    unlock,
    mute(on) { if (out) out.gain.value = on ? 0 : 0.5; },
    tone(from, to, length, volume, type = 'square', delay = 0) {
      if (!ctx) return;
      const t = ctx.currentTime + delay, o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(from, t);
      o.frequency.exponentialRampToValueAtTime(to, t + length);
      o.connect(envelope(volume, t, length));
      o.start(t);
      o.stop(t + length);
    },
    boom(length, volume, cutoff) {
      if (!ctx) return;
      const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
      src.buffer = noise;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(cutoff, t);
      f.frequency.exponentialRampToValueAtTime(80, t + length);
      src.connect(f).connect(envelope(volume, t, length));
      src.start(t);
      src.stop(t + length);
    },
  };
}
