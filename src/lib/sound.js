/**
 * Tiny WebAudio sound kit — synthesised, no asset files, no autoplay violations.
 * All sounds are subtle by design.
 */

let ctx = null;
let muted = false;

function ac() {
  if (typeof window === "undefined") return null;

  if (!ctx) {
    const Ctor =
      window.AudioContext || window.webkitAudioContext;

    if (!Ctor) return null;

    ctx = new Ctor();
  }

  if (ctx.state === "suspended") {
    ctx.resume();
  }

  return ctx;
}

export function setMuted(v) {
  muted = v;
}

export function isMuted() {
  return muted;
}

function tone(
  freq,
  dur,
  type = "sine",
  gain = 0.06,
  delay = 0
) {
  const c = ac();

  if (!c || muted) return;

  const t0 = c.currentTime + delay;

  const osc = c.createOscillator();
  const g = c.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);

  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(
    gain,
    t0 + 0.012
  );
  g.gain.exponentialRampToValueAtTime(
    0.0001,
    t0 + dur
  );

  osc.connect(g).connect(c.destination);

  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(
  dur,
  gain = 0.05,
  filterHz = 1600
) {
  const c = ac();

  if (!c || muted) return;

  const frames = Math.floor(
    c.sampleRate * dur
  );

  const buf = c.createBuffer(
    1,
    frames,
    c.sampleRate
  );

  const data = buf.getChannelData(0);

  for (let i = 0; i < frames; i++) {
    data[i] =
      (Math.random() * 2 - 1) *
      (1 - i / frames);
  }

  const src = c.createBufferSource();
  src.buffer = buf;

  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = filterHz;

  const g = c.createGain();
  g.gain.value = gain;

  src.connect(f)
    .connect(g)
    .connect(c.destination);

  src.start();
}

export const sfx = {
  startup() {
    [392, 523.25, 659.25, 783.99].forEach(
      (f, i) =>
        tone(
          f,
          0.5,
          "sine",
          0.05,
          i * 0.11
        )
    );
  },

  key() {
    noise(0.035, 0.035, 2400);
  },

  paper() {
    noise(0.35, 0.05, 900);
  },

  pop() {
    tone(880, 0.09, "triangle", 0.05);
    tone(
      1320,
      0.07,
      "sine",
      0.03,
      0.04
    );
  },

  shutter() {
    noise(0.06, 0.07, 3200);
    noise(0.05, 0.05, 1200);
  },

  gift() {
    [523.25, 659.25, 880].forEach(
      (f, i) =>
        tone(
          f,
          0.35,
          "triangle",
          0.045,
          i * 0.07
        )
    );
  },

  blow() {
    noise(0.7, 0.07, 500);
  },

  error() {
    tone(
      196,
      0.18,
      "square",
      0.035
    );

    tone(
      155,
      0.22,
      "square",
      0.03,
      0.12
    );
  },

  unlock() {
    [523.25, 783.99, 1046.5].forEach(
      (f, i) =>
        tone(
          f,
          0.6,
          "sine",
          0.05,
          i * 0.09
        )
    );
  },
};

/** Slow generative piano-ish pad for the emotional scenes. */
export function startPiano() {
  const c = ac();

  if (!c || muted) {
    return () => {};
  }

  const notes = [
    261.63,
    329.63,
    392.0,
    440.0,
    493.88,
    587.33,
  ];

  let i = 0;

  const id = window.setInterval(() => {
    const f = notes[i % notes.length];

    tone(
      f,
      2.6,
      "sine",
      0.028
    );

    tone(
      f / 2,
      3.2,
      "sine",
      0.018,
      0.08
    );

    i += Math.random() > 0.5 ? 1 : 2;
  }, 1700);

  return () => window.clearInterval(id);
}
