// Original 8-bar arcade loop. Schedule notes against the audio clock.
let ctx,
  bus,
  timer,
  next,
  step = 0;
function tone(hz, len, volume, type = "sine", at = ctx.currentTime, end = hz) {
  const osc = ctx.createOscillator(),
    env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(hz, at);
  osc.frequency.exponentialRampToValueAtTime(end, at + len);
  env.gain.setValueAtTime(0.0001, at);
  env.gain.exponentialRampToValueAtTime(volume, at + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0001, at + len);
  osc.connect(env).connect(bus);
  osc.start(at);
  osc.stop(at + len + 0.01);
}

// A skipping eight-bar call and response with a bell doubling the pulse lead.
const tune = [
  [76, 0, 79, 81, 0, 79, 72, 0],
  [74, 76, 0, 72, 69, 0, 67, 0],
  [72, 0, 76, 77, 79, 0, 81, 84],
  [83, 0, 79, 0, 74, 76, 77, 0],
  [76, 0, 79, 81, 0, 84, 79, 0],
  [81, 79, 0, 76, 72, 74, 0, 69],
  [74, 0, 77, 81, 83, 0, 79, 77],
  [76, 72, 0, 67, 72, 0, 0, 0],
];
const bass = [48, 45, 41, 43, 48, 45, 43, 48];
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
function loop() {
  if (next < ctx.currentTime) next = ctx.currentTime;
  while (next < ctx.currentTime + 0.12) {
    const bar = Math.floor(step / 8),
      i = step % 8,
      m = tune[bar][i],
      root = bass[bar];
    if (m) {
      tone(hz(m), 0.225, 0.37, "triangle", next);
      tone(hz(m + 12), 0.126, 0.088, "sine", next + 0.018);
      tone(hz(m), 0.095, 0.045, "square", next);
    }
    if (i % 2 === 0) {
      tone(hz(root + (i === 4 ? 7 : 0)), 0.285, 0.5, "triangle", next);
      tone(115, 0.105, 0.2, "sine", next, 44);
    } else
      for (const offset of [12, 19, bar === 1 ? 15 : 16])
        tone(hz(root + offset), 0.124, 0.108, "sine", next);
    if (i % 4 === 2) tone(920, 0.068, 0.095, "triangle", next, 295);
    step = (step + 1) % 64;
    next += (60 / 136 / 2) * (i % 2 ? 0.91 : 1.09);
  }
}
export function toggle() {
  if (!ctx) {
    ctx = new AudioContext();
    bus = ctx.createGain();
    bus.gain.value = 0.26;
    bus.connect(ctx.destination);
  }
  if (timer) {
    clearInterval(timer);
    timer = null;
    ctx.suspend();
    return false;
  }
  ctx.resume();
  next = ctx.currentTime;
  loop();
  timer = setInterval(loop, 32);
  return true;
}
export function pop(f = 600) {
  if (ctx && timer) tone(f, 0.14, 0.28, "sine", ctx.currentTime, f * 1.7);
}
