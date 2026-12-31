import { CHROME_TTS_PROFILE } from './Chrome';
import { FIREFOX_TTS_PROFILE } from './Firefox';
import type {
  BrowserTTSEngineId,
  BrowserTTSProfile,
  BrowserVoicePreset,
  ResolvedBrowserVoice,
  TTSUtteranceOverrides,
} from './types';
import {
  DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
  DEFAULT_TTS_LANGUAGE,
  applyBrowserTTSProfileToUtterance,
  getSpeechSynthesisInstance,
  normalizeTTSLanguageKey,
  resolveBrowserTTSPreset,
  waitForSynthesisVoices,
} from './voiceSelector';

export const UNIVERSAL_TTS_PROFILE: BrowserTTSProfile = {
  id: 'universal',
  displayName: 'Universal Web SpeechSynthesis',
  userAgentMatches: () => true,
  asyncVoiceLoad: false,
  voiceLoadTimeoutMs: 350,
  rateCurve: {
    multiplier: 1.0,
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
    'Microsoft Hazel',
    'Serena',
    'Victoria',
    'Samantha',
  ],
  languageVoiceOverrides: {},
  femaleKeywords: DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
};

export const BROWSER_TTS_PROFILES: Record<BrowserTTSEngineId, BrowserTTSProfile> = {
  firefox: FIREFOX_TTS_PROFILE,
  chrome: CHROME_TTS_PROFILE,
  universal: UNIVERSAL_TTS_PROFILE,
};

const BROWSER_TTS_DETECTION_ORDER: BrowserTTSProfile[] = [
  FIREFOX_TTS_PROFILE,
  CHROME_TTS_PROFILE,
];

function getRuntimeUserAgent(userAgent?: string): string {
  if (userAgent !== undefined) return userAgent;
  if (typeof navigator !== 'undefined' && navigator.userAgent) {
    return navigator.userAgent;
  }
  return '';
}

export function detectBrowserTTSEngine(userAgent?: string): BrowserTTSEngineId {
  const ua = getRuntimeUserAgent(userAgent);
  const matched = BROWSER_TTS_DETECTION_ORDER.find((profile) =>
    profile.userAgentMatches(ua)
  );
  return matched ? matched.id : 'universal';
}

export function getActiveBrowserTTSProfile(userAgent?: string): BrowserTTSProfile {
  return BROWSER_TTS_PROFILES[detectBrowserTTSEngine(userAgent)];
}

export function resolveTTSPreset(
  language: string = DEFAULT_TTS_LANGUAGE,
  userAgent?: string
): BrowserVoicePreset {
  return resolveBrowserTTSPreset(getActiveBrowserTTSProfile(userAgent), language);
}

export function configureUtteranceWithTTSAI(
  utterance: SpeechSynthesisUtterance,
  language: string = DEFAULT_TTS_LANGUAGE,
  overrides?: TTSUtteranceOverrides,
  userAgent?: string
): ResolvedBrowserVoice {
  return applyBrowserTTSProfileToUtterance(
    utterance,
    getSpeechSynthesisInstance(),
    getActiveBrowserTTSProfile(userAgent),
    language,
    overrides
  );
}

export async function waitForTTSVoices(
  userAgent?: string
): Promise<SpeechSynthesisVoice[]> {
  const profile = getActiveBrowserTTSProfile(userAgent);
  return waitForSynthesisVoices(
    getSpeechSynthesisInstance(),
    profile.voiceLoadTimeoutMs
  );
}

export function stopTTSAI(): void {
  const synth = getSpeechSynthesisInstance();
  if (synth) {
    synth.cancel();
  }
}

export async function speakWithTTSAI(
  text: string,
  language: string = DEFAULT_TTS_LANGUAGE,
  overrides?: TTSUtteranceOverrides
): Promise<void> {
  const synth = getSpeechSynthesisInstance();
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
    return;
  }

  const profile = getActiveBrowserTTSProfile();
  if (overrides?.waitForVoices ?? profile.asyncVoiceLoad) {
    await waitForSynthesisVoices(synth, profile.voiceLoadTimeoutMs);
  }

  if (overrides?.cancelPrevious !== false) {
    synth.cancel();
  }

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    applyBrowserTTSProfileToUtterance(utterance, synth, profile, language, overrides);

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    synth.speak(utterance);
  });
}

export {
  DEFAULT_FEMALE_ANNOUNCER_KEYWORDS,
  DEFAULT_TTS_LANGUAGE,
  normalizeTTSLanguageKey,
  resolveBrowserTTSPreset,
  waitForSynthesisVoices,
};
export * from './types';
export * from './Firefox';
export * from './Chrome';
