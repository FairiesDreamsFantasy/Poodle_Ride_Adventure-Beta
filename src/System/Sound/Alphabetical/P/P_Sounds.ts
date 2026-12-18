
import { SoundContext } from '../SoundContext';
import { 
  NO_REVERB
} from "../../Reverberation_Effects_List";
import {
  getReverbProfileForArea,
  shouldResetReverbForArea,
  getEffectiveEchoState,
  isMeditationArea,
  isInternalReverbEnabled
} from "../../Reverberation_Effects_List/Algorithms";
import { playElegantBark } from "../../../../Characters/Poodles/Abigay_Rose_Kone/PoodleSounds";
import { playAnninneAmeliaBark } from "../../../../Characters/Poodles/Anninne-Amelia_Rose_Julisus/PoodleSounds";

export const P_Sounds = {
  async playPoodleBark(contextState: any, x: number = 0, y: number = 0, z: number = 0, area: string = 'Foyer', animal: string = 'Abigay Rose Kone', barkType: string = 'Generic') {
    try {
      contextState.init();
      const { ctx, sfxGain, reverbDelay } = contextState;
      
      const profile = getReverbProfileForArea(area);
      const hasReverb = profile && profile !== NO_REVERB;
      const disableInternalEcho = profile.disableInternalEcho || false;
      
      if (hasReverb) {
        contextState.setReverbProfile(profile);
      } else if (shouldResetReverbForArea(area)) {
        contextState.setReverbProfile(null);
      }

      const isSpecificMeditationArea = isMeditationArea(area);
      const effectiveDisableInternalEcho = getEffectiveEchoState(area, disableInternalEcho);

      const barkGain = ctx.createGain();
      barkGain.connect(sfxGain);
      if (hasReverb) {
        barkGain.connect(reverbDelay);
      }

      const internalReverbEnabled = isInternalReverbEnabled(area, isSpecificMeditationArea);
      const disableDescendingPitch = false;

      // New Animal Logic
      const poodleNames = [
        'Abigay Rose Kone',
        'Anninne-Amelia Rose Julisus',
        'Abigail',
        'Emerald Rose Kone',
        'Doria',
        'Abigail_Marigold_Kenatta'
      ];
      const isPoodle = poodleNames.includes(animal);
      
      if (isPoodle) {
        if (animal === 'Anninne-Amelia Rose Julisus') {
           playAnninneAmeliaBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, barkType as any, disableDescendingPitch);
        } else if (animal === 'Abigail' || animal === 'Abigail_Marigold_Kenatta') {
          playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 800);
        } else if (animal === 'Emerald Rose Kone') {
          playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 760);
        } else if (animal === 'Doria') {
          playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 828);
        } else {
          playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch);
        }
      } else {
        // Import procedural animal sounds
        const { playAnimalVocal } = await import('../../Synths/AnimalSynthLogic');
        const panner = contextState.createPanner(x, y, z);
        panner.connect(barkGain);
        playAnimalVocal(ctx, (node, reverb) => {
          node.connect(panner);
        }, animal, hasReverb);
      }
    } catch (e) {
      console.error("playPoodleBark failed:", e);
    }
  },

  async playPianoMusic(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, createPanner, connectSFX } = context;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25];
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const startTime = now + (index * 0.2);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.1, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
      const panner = createPanner(x, y, z);
      connectSFX(panner, true);
      osc.connect(gain);
      gain.connect(panner);
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    });
  },

  async playPointEarned(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.1);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  },

  async playPetSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const duration = 0.4;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + duration);
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    noise.start();
    noise.stop(now + duration);
  },

  async playFeatherGraspSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.Q.setValueAtTime(5, now);
    
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    noise.connect(filter).connect(gain).connect(createPanner(x, y, z)).connect(sfxGain);
    noise.start();
  },

  async playPointDing(context: SoundContext, count: number = 1, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const gPitch = 392.00;
    for (let i = 0; i < count; i++) {
      const time = now + i * 0.2;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = createPanner(x, y, z);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(gPitch, time);
      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(sfxGain);
      osc.start(time);
      osc.stop(time + 0.3);
    }
  },

  async playPassSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.1);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    osc.start();
    osc.stop(now + 0.1);
  },

  async playProximityBeep(context: SoundContext, distance: number, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const freq = 300 + (800 - distance) * 0.5;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const volume = Math.max(0.01, (800 - distance) / 800 * 0.2);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    osc.start();
    osc.stop(now + 0.1);
  },

  async playPoodleGallop(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleGallop', area, x, y, z, animal);
  },

  async playPoodleWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleWalk', area, x, y, z, animal);
  },

  async playPoodleSlowWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleSlowWalk', area, x, y, z, animal);
  },

  async playPoodleVerySlowWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleVerySlowWalk', area, x, y, z, animal);
  },

  async playPoodleCanter(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleCanter', area, x, y, z, animal);
  },

  async playPoodleTrot(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleTrot', area, x, y, z, animal);
  },

  async playPoodleScoot(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleScoot', area, x, y, z, animal);
  },

  async playPoodleThump(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
    await context.playWithSynth('playPoodleThump', area, x, y, z, animal);
  }
};
