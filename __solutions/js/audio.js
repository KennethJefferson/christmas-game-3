((g) => {
  let ctx,
    motor,
    gain,
    beat = -1;
  g.sound = true;
  g.music = false;
  g.unlock = () => {
    if (!window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      motor = ctx.createOscillator();
      gain = ctx.createGain();
      motor.type = "triangle";
      gain.gain.value = 0;
      motor.connect(gain).connect(ctx.destination);
      motor.start();
    }
    if (ctx.state === "suspended") ctx.resume();
  };
  g.tone = (f, d, type = "sine", music = false) => {
    if (!ctx || !(music ? g.music : g.sound)) return;
    let o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime;
    o.frequency.value = f;
    o.type = type;
    v.gain.value = type === "sawtooth" ? 0.045 : 0.09;
    v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(v).connect(ctx.destination);
    o.start();
    o.stop(t + d);
  };
  g.audio = (s) => {
    if (!ctx) return;
    gain.gain.value = g.sound && s.ride && g.mode === "play" ? 0.12 : 0;
    motor.frequency.value = 55 + Math.abs(s.ride?.v || 0) * 0.32;
    let i = Math.floor(s.time * 4);
    if (i === beat) return;
    beat = i;
    if (s.heat && i % 3 === 0) g.tone(i % 2 ? 660 : 495, 0.33, "triangle");
    let note = [
      659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0,
    ][i % 16];
    if (note) g.tone(note, 0.32, "sine", true);
    if (i % 2 === 0) g.tone(i % 4 ? 196 : 131, 0.25, "triangle", true);
  };
})(Snow);
