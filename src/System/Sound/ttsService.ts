import {
  DEFAULT_TTS_LANGUAGE,
  speakWithTTSAI,
} from '../AI/In-Game/Category/Sound/TTS';

export type TTSLanguage = 'EN_US' | 'En_Rastafari' | 'En_JP_UK' | 'En_JP_US' | 'Japanese' | 'EN_En-RP';

export interface TTSConfig {
  pitch: number;
  rate: number;
  volume: number;
  voiceName?: string;
  lang?: string;
}

export const speak = (text: string, language: TTSLanguage = DEFAULT_TTS_LANGUAGE as TTSLanguage) => {
  void speakWithTTSAI(text, language);
};
