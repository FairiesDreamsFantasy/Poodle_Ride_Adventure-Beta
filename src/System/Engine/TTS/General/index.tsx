/**
 * Text-to-Speech Engine General Configurations & Performance Profiles
 */
export interface TTSProfile {
  pitch: number;
  rate: number;
  volume: number;
  lang: string;
  voiceKeywords: string[];
}

export const TTS_Profiles: Record<string, TTSProfile> = {
  EN_US: {
    pitch: 1.0,
    rate: 1.0,
    volume: 1.0,
    lang: 'en-US',
    voiceKeywords: ['Google US English', 'Samantha', 'Microsoft David']
  },
  En_Rastafari: {
    pitch: 0.9,
    rate: 0.9,
    volume: 1.0,
    lang: 'en-GB',
    voiceKeywords: ['Daniel', 'Google UK English', 'Microsoft Hazel']
  },
  Japanese: {
    pitch: 1.0,
    rate: 1.0,
    volume: 1.0,
    lang: 'ja-JP',
    voiceKeywords: ['Kyoko', 'Google 日本語', 'Microsoft Ayumi']
  }
};

export const TTS_General = {
  getProfile(langKey: string): TTSProfile {
    return TTS_Profiles[langKey] || TTS_Profiles.EN_US;
  },

  /**
   * Generates a safety timeout duration in milliseconds based on standard speech rates
   */
  calculateSafetyTimeout(text: string, rate: number): number {
    const charsPerSecond = 12 * rate;
    const estimatedSeconds = text.length / charsPerSecond;
    // Minimum 4 seconds buffer + estimated speaking duration with padding
    return Math.max(4000, Math.ceil(estimatedSeconds * 1000) * 1.5);
  }
};
