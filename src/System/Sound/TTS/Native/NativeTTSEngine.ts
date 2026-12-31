import { ITTSEngine } from "../types";
import {
  DEFAULT_TTS_LANGUAGE,
  speakWithTTSAI,
  stopTTSAI,
} from "../../../AI/In-Game/Category/Sound/TTS";

/**
 * NativeTTSEngine uses the browser's built-in SpeechSynthesis API via the
 * centralized System/AI/In-Game/Category/Sound/TTS Firefox/Chrome router.
 * Defaults the female announcer voice to English Received Pronunciation (EN_En-RP).
 */
export class NativeTTSEngine implements ITTSEngine {
  isAvailable(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  async speak(text: string, language: string = DEFAULT_TTS_LANGUAGE): Promise<void> {
    if (!this.isAvailable()) {
      throw new Error("SpeechSynthesis not available");
    }

    await speakWithTTSAI(text, language || DEFAULT_TTS_LANGUAGE);
  }

  stop(): void {
    stopTTSAI();
  }
}
