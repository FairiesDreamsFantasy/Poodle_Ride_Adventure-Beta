import { TTS_General, TTSProfile } from './General';

/**
 * Text-to-Speech Engine Orchestrator
 */
export class TTSEngine {
  private queue: Array<{ text: string; language: string; resolve: () => void }> = [];
  private speaking: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private timeoutId: any = null;

  constructor(private synth: SpeechSynthesis = window.speechSynthesis) {}

  /**
   * Enqueues a text string to be spoken in sequence
   */
  async speak(text: string, language: string = 'EN_US'): Promise<void> {
    return new Promise((resolve) => {
      this.queue.push({ text, language, resolve });
      this.processQueue();
    });
  }

  /**
   * Stops any ongoing speech and clears the queue
   */
  cancelAll() {
    this.queue = [];
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
    this.speaking = false;
    this.currentUtterance = null;
  }

  private async processQueue() {
    if (this.speaking || this.queue.length === 0 || !this.synth) return;

    this.speaking = true;
    const { text, language, resolve } = this.queue.shift()!;

    try {
      const profile = TTS_General.getProfile(language);
      const utterance = new SpeechSynthesisUtterance(text);
      this.currentUtterance = utterance;

      utterance.lang = profile.lang;
      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;
      utterance.volume = profile.volume;

      // Select matching voice based on system priorities
      const voices = this.synth.getVoices();
      let matchedVoice: SpeechSynthesisVoice | undefined;

      for (const keyword of profile.voiceKeywords) {
        matchedVoice = voices.find(v => v.name.includes(keyword) && v.lang.startsWith(profile.lang.split('-')[0]));
        if (matchedVoice) break;
      }

      if (!matchedVoice) {
        matchedVoice = voices.find(v => v.lang.startsWith(profile.lang.split('-')[0]));
      }

      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      const finishSpeech = () => {
        if (this.timeoutId) {
          clearTimeout(this.timeoutId);
          this.timeoutId = null;
        }
        this.speaking = false;
        this.currentUtterance = null;
        resolve();
        // Process next item in the queue with a tiny safety gap (breath interval)
        setTimeout(() => this.processQueue(), 100);
      };

      utterance.onend = finishSpeech;
      utterance.onerror = finishSpeech;

      // Scientific safety guard to prevent SpeechSynthesis hanging forever
      const safetyDuration = TTS_General.calculateSafetyTimeout(text, profile.rate);
      this.timeoutId = setTimeout(() => {
        console.warn(`TTSEngine safety timeout of ${safetyDuration}ms reached.`);
        if (this.synth) {
          this.synth.cancel();
        }
        finishSpeech();
      }, safetyDuration);

      if (this.synth.paused) {
        this.synth.resume();
      }

      this.synth.speak(utterance);
    } catch (err) {
      console.error('TTSEngine failed to process item:', err);
      this.speaking = false;
      this.currentUtterance = null;
      resolve();
      this.processQueue();
    }
  }
}

export * from './General';
