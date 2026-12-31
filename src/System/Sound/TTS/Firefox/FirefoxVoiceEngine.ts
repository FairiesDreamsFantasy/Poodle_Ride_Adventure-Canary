import {
  getFirefoxTTSPreset,
  selectBestFirefoxVoice,
  type BrowserVoicePreset,
} from '../../../AI/In-Game/Category/Sound/TTS';

export type FirefoxVoicePreset = Omit<BrowserVoicePreset, 'volume'>;

/**
 * FirefoxVoiceEngine - Facade delegating voice tuning, rate, and pitch
 * selection to System/AI/In-Game/Category/Sound/TTS/Firefox.
 */
export class FirefoxVoiceEngine {
  public static getFirefoxPreset(language: string = 'EN_En-RP'): FirefoxVoicePreset {
    const preset = getFirefoxTTSPreset(language);
    return {
      lang: preset.lang,
      rate: preset.rate,
      pitch: preset.pitch,
      preferredVoices: preset.preferredVoices,
    };
  }

  public static selectBestFirefoxVoice(
    utterance: SpeechSynthesisUtterance,
    language: string = 'EN_En-RP'
  ): void {
    selectBestFirefoxVoice(utterance, language);
  }
}
