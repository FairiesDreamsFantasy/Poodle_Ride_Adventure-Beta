import { ITTSEngine } from "./types";
import { NativeTTSEngine } from '../TTS/Services/NativeTTSEngine';
import { GeminiTTSEngine } from '../TTS/Services/GeminiTTSEngine';

/**
 * TTSManager handles switching between different TTS engines (Native, Gemini).
 */
export class TTSManager {
  private ctx: AudioContext;
  private ttsGain: GainNode;
  private nativeEngine: NativeTTSEngine;
  private geminiEngine: GeminiTTSEngine;
  private currentEngine: ITTSEngine;

  constructor(ctx: AudioContext, ttsGain: GainNode) {
    this.ctx = ctx;
    this.ttsGain = ttsGain;
    this.nativeEngine = new NativeTTSEngine();
    this.geminiEngine = new GeminiTTSEngine(ctx, ttsGain);
    this.currentEngine = this.nativeEngine; // Default to native
  }

  setEngine(type: 'native' | 'gemini') {
    if (type === 'gemini' && this.geminiEngine.isAvailable()) {
      this.currentEngine = this.geminiEngine;
    } else {
      this.currentEngine = this.nativeEngine;
    }
    console.log(`TTSManager: Switched to ${type} engine`);
  }

  async speak(text: string, language: string): Promise<void> {
    try {
      await this.currentEngine.speak(text, language);
    } catch (e) {
      console.error("TTSManager: speak failed", e);
      // Fallback to native if gemini fails
      if (this.currentEngine === this.geminiEngine) {
        console.log("TTSManager: Falling back to native engine");
        await this.nativeEngine.speak(text, language);
      }
    }
  }

  stop(): void {
    this.currentEngine.stop();
  }
}
