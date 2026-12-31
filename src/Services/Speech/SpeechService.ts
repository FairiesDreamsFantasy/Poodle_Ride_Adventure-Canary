import { useCallback } from 'react';
import {
  DEFAULT_TTS_LANGUAGE,
  speakWithTTSAI,
} from '../../System/AI/In-Game/Category/Sound/TTS';

export type VoiceLanguage = 'EN_US' | 'EN_GB' | 'JA_JP';

export const useSpeechSynthesis = (isTTSEnabled: boolean) => {
  const speak = useCallback((text: string, lang: VoiceLanguage = 'EN_US') => {
    if (!isTTSEnabled) return;
    void speakWithTTSAI(text, lang || DEFAULT_TTS_LANGUAGE);
  }, [isTTSEnabled]);

  return { speak };
};
