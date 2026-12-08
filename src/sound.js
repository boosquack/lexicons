// Every sound is synthesized with Web Audio. There are no audio files.
let ctx, bus, playing, noiseBuf;

export function makeBus(c) {
  var input = c.createGain(), lp = c.createBiquadFilter(), out = c.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 4200; lp.Q.value = 0.4;
  input.connect(lp); lp.connect(out);
  /* a small room so nothing ends abruptly */
  var len = Math.floor(c.sampleRate * 0.5), ir = c.createBuffer(2, len, c.sampleRate), seed = 7;
  for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) { seed = (seed * 16807) % 2147483647; d[i] = (seed / 1073741823 - 1) * Math.pow(1 - i / len, 3); } }
  var rv = c.createConvolver(), wet = c.createGain(); rv.buffer = ir; wet.gain.value = 0.12;
  lp.connect(rv); rv.connect(wet); wet.connect(out); out.connect(c.destination);
  return { input: input, out: out };
}
export function kit(c, dest, t0) {
  function pan(node, p) { if (p == null || !c.createStereoPanner) { node.connect(dest); return; } var s = c.createStereoPanner(); s.pan.setValueAtTime(p[0], t0); s.pan.linearRampToValueAtTime(p[1], t0 + 0.4); node.connect(s); s.connect(dest); }
  function env(g, at, dur, peak, a) { g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(peak, at + a); g.gain.exponentialRampToValueAtTime(0.0001, at + dur); }
  /* tone(freq, start, length, level, options) */
  function T(f, at, dur, g, o) {
    o = o || {}; at += t0; var s = c.createOscillator(), a = c.createGain(), head = s;
    s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, at);
    if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, at + dur * (o.bend || 0.8));
    if (o.vib) { var l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.vib[0]; lg.gain.value = o.vib[1]; l.connect(lg); lg.connect(s.frequency); l.start(at); l.stop(at + dur); }
    if (o.lp) { var q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.lp; s.connect(q); head = q; }
    head.connect(a); env(a, at, dur, g, o.a || 0.012); pan(a, o.pan); s.start(at); s.stop(at + dur + 0.03);
  }
  /* filtered noise: air, water, paper, brushes */
  function N(at, dur, g, o) {
    o = o || {}; at += t0;
    if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) { noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var d = noiseBuf.getChannelData(0), seed = 11; for (var i = 0; i < d.length; i++) { seed = (seed * 16807) % 2147483647; d[i] = seed / 1073741823 - 1; } }
    var s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain();
    s.buffer = noiseBuf; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1200, at); f.Q.value = o.q || 1;
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, at + dur);
    s.connect(f); f.connect(a); env(a, at, dur, g * 1.8, o.a || 0.01); pan(a, o.pan); s.start(at, (at * 0.37) % 1); s.stop(at + dur + 0.03);
  }
  function chime(f, at, dur, g) { T(f, at, dur, g); T(f * 2.76, at, dur * 0.4, g * 0.18); T(f * 5.4, at, dur * 0.16, g * 0.05); }
  function wood(f, at, g, p) { T(f, at, 0.16, g, { a: 0.006, pan: p }); T(f * 3.9, at, 0.05, g * 0.15, { a: 0.003, pan: p }); }
  function drop(f, at, g) { T(f, at, 0.14, g, { to: f * 2.1, a: 0.008 }); }
  function soft(f, at, dur, g) { T(f, at, dur, g, { type: 'triangle', lp: 1400, a: 0.05 }); }
  return { T: T, N: N, chime: chime, wood: wood, drop: drop, soft: soft };
}
/** Play an icon's sound. Call from a click or tap, or the browser stays silent. */
export function play(icon, { volume = 0.6 } = {}) {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Audio || !icon.sound) return;
  if (!ctx) { ctx = new Audio(); bus = makeBus(ctx); }
  ctx.resume();
  bus.out.gain.value = volume;
  const t = ctx.currentTime + 0.02;
  if (playing) playing.gain.setTargetAtTime(0, t, 0.03); // never stack sounds
  playing = ctx.createGain();
  playing.connect(bus.input);
  icon.sound(kit(ctx, playing, t));
}
