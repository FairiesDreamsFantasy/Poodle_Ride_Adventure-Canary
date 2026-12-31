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
  waitForSynthesisVoices,
} from '../voiceSelector';

/**
 * Declarative Chrome / Chromium TTS profile.
 * Tunes natural cloud voice priority, asynchronous voice readiness, and
 * rate/pitch curve scaling without duplicating selection logic.
 */
export const CHROME_TTS_PROFILE: BrowserTTSProfile = {
  id: 'chrome',
  displayName: 'Chrome (Chromium SpeechSynthesis)',
  userAgentMatches: (userAgent: string) =>
    /chrome|chromium|crios/i.test(userAgent) && !/edge|edg/i.test(userAgent),
  asyncVoiceLoad: true,
  voiceLoadTimeoutMs: 500,
  rateCurve: {
    multiplier: 1.05,
    min: 0.75,
    max: 1.4,
  },
  pitchCurve: {
    multiplier: 1.0,
    min: 0.75,
    max: 1.4,
  },
  defaultPreferredVoices: [
    'Google UK English Female',
    'Microsoft Hazel Desktop',
    'Serena',
    'Victoria',
    'Samantha',
  ],
  languageVoiceOverrides: {
    'EN_En-RP': [
      'Google UK English Female',
      'Microsoft Hazel Desktop',
      'Serena',
      'Victoria',
      'Samantha',
      'English United Kingdom',
    ],
    'EN_US': [
      'Google US English',
      'Microsoft Zira Desktop',
      'Samantha',
      'Victoria',
      'English United States',
    ],
    'En_Rastafari': [
      'Google UK English Female',
      'Microsoft Hazel Desktop',
      'Serena',
      'Samantha',
      'English United Kingdom',
    ],
    'En_JP_UK': [
      'Google UK English Female',
      'Microsoft Hazel Desktop',
      'Serena',
      'Victoria',
      'English United Kingdom',
    ],
    'En_JP_US': [
      'Google US English',
      'Microsoft Zira Desktop',
      'Samantha',
      'Victoria',
      'English United States',
    ],
    'Japanese': [
      'Google 日本語',
      'Microsoft Haruka Desktop',
      'Kyoko',
      'Japanese',
    ],
  },
  femaleKeywords: DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
};

export async function waitForChromeVoices(): Promise<SpeechSynthesisVoice[]> {
  return waitForSynthesisVoices(
    getSpeechSynthesisInstance(),
    CHROME_TTS_PROFILE.voiceLoadTimeoutMs
  );
}

export function getChromeTTSPreset(language: string = DEFAULT_TTS_LANGUAGE): BrowserVoicePreset {
  return resolveBrowserTTSPreset(CHROME_TTS_PROFILE, language);
}

export function configureChromeUtterance(
  utterance: SpeechSynthesisUtterance,
  language: string = DEFAULT_TTS_LANGUAGE,
  overrides?: TTSUtteranceOverrides
): ResolvedBrowserVoice {
  return applyBrowserTTSProfileToUtterance(
    utterance,
    getSpeechSynthesisInstance(),
    CHROME_TTS_PROFILE,
    language,
    overrides
  );
}

export function selectBestChromeVoice(
  utterance: SpeechSynthesisUtterance,
  language: string = DEFAULT_TTS_LANGUAGE
): void {
  configureChromeUtterance(utterance, language);
}
