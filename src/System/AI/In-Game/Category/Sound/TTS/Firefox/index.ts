import type {
  BrowserTTSProfile,
  BrowserVoicePreset,
  ResolvedBrowserVoice,
  TTSUtteranceOverrides,
} from '../types';
import {
  DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
  DEFAULT_TTS_LANGUAGE,
  applyBrowserTTSProfileToUtterance,
  getSpeechSynthesisInstance,
  resolveBrowserTTSPreset,
} from '../voiceSelector';

/**
 * Declarative Firefox TTS profile.
 * Tunes local SpeechSynthesis rate/pitch curves and preferred voice priority
 * specifically for Gecko / Firefox without duplicating selection logic.
 */
export const FIREFOX_TTS_PROFILE: BrowserTTSProfile = {
  id: 'firefox',
  displayName: 'Firefox (Gecko SpeechSynthesis)',
  userAgentMatches: (userAgent: string) => /firefox/i.test(userAgent),
  asyncVoiceLoad: false,
  voiceLoadTimeoutMs: 250,
  rateCurve: {
    multiplier: 0.95,
    min: 0.85,
    max: 1.25,
  },
  pitchCurve: {
    multiplier: 1.0,
    min: 0.8,
    max: 1.2,
  },
  defaultPreferredVoices: [
    'Microsoft Hazel',
    'Serena',
    'Victoria',
    'Samantha',
    'English United Kingdom',
  ],
  languageVoiceOverrides: {
    'EN_En-RP': [
      'Microsoft Hazel',
      'Serena',
      'Victoria',
      'Samantha',
      'Google UK English Female',
      'Microsoft Zira',
      'English United Kingdom',
    ],
    'EN_US': [
      'Microsoft Zira',
      'Samantha',
      'Victoria',
      'Google US English',
      'English United States',
    ],
    'En_Rastafari': [
      'Microsoft Hazel',
      'Serena',
      'Samantha',
      'Microsoft Zira',
      'English United Kingdom',
    ],
    'En_JP_UK': [
      'Microsoft Hazel',
      'Serena',
      'Victoria',
      'English United Kingdom',
    ],
    'En_JP_US': [
      'Microsoft Zira',
      'Samantha',
      'Victoria',
      'English United States',
    ],
    'Japanese': [
      'Microsoft Haruka',
      'Kyoko',
      'Google 日本語',
      'Japanese',
    ],
  },
  femaleKeywords: DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
};

export function getFirefoxTTSPreset(language: string = DEFAULT_TTS_LANGUAGE): BrowserVoicePreset {
  return resolveBrowserTTSPreset(FIREFOX_TTS_PROFILE, language);
}

export function configureFirefoxUtterance(
  utterance: SpeechSynthesisUtterance,
  language: string = DEFAULT_TTS_LANGUAGE,
  overrides?: TTSUtteranceOverrides
): ResolvedBrowserVoice {
  return applyBrowserTTSProfileToUtterance(
    utterance,
    getSpeechSynthesisInstance(),
    FIREFOX_TTS_PROFILE,
    language,
    overrides
  );
}

export function selectBestFirefoxVoice(
  utterance: SpeechSynthesisUtterance,
  language: string = DEFAULT_TTS_LANGUAGE
): void {
  configureFirefoxUtterance(utterance, language);
}
