import {
  getChromeTTSPreset,
  selectBestChromeVoice,
  waitForChromeVoices,
  type BrowserVoicePreset,
} from '../../../AI/In-Game/Category/Sound/TTS';

export type ChromeVoicePreset = Omit<BrowserVoicePreset, 'volume'>;

/**
 * ChromeVoiceEngine - Facade delegating voice tuning, async loading, rate,
 * and pitch selection to System/AI/In-Game/Category/Sound/TTS/Chrome.
 */
export class ChromeVoiceEngine {
  public static async waitForVoices(): Promise<SpeechSynthesisVoice[]> {
    return waitForChromeVoices();
  }

  public static getChromePreset(language: string = 'EN_En-RP'): ChromeVoicePreset {
    const preset = getChromeTTSPreset(language);
    return {
      lang: preset.lang,
      rate: preset.rate,
      pitch: preset.pitch,
      preferredVoices: preset.preferredVoices,
    };
  }

  public static selectBestChromeVoice(
    utterance: SpeechSynthesisUtterance,
    language: string = 'EN_En-RP'
  ): void {
    selectBestChromeVoice(utterance, language);
  }
}
