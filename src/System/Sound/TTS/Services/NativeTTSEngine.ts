import { ITTSEngine } from '../../services_tts/types';
import { config as enUsConfig } from "../../../../tts/EN_US";
import { config as enRastafariConfig } from "../../../../tts/En_Rastafari";
import { config as enJpUkConfig } from "../../../../tts/En_JP/UK";
import { config as enJpUsConfig } from "../../../../tts/En_JP/US";
import { config as japaneseConfig } from "../../../../tts/Japanese";
import { config as enRpConfig } from "../../../../tts/EN_En-RP";

/**
 * NativeTTSEngine uses the browser's built-in SpeechSynthesis API.
 * This is "onboard" as it runs locally on the user's machine/OS.
 */
export class NativeTTSEngine implements ITTSEngine {
  private synth: SpeechSynthesis;
  private customConfig: any = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private timeoutId: any = null;

  constructor() {
    this.synth = window.speechSynthesis;
    // Pre-warm voices
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => {
        this.synth.getVoices();
      };
    }
    this.synth.getVoices(); 
  }

  updateConfig(config: any) {
    this.customConfig = config;
  }

  isAvailable(): boolean {
    return !!this.synth;
  }

  async speak(text: string, language: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.isAvailable()) {
        console.warn("NativeTTSEngine: SpeechSynthesis not available");
        resolve();
        return;
      }

      // Stop current speech and clear active timeouts
      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      this.activeUtterance = utterance;
      
      let config = enUsConfig;
      switch (language) {
        case 'EN_US': config = enUsConfig; break;
        case 'En_Rastafari': config = enRastafariConfig; break;
        case 'En_JP_UK': config = enJpUkConfig; break;
        case 'En_JP_US': config = enJpUsConfig; break;
        case 'Japanese': config = japaneseConfig; break;
        case 'EN_En-RP': config = enRpConfig; break;
      }

      // Apply overrides from customConfig if any
      const rate = this.customConfig?.ttsRate ? (this.customConfig.ttsRate / 50) : config.rate;
      const pitch = this.customConfig?.ttsPitch ? (this.customConfig.ttsPitch / 50) : config.pitch;
      
      utterance.lang = this.customConfig?.ttsVoiceLanguage || config.lang;
      utterance.pitch = pitch;
      utterance.rate = rate;
      
      const voices = this.synth.getVoices();
      let voice: SpeechSynthesisVoice | undefined;
      
      const targetVoiceName = this.customConfig?.ttsVoiceName || config.voiceName;
      if (targetVoiceName) {
        voice = voices.find(v => v.name.includes(targetVoiceName));
      }
      
      if (!voice && utterance.lang) {
        // Fallback to any voice matching the language exactly, then by prefix
        voice = voices.find(v => v.lang === utterance.lang) || 
                voices.find(v => v.lang.startsWith(utterance.lang.split('-')[0]));
      }

      if (voice) {
        utterance.voice = voice;
      }

      const cleanup = () => {
        if (this.timeoutId) {
          clearTimeout(this.timeoutId);
          this.timeoutId = null;
        }
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
        }
      };

      utterance.onend = () => {
        cleanup();
        resolve();
      };

      utterance.onerror = () => {
        cleanup();
        resolve();
      };

      // Set a robust scientific safety fallback timeout to ensure the queue never hangs
      // Average talking speed is ~150 words per minute (about 12 characters per second).
      // We calculate a generous limit of 80ms per character, plus a 4-second minimum buffer.
      const safetyDuration = Math.max(4000, text.length * 80);
      this.timeoutId = setTimeout(() => {
        console.warn(`NativeTTSEngine: Speech timeout reached after ${safetyDuration}ms. Forcing cleanup.`);
        cleanup();
        this.synth.cancel(); // Force reset the native synth engine
        resolve();
      }, safetyDuration);

      // Safari/Chrome optimization: resume synth before speaking
      if (this.synth.paused) {
        this.synth.resume();
      }

      this.synth.speak(utterance);
    });
  }

  stop(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.activeUtterance = null;
    if (this.isAvailable()) {
      this.synth.cancel();
    }
  }
}
