// WebAudio sound effects, synthesised on the spot: no audio files.
//
// A soft two-note chime climbs with the combo on each find, a low buzz
// answers a wrong click, and a little arpeggio celebrates a cleared picture.

let context = null;

function ensureContext() {
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function soundFind(combo) {
  const step = Math.min(combo, 8);
  const base = 523.25 * Math.pow(2, step / 12);
  tone(base, 0, 0.22, "sine", 0.2);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.16);
  tone(base * 2, 0.14, 0.34, "triangle", 0.1);
}

export function soundWrong() {
  tone(160, 0, 0.24, "sawtooth", 0.07);
  tone(118, 0.05, 0.28, "sawtooth", 0.06);
}

export function soundHint() {
  tone(880, 0, 0.18, "triangle", 0.12);
  tone(1174.66, 0.1, 0.26, "triangle", 0.1);
}

export function soundTick() {
  tone(1046.5, 0, 0.07, "square", 0.045);
}

export function soundWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
    tone(freq, i * 0.11, 0.42, "triangle", 0.16);
  });
}

export function soundLose() {
  [392, 329.63, 261.63].forEach((freq, i) => {
    tone(freq, i * 0.16, 0.4, "triangle", 0.13);
  });
}

export function soundClick() {
  tone(660, 0, 0.08, "triangle", 0.08);
}
