/* Every sound is made live in the browser, so there are no audio files.
   The waltz drifts further out of tune with every loop. */

const AUDIO = (() => {
  let ctx, master, musicBus, on = true, timer = null, beat = 0, next = 0, wear = 0, wanted = false;

  function start() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = on ? .8 : 0; master.connect(ctx.destination);
      musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
    }
    if (ctx.state === "suspended") ctx.resume();
    if (!timer) { next = ctx.currentTime + .1; timer = setInterval(schedule, 120); }
  }

  function tone(freq, at, len, vol, type = "sine", bus = master) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + .008);
    g.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(g).connect(bus); o.start(at); o.stop(at + len + .05);
  }

  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  // an original eight-bar waltz in A minor: [bass, chord, chord] and a melody
  const bass = [[45, 60, 64], [45, 60, 64], [50, 62, 65], [50, 62, 65], [52, 59, 64], [52, 59, 62], [45, 60, 64], [45, 57, 60]];
  const tune = [76, 0, 72, 71, 72, 69, 77, 0, 74, 72, 74, 70, 76, 0, 71, 68, 71, 74, 72, 71, 69, 69, 0, 0];

  function schedule() {
    if (!ctx) return;
    while (next < ctx.currentTime + .3) {
      if (wanted) {
        const drift = () => 1 + (Math.random() - .5) * wear * .0035;
        const b = bass[Math.floor(beat / 3) % 8][beat % 3], m = tune[beat % 24];
        tone(hz(b) * drift(), next, beat % 3 ? .4 : .9, beat % 3 ? .05 : .11, "triangle", musicBus);
        if (m) { tone(hz(m) * drift(), next, 1.1, .1, "sine", musicBus); tone(hz(m + 12) * drift(), next, .5, .025, "sine", musicBus); }
        beat++;
      }
      next += .43;
    }
  }

  return {
    start,
    music(play, loop = 1) {
      wanted = play; wear = loop;
      if (musicBus) musicBus.gain.setTargetAtTime(play ? .55 : 0, ctx.currentTime, .4);
    },
    toggle(v) { on = v; if (master) master.gain.setTargetAtTime(on ? .8 : 0, ctx.currentTime, .05); },
    hush(h) { if (ctx) h ? ctx.suspend() : ctx.resume(); },
    bell() {
      if (!ctx) return; const t = ctx.currentTime;
      [[1, .3, 3.4], [2.01, .16, 2.4], [2.76, .1, 1.6], [5.4, .05, .8]].forEach(([r, v, l]) => tone(130 * r, t, l, v));
    },
    glass() {
      if (!ctx) return; const t = ctx.currentTime;
      for (let i = 0; i < 12; i++) tone(1800 + Math.random() * 4200, t + Math.random() * .22, .12 + Math.random() * .3, .05, "triangle");
    },
    chime() { if (!ctx) return; const t = ctx.currentTime; [72, 76, 79, 84].forEach((n, i) => tone(hz(n), t + i * .11, 1.4, .11)); },
    tick() { if (!ctx) return; const t = ctx.currentTime; tone(2100, t, .05, .09, "square"); tone(1500, t + .5, .05, .07, "square"); }
  };
})();
