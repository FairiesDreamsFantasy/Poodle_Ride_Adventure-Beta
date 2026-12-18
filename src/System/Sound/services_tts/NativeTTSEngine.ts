import { ITTSEngine } from "./types";
import { config as enUsConfig } from "../../../tts/EN_US";
import { config as enRastafariConfig } from "../../../tts/En_Rastafari";
import { config as enJpUkConfig } from "../../../tts/En_JP/UK";
import { config as enJpUsConfig } from "../../../tts/En_JP/US";
import { config as japaneseConfig } from "../../../tts/Japanese";
import { config as enRpConfig } from "../../../tts/EN_En-RP";

/**
 * NativeTTSEngine uses the browser's built-in SpeechSynthesis API.
 * This is "onboard" as it runs locally on the user's machine/OS.
 */
export class NativeTTSEngine implements ITTSEngine {
  private synth: SpeechSynthesis;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private timeoutId: any = null;

  constructor() {
    this.synth = window.speechSynthesis;
  }

  isAvailable(): boolean {
    return !!this.synth;
  }

  async speak(text: string, language: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.isAvailable()) {
        resolve();
        return;
      }

      // Stop current speech and clear active timeouts
      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      this.activeUtterance = utterance;
      
      // Select config based on language
      let config = enUsConfig;
      switch (language) {
        case 'EN_US': config = enUsConfig; break;
        case 'En_Rastafari': config = enRastafariConfig; break;
        case 'En_JP_UK': config = enJpUkConfig; break;
        case 'En_JP_US': config = enJpUsConfig; break;
        case 'Japanese': config = japaneseConfig; break;
        case 'EN_En-RP': config = enRpConfig; break;
      }
      
      utterance.lang = config.lang;
      utterance.pitch = config.pitch;
      utterance.rate = config.rate;
      
      // Try to find a good voice
      const voices = this.synth.getVoices();
      let voice = voices.find(v => v.lang === config.lang);
      
      if (config.voiceName) {
        const namedVoice = voices.find(v => v.name.includes(config.voiceName!));
        if (namedVoice) voice = namedVoice;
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

      console.log(`NativeTTSEngine: Speaking "${text.substring(0, 20)}..." in ${language}`);
      utterance.onstart = () => console.log(`NativeTTSEngine: Speech started`);
      
      utterance.onend = () => {
        console.log(`NativeTTSEngine: Speech ended`);
        cleanup();
        resolve();
      };

      utterance.onerror = (event: any) => {
        console.error(`NativeTTSEngine: Speech error`, event);
        cleanup();
        resolve();
      };

      // Set a robust scientific safety fallback timeout to ensure the queue never hangs
      const safetyDuration = Math.max(4000, text.length * 80);
      this.timeoutId = setTimeout(() => {
        console.warn(`NativeTTSEngine: Speech timeout reached after ${safetyDuration}ms. Forcing cleanup.`);
        cleanup();
        this.synth.cancel(); // Force reset the native synth engine
        resolve();
      }, safetyDuration);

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
