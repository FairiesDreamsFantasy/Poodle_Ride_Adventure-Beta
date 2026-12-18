import { ITTSEngine } from "./types";
import { NativeTTSEngine } from '../TTS/Services/NativeTTSEngine';

/**
 * TTSManager handles Text-to-Speech using the native Web Speech API.
 * Optimized for low latency and offline support.
 */
export class TTSManager {
  private nativeEngine: NativeTTSEngine;

  constructor(_ctx: AudioContext, _ttsGain: GainNode) {
    // Both arguments are kept for backward compatibility with SoundManager but not used for Web Speech API
    this.nativeEngine = new NativeTTSEngine();
  }

  setEngine(_type: 'native' | 'gemini') {
    // Always use native now as requested to ensure low latency and offline support
    console.log(`TTSManager: Strictly using native engine for performance`);
  }

  updateConfig(config: any) {
    this.nativeEngine.updateConfig(config);
  }

  async speak(text: string, language: string): Promise<void> {
    try {
      await this.nativeEngine.speak(text, language);
    } catch (e) {
      console.error("TTSManager: speak failed", e);
    }
  }

  stop(): void {
    this.nativeEngine.stop();
  }
}
