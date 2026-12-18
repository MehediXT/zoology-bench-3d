/**
 * Browser-native Web Audio API Bioacoustics & Physiological Sound Synthesizer.
 * Synthesizes realistic insect wingbeats, cicada tymbal pulses, grasshopper stridulation,
 * tree frog trills, and comparative heartbeats without external audio files.
 */

let activeCtx: AudioContext | null = null;
let stopTimeout: ReturnType<typeof setTimeout> | null = null;

export function stopBioacoustic(): void {
  if (stopTimeout) {
    clearTimeout(stopTimeout);
    stopTimeout = null;
  }
  if (activeCtx) {
    try {
      void activeCtx.close();
    } catch {
      // Ignore close errors
    }
    activeCtx = null;
  }
}

export interface BioacousticProfile {
  label: string;
  frequencyInfo: string;
}

export function getBioacousticInfo(
  specimenId: string,
  hibernationMode = false
): BioacousticProfile {
  switch (specimenId) {
    case "apis-mellifera":
      return { label: "Wingbeat Buzz", frequencyInfo: "~230 Hz asynchronous" };
    case "magicicada-septendecim":
      return { label: "Tymbal Chorus", frequencyInfo: "1.3–4.2 kHz pulsed" };
    case "aedes-aegypti":
      return { label: "Flight Whine", frequencyInfo: "~480 Hz courtship pitch" };
    case "locusta-migratoria":
      return { label: "Stridulation", frequencyInfo: "Femur-tegmen chirps" };
    case "agalychnis-callidryas":
      return { label: "Nocturnal Call", frequencyInfo: "1.8 kHz double-trill" };
    case "ursus-arctos":
      return {
        label: hibernationMode ? "Hibernation Heart" : "Active Heartbeat",
        frequencyInfo: hibernationMode ? "8 bpm winter torpor" : "45 bpm awake",
      };
    case "panthera-tigris":
      return { label: "Resonant Growl", frequencyInfo: "18–110 Hz infrasonic" };
    case "ophiophagus-hannah":
      return { label: "Threat Hiss", frequencyInfo: "600 Hz tracheal resonance" };
    case "tursiops-truncatus":
      return { label: "Sonar & Whistle", frequencyInfo: "2–18 kHz echolocation" };
    case "macrobrachium-rosenbergii":
      return { label: "Pericardial Pulse", frequencyInfo: "~85 bpm hemocyanin" };
    case "hydra-vulgaris":
      return { label: "Nematocyst Snap", frequencyInfo: "Gastrovascular pulse" };
    case "labeo-rohita":
      return { label: "Venous Heart & Swim Bladder", frequencyInfo: "~62 bpm single-circuit" };
    default:
      return { label: "Cardiac Pulse", frequencyInfo: "Physiological rhythm" };
  }
}

export function playBioacoustic(
  specimenId: string,
  options?: { hibernationMode?: boolean; onEnded?: () => void }
): void {
  stopBioacoustic();
  if (typeof window === "undefined") return;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  activeCtx = ctx;
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.22;
  master.connect(ctx.destination);

  let durationSec = 2.6;

  if (specimenId === "apis-mellifera") {
    // 230 Hz sawtooth + sub-harmonic with gentle wing-stroke FM vibrato
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(230, now);
    lfo.frequency.setValueAtTime(14, now);
    lfoGain.gain.setValueAtTime(12, now);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(480, now);
    filter.Q.setValueAtTime(2.5, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.9, now + 0.18);
    env.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    lfo.connect(lfoGain).connect(osc.frequency);
    osc.connect(filter).connect(env).connect(master);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + durationSec);
    lfo.stop(now + durationSec);
  } else if (specimenId === "aedes-aegypti") {
    // 480 Hz mosquito flight pitch with subtle Doppler pitch drift
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(465, now);
    osc.frequency.linearRampToValueAtTime(505, now + 1.1);
    osc.frequency.linearRampToValueAtTime(472, now + durationSec);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(980, now);
    filter.Q.setValueAtTime(4, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.25);
    env.gain.linearRampToValueAtTime(0.001, now + durationSec);

    osc.connect(filter).connect(env).connect(master);
    osc.start(now);
    osc.stop(now + durationSec);
  } else if (specimenId === "magicicada-septendecim") {
    // Pulsed high-frequency 17-year cicada tymbal chorus (2.4 kHz amplitude-modulated)
    const osc = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(2350, now);
    osc.frequency.linearRampToValueAtTime(1820, now + durationSec);
    mod.frequency.setValueAtTime(38, now);
    modGain.gain.setValueAtTime(0.45, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.5, now + 0.2);
    env.gain.linearRampToValueAtTime(0.001, now + durationSec);

    mod.connect(modGain).connect(env.gain);
    osc.connect(env).connect(master);
    osc.start(now);
    mod.start(now);
    osc.stop(now + durationSec);
    mod.stop(now + durationSec);
  } else if (specimenId === "locusta-migratoria") {
    // Rhythmic stridulation bursts (5 distinct chirps)
    for (let i = 0; i < 5; i++) {
      const start = now + i * 0.42;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(3200 + (i % 2) * 280, start);
      env.gain.setValueAtTime(0.001, start);
      env.gain.linearRampToValueAtTime(0.32, start + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      osc.connect(env).connect(master);
      osc.start(start);
      osc.stop(start + 0.25);
    }
    durationSec = 2.3;
  } else if (specimenId === "agalychnis-callidryas") {
    // Nocturnal tree frog crisp double-chirp "chack-chack"
    [0.05, 0.38, 1.15, 1.48].forEach((offset) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1450, start);
      osc.frequency.exponentialRampToValueAtTime(1920, start + 0.08);
      env.gain.setValueAtTime(0.001, start);
      env.gain.linearRampToValueAtTime(0.85, start + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(env).connect(master);
      osc.start(start);
      osc.stop(start + 0.15);
    });
    durationSec = 1.9;
  } else if (specimenId === "tursiops-truncatus") {
    // Bottlenose Dolphin echolocation click train + rising signature whistle
    for (let i = 0; i < 10; i++) {
      const start = now + i * 0.085;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(3400 + i * 160, start);
      env.gain.setValueAtTime(0.001, start);
      env.gain.linearRampToValueAtTime(0.55, start + 0.005);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.032);
      osc.connect(env).connect(master);
      osc.start(start);
      osc.stop(start + 0.035);
    }
    const whistle = ctx.createOscillator();
    const wEnv = ctx.createGain();
    whistle.type = "sine";
    whistle.frequency.setValueAtTime(2600, now + 0.95);
    whistle.frequency.exponentialRampToValueAtTime(5200, now + 1.55);
    whistle.frequency.exponentialRampToValueAtTime(3600, now + 2.15);
    wEnv.gain.setValueAtTime(0.001, now + 0.95);
    wEnv.gain.linearRampToValueAtTime(0.42, now + 1.12);
    wEnv.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
    whistle.connect(wEnv).connect(master);
    whistle.start(now + 0.95);
    whistle.stop(now + 2.25);
    durationSec = 2.3;
  } else if (specimenId === "panthera-tigris") {
    // Low resonant felid chuff / sub-bass growl (65 Hz sawtooth filtered low)
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(72, now);
    osc.frequency.linearRampToValueAtTime(56, now + 2.1);
    lfo.frequency.setValueAtTime(18, now);
    lfoGain.gain.setValueAtTime(14, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(240, now);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.85, now + 0.25);
    env.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
    lfo.connect(lfoGain).connect(osc.frequency);
    osc.connect(filter).connect(env).connect(master);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 2.25);
    lfo.stop(now + 2.25);
    durationSec = 2.3;
  } else if (specimenId === "ophiophagus-hannah") {
    // Low tracheal King Cobra defensive hiss (bandpass-filtered white noise)
    const bufLen = Math.floor(ctx.sampleRate * 2.1);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) ch[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(640, now);
    filter.Q.setValueAtTime(2.8, now);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.22);
    env.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    src.connect(filter).connect(env).connect(master);
    src.start(now);
    durationSec = 2.1;
  } else {
    // Physiological lub-dub cardiac pulse (slower 8 bpm in bear hibernation!)
    const isSlow =
      specimenId === "ursus-arctos" && Boolean(options?.hibernationMode);
    const interval = isSlow ? 1.85 : 0.72;
    const beats = isSlow ? 2 : 4;
    durationSec = beats * interval + 0.3;

    for (let b = 0; b < beats; b++) {
      const t0 = now + b * interval;
      [0, 0.16].forEach((sub, si) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(si === 0 ? 74 : 58, t0 + sub);
        osc.frequency.exponentialRampToValueAtTime(34, t0 + sub + 0.12);
        env.gain.setValueAtTime(0.001, t0 + sub);
        env.gain.linearRampToValueAtTime(si === 0 ? 1.0 : 0.65, t0 + sub + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, t0 + sub + 0.15);
        osc.connect(env).connect(master);
        osc.start(t0 + sub);
        osc.stop(t0 + sub + 0.16);
      });
    }
  }

  stopTimeout = setTimeout(() => {
    stopBioacoustic();
    options?.onEnded?.();
  }, durationSec * 1000 + 80);
}
