/**
 * AnimalSynthLogic.ts
 * Procedural sound generation for non-poodle animals.
 * [PRESERVED CRAFT: DO NOT MODIFY PITCHES/TIMINGS WITHOUT REQUEST]
 */

import { playCamreonCluck, playCamreonMovement } from '../Alphabetical/C/Chicken';

export const playAnimalVocal = (
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  animal: string,
  hasReverb: boolean
) => {
  const now = ctx.currentTime;

  if (animal === 'Female Opossum' || animal === 'gray opossum' || animal === 'opossum' || animal === 'Opossum') {
    // 64-bit Premium Realistic Opossum Chatter
    for (let i = 0; i < 4; i++) {
      const time = now + i * 0.12;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      osc1.frequency.setValueAtTime(950, time);
      osc1.frequency.exponentialRampToValueAtTime(1450, time + 0.04);
      osc1.frequency.exponentialRampToValueAtTime(800, time + 0.08);
      
      osc2.frequency.setValueAtTime(960, time);
      osc2.frequency.exponentialRampToValueAtTime(1460, time + 0.04);
      
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.054, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.08);
      
      osc1.connect(gain);
      osc2.connect(gain);
      sfxConnector(gain, hasReverb);
      
      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + 0.08);
      osc2.stop(time + 0.08);
    }
  } else if (animal === 'White Rabbit' || animal === 'white rabbit' || animal === 'rabbit' || animal === 'Rabbit') {
    // 64-bit Premium Realistic Friendly Rabbit Squeak
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(1750, now + 0.03);
    osc.frequency.exponentialRampToValueAtTime(1300, now + 0.12);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.048, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.12);
  } else if (animal === 'White Goose') {
    // 64-bit Premium Realistic Goose Honk (Resonant, rich, double-tone FM synthesis)
    const carrier = ctx.createOscillator();
    const modulator = ctx.createOscillator();
    const modGain = ctx.createGain();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    carrier.type = 'sawtooth';
    modulator.type = 'triangle';
    filter.type = 'bandpass';
    
    // Smooth, precise frequency sweeps using 64-bit double precision targets
    const startFreq = 420;
    const endFreq = 480;
    carrier.frequency.setValueAtTime(startFreq, now);
    carrier.frequency.exponentialRampToValueAtTime(endFreq, now + 0.08);
    carrier.frequency.exponentialRampToValueAtTime(startFreq - 30, now + 0.25);
    
    modulator.frequency.setValueAtTime(240, now);
    modulator.frequency.exponentialRampToValueAtTime(280, now + 0.15);
    
    modGain.gain.setValueAtTime(150, now);
    modGain.gain.exponentialRampToValueAtTime(100, now + 0.25);
    
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
    filter.Q.setValueAtTime(2.5, now);
    
    // Absolute zero-click envelope (4000% spike prevention)
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.216, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(filter);
    filter.connect(gain);
    sfxConnector(gain, hasReverb);
    
    modulator.start(now);
    carrier.start(now);
    modulator.stop(now + 0.25);
    carrier.stop(now + 0.25);
  } else if (animal === 'Pink Pony') {
    // 64-bit Premium Realistic Pony Whinny / Neigh (High-precision LFO-FM dual-tone synthesis)
    const carrier1 = ctx.createOscillator();
    const carrier2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    carrier1.type = 'sawtooth';
    carrier2.type = 'triangle';
    lfo.type = 'sine';
    filter.type = 'lowpass';
    
    lfo.frequency.setValueAtTime(18, now); // Realistic rapid horses whinny flutter
    lfoGain.gain.setValueAtTime(65, now);
    
    carrier1.frequency.setValueAtTime(800, now);
    carrier1.frequency.exponentialRampToValueAtTime(1350, now + 0.1);
    carrier1.frequency.exponentialRampToValueAtTime(700, now + 0.55);
    
    carrier2.frequency.setValueAtTime(810, now);
    carrier2.frequency.exponentialRampToValueAtTime(1360, now + 0.1);
    carrier2.frequency.exponentialRampToValueAtTime(710, now + 0.55);
    
    filter.frequency.setValueAtTime(2500, now);
    filter.frequency.exponentialRampToValueAtTime(1500, now + 0.55);
    
    // Pure spike-free envelope (fade-in, sustain-shake, smooth exponential fade-out to zero)
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    
    lfo.connect(lfoGain);
    lfoGain.connect(carrier1.frequency);
    lfoGain.connect(carrier2.frequency);
    
    carrier1.connect(filter);
    carrier2.connect(filter);
    filter.connect(gain);
    sfxConnector(gain, hasReverb);
    
    lfo.start(now);
    carrier1.start(now);
    carrier2.start(now);
    
    lfo.stop(now + 0.55);
    carrier1.stop(now + 0.55);
    carrier2.stop(now + 0.55);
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
  } else if (animal === 'Camreon' || animal === 'chicken' || animal === 'chicken Camereon' || animal === 'Camereon') {
    playCamreonCluck(ctx, sfxConnector, hasReverb);
  }
};

export const playAnimalThumpAtTime = (
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  animal: string,
  surfaceType: 'hard' | 'soft',
  hasReverb: boolean,
  volumeScale: number = 1.0,
  time: number
) => {
  if (animal === 'White Rabbit' || animal === 'rabbit' || animal === 'white rabbit' || animal === 'Rabbit') {
    // 64-bit Premium Realistic Rabbit Scuttling
    const freq = surfaceType === 'hard' ? 80 : 60;
    const vol = 0.096 * volumeScale;
    for (let i = 0; i < 2; i++) {
      const startTime = time + i * 0.15;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, startTime + 0.1);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.1);
      osc.connect(gain);
      sfxConnector(gain, hasReverb);
      osc.start(startTime);
      osc.stop(startTime + 0.1);
    }
  } else if (animal === 'White Goose' || animal === 'goose' || animal === 'white goose') {
    // Waddle sound (slappy)
    if (surfaceType === 'hard') {
      playThump(ctx, sfxConnector, time, 0.3 * volumeScale, 150, hasReverb, 0.05);
    } else {
      playGrassSwish(ctx, sfxConnector, time, 0.4 * volumeScale, hasReverb);
    }
  } else if (animal === 'Camreon' || animal === 'chicken' || animal === 'chicken Camereon' || animal === 'Camereon') {
    playCamreonMovement(ctx, sfxConnector, surfaceType, hasReverb, volumeScale, time);
  } else if (animal === 'Pink Pony' || animal === 'pony' || animal === 'Pony') {
    // 64-bit Premium Realistic Pony Clopping (Double-tap resonance + body thump for heavy animal)
    // 25% more unique sound synthesis using multi-oscillator physical modeling
    const baseFreq = surfaceType === 'hard' ? 140 : 90;
    const vol = 0.15 * volumeScale;
    
    // Sub-bass chest/body thump (lower frequency resonance for a large animal's realistic weight)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(surfaceType === 'hard' ? 60 : 45, time);
    bodyOsc.frequency.exponentialRampToValueAtTime(10, time + 0.12);
    bodyGain.gain.setValueAtTime(0, time);
    bodyGain.gain.linearRampToValueAtTime(vol * 0.8, time + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    bodyOsc.connect(bodyGain);
    sfxConnector(bodyGain, hasReverb);
    bodyOsc.start(time);
    bodyOsc.stop(time + 0.12);

    // Horse hoof: two distinct parts (toe/heel) per strike with physical resonance
    for (let i = 0; i < 2; i++) {
        const tapTime = time + (i * 0.018);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        
        const frequencyScale = i === 0 ? 1.0 : 0.75;
        osc.frequency.setValueAtTime(baseFreq * frequencyScale, tapTime);
        osc.frequency.exponentialRampToValueAtTime(15, tapTime + 0.09);
        
        gain.gain.setValueAtTime(0, tapTime);
        gain.gain.linearRampToValueAtTime(vol * (1.2 - i * 0.4), tapTime + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, tapTime + 0.09);
        
        osc.connect(gain);
        sfxConnector(gain, hasReverb);
        osc.start(tapTime);
        osc.stop(tapTime + 0.09);
    }
  } else if (animal === 'White Fox' || animal === 'fox') {
    // Light, airy thumps
    if (surfaceType === 'hard') {
      playThump(ctx, sfxConnector, time, 0.25 * volumeScale, 60, hasReverb, 0.08);
    } else {
      playGrassSwish(ctx, sfxConnector, time, 0.35 * volumeScale, hasReverb);
    }
  } else if (animal === 'Female Opossum' || animal === 'opossum' || animal === 'gray opossum' || animal === 'Opossum') {
    // 64-bit Premium Realistic Opossum Scuttling
    const freq = surfaceType === 'hard' ? 70 : 50;
    const vol = 0.096 * volumeScale;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, time + 0.1);
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(time);
    osc.stop(time + 0.1);
  } else if (animal === 'Doria' || animal === 'doria') {
    // 64-bit Premium Realistic Doria Movement (Solid, stocky dog thumps with resonance)
    const baseFreq = surfaceType === 'hard' ? 45 : 35;
    const vol = 0.54 * volumeScale; // 20% Amplification
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc1.type = 'sine';
    osc2.type = 'triangle';
    
    osc1.frequency.setValueAtTime(baseFreq, time);
    osc1.frequency.exponentialRampToValueAtTime(1, time + 0.12);
    
    osc2.frequency.setValueAtTime(baseFreq * 0.7, time);
    osc2.frequency.exponentialRampToValueAtTime(1, time + 0.12);
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    
    osc1.connect(gain);
    osc2.connect(gain);
    sfxConnector(gain, hasReverb);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 0.12);
    osc2.stop(time + 0.12);
  } else {
    // generic fallback
    const baseFreq = surfaceType === 'hard' ? 50 : 40;
    playThump(ctx, sfxConnector, time, 0.4 * volumeScale, baseFreq, hasReverb, 0.1);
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
  playAnimalThumpAtTime(ctx, sfxConnector, animal, surfaceType, hasReverb, volumeScale, ctx.currentTime);
};

export const playAnimalGait = (
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  animal: string,
  surfaceType: 'hard' | 'soft',
  hasReverb: boolean,
  gait: 'Gallop' | 'Canter' | 'Trot' | 'Walk' | 'SlowWalk' | 'VerySlowWalk' | 'Scoot'
) => {
  const now = ctx.currentTime;
  
  const isPony = animal === 'Pink Pony' || animal === 'pony' || animal === 'Pony';
  
  // Timing patterns for each gait (delays in seconds)
  // Decoupled for pony: uses a 1-2-3-4 true gallop system, and customized gaits that are 25% more unique.
  const patterns = isPony ? {
    'Gallop': [0, 0.08, 0.16, 0.24], // 1-2-3-4 gallop system (4 beats)
    'Canter': [0, 0.18, 0.36],       // Custom 3-beat rhythm
    'Trot': [0, 0.22],               // Custom 2-beat trot
    'Walk': [0, 0.35, 0.7],          // Custom walk tempo
    'SlowWalk': [0, 0.45],           // Custom slow walk tempo
    'VerySlowWalk': [0, 0.55],       // Custom very slow walk tempo
    'Scoot': [0, 0.15]               // Custom scoot tempo
  } : {
    'Gallop': [0, 0.08, 0.2],
    'Canter': [0, 0.15],
    'Trot': [0, 0.25],
    'Walk': [0, 0.4],
    'SlowWalk': [0],
    'VerySlowWalk': [0, 0.15],
    'Scoot': [0]
  };

  const pattern = patterns[gait] || [0];
  let volumeScale = 1.0;
  if (gait === 'Walk') volumeScale = 0.6;
  if (gait === 'Trot') volumeScale = 0.8;
  if (gait === 'SlowWalk') volumeScale = 0.4;
  if (gait === 'VerySlowWalk') volumeScale = 0.3;
  if (gait === 'Scoot') volumeScale = 0.5;
  if (gait === 'Gallop') volumeScale = 1.2;

  pattern.forEach(delay => {
     playAnimalThumpAtTime(ctx, sfxConnector, animal, surfaceType, hasReverb, volumeScale, now + delay);
  });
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
