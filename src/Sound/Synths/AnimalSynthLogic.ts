/**
 * AnimalSynthLogic.ts
 * Procedural sound generation for non-poodle animals.
 * [PRESERVED CRAFT: DO NOT MODIFY PITCHES/TIMINGS WITHOUT REQUEST]
 */

export const playAnimalVocal = (
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  animal: string,
  hasReverb: boolean
) => {
  const now = ctx.currentTime;

  if (animal === 'Female Opossum') {
    // Chatter vocalization (series of quick chirps)
    for (let i = 0; i < 4; i++) {
      const chirpTime = now + (i * 0.08);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2500, chirpTime);
      osc.frequency.exponentialRampToValueAtTime(1200, chirpTime + 0.04);
      gain.gain.setValueAtTime(0.04, chirpTime);
      gain.gain.exponentialRampToValueAtTime(0.001, chirpTime + 0.04);
      osc.connect(gain);
      sfxConnector(gain, hasReverb);
      osc.start(chirpTime);
      osc.stop(chirpTime + 0.04);
    }
  } else if (animal === 'White Rabbit') {
    // Gentle purr/grunt
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.2);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start();
    osc.stop(now + 0.2);
  } else if (animal === 'White Goose') {
    // Honk (Goosy Loosey)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(440, now);
    osc1.frequency.linearRampToValueAtTime(450, now + 0.1);
    osc1.frequency.linearRampToValueAtTime(440, now + 0.2);
    osc2.frequency.setValueAtTime(445, now);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    sfxConnector(gain, hasReverb);
    osc1.start();
    osc2.start();
    osc1.stop(now + 0.3);
    osc2.stop(now + 0.3);
  } else if (animal === 'Pink Pony') {
    // Neigh/Whinny
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 15;
    lfoGain.gain.value = 50;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.5);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    lfo.start();
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start();
    osc.stop(now + 0.5);
    lfo.stop(now + 0.5);
  } else if (animal === 'White Fox') {
    // High-pitched yip
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start();
    osc.stop(now + 0.15);
  }
};

export const playAnimalThump = (
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  animal: string,
  surfaceType: 'hard' | 'soft',
  hasReverb: boolean,
  volumeScale: number = 1.0
) => {
  const now = ctx.currentTime;
  
  if (animal === 'White Rabbit') {
    // Lighter, quicker thumps
    if (surfaceType === 'hard') {
      playThump(ctx, sfxConnector, now, 0.2 * volumeScale, 80, hasReverb);
    } else {
      playGrassSwish(ctx, sfxConnector, now, 0.3 * volumeScale, hasReverb);
    }
  } else if (animal === 'White Goose') {
    // Waddle sound (slappy)
    if (surfaceType === 'hard') {
      playThump(ctx, sfxConnector, now, 0.3 * volumeScale, 150, hasReverb, 0.05);
    } else {
      playGrassSwish(ctx, sfxConnector, now, 0.4 * volumeScale, hasReverb);
    }
  } else if (animal === 'Pink Pony') {
    // Heavy rhythmic thumps
    const baseFreq = surfaceType === 'hard' ? 40 : 30;
    playThump(ctx, sfxConnector, now, 0.6 * volumeScale, baseFreq, hasReverb, 0.15);
  } else if (animal === 'White Fox') {
    // Light, airy thumps
    if (surfaceType === 'hard') {
      playThump(ctx, sfxConnector, now, 0.25 * volumeScale, 60, hasReverb, 0.08);
    } else {
      playGrassSwish(ctx, sfxConnector, now, 0.35 * volumeScale, hasReverb);
    }
  } else if (animal === 'Female Opossum') {
    // Scuttling thumps
    playThump(ctx, sfxConnector, now, 0.3 * volumeScale, 50, hasReverb, 0.08);
  }
};

const playThump = (ctx: AudioContext, sfxConnector: any, startTime: number, volume: number, freq: number, hasReverb: boolean, duration: number = 0.1) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, startTime + duration);
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start(startTime);
  osc.stop(startTime + duration);
};

const playGrassSwish = (ctx: AudioContext, sfxConnector: any, startTime: number, volume: number, hasReverb: boolean) => {
  const bufferSize = ctx.sampleRate * 0.15;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1500, startTime);
  filter.Q.setValueAtTime(1.5, startTime);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume * 0.5, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
  noise.connect(filter);
  filter.connect(gain);
  sfxConnector(gain, hasReverb);
  noise.start(startTime);
};
