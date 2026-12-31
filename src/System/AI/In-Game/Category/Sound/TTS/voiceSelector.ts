import { getLanguageConfig } from '../../../../../Sound/TTS/Languages';
import type {
  BrowserTTSProfile,
  BrowserVoicePreset,
  ResolvedBrowserVoice,
  TTSUtteranceOverrides,
} from './types';

export const DEFAULT_TTS_LANGUAGE = 'EN_En-RP';

/**
 * Shared ordered keyword list for prioritizing female announcer voices
 * across all browser TTS profiles without duplicating arrays.
 */
export const DEFAULT_FEMALE_ANNOUNCER_KEYWORDS: string[] = [
  'female',
  'hazel',
  'serena',
  'victoria',
  'samantha',
  'zira',
  'catherine',
  'susan',
  'emma',
  'amy',
  'libby',
  'sonia',
  'haruka',
  'kyoko',
  'eva',
  'jenny',
  'aria',
];

/**
 * Canonical language alias table mapping shorthand or BCP-47 tags to the
 * primary registry keys defined in System/Sound/TTS/Languages.
 */
export const TTS_LANGUAGE_ALIASES: Record<string, string> = {
  'en_en-rp': 'EN_En-RP',
  'en-gb': 'EN_En-RP',
  'en_gb': 'EN_En-RP',
  'en_us': 'EN_US',
  'en-us': 'EN_US',
  'en_rastafari': 'En_Rastafari',
  'en_jp_uk': 'En_JP_UK',
  'en_jp_us': 'En_JP_US',
  'japanese': 'Japanese',
  'ja_jp': 'Japanese',
  'ja-jp': 'Japanese',
};

export function normalizeTTSLanguageKey(language?: string): string {
  if (!language) return DEFAULT_TTS_LANGUAGE;
  const trimmed = language.trim();
  if (!trimmed) return DEFAULT_TTS_LANGUAGE;
  return TTS_LANGUAGE_ALIASES[trimmed.toLowerCase()] || trimmed;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

export function getSpeechSynthesisInstance(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  return window.speechSynthesis || null;
}

export function resolveBrowserTTSPreset(
  profile: BrowserTTSProfile,
  language: string = DEFAULT_TTS_LANGUAGE
): BrowserVoicePreset {
  const normalizedKey = normalizeTTSLanguageKey(language);
  const baseConfig = getLanguageConfig(normalizedKey);
  const preferredVoices =
    profile.languageVoiceOverrides[normalizedKey] ||
    baseConfig.preferredVoices ||
    profile.defaultPreferredVoices;

  const rate = clamp(
    baseConfig.rate * profile.rateCurve.multiplier,
    profile.rateCurve.min,
    profile.rateCurve.max
  );
  const pitch = clamp(
    baseConfig.pitch * profile.pitchCurve.multiplier,
    profile.pitchCurve.min,
    profile.pitchCurve.max
  );

  return {
    lang: baseConfig.lang,
    rate,
    pitch,
    volume: 1.0,
    preferredVoices,
  };
}

export function selectBestVoiceForProfile(
  voices: SpeechSynthesisVoice[],
  preset: BrowserVoicePreset,
  profile: BrowserTTSProfile
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const langPrefix = preset.lang.substring(0, 2).toLowerCase();
  const matchingLangVoices = voices.filter(
    (v) => v.lang === preset.lang || v.lang.toLowerCase().startsWith(langPrefix)
  );

  // 1. Explicit preferred voices list in declared priority order
  for (const name of preset.preferredVoices) {
    const exactMatch = matchingLangVoices.find((v) => v.name.includes(name));
    if (exactMatch) return exactMatch;
  }

  // 2. Female announcer keyword matching within the target language family
  const femaleMatch = matchingLangVoices.find((v) => {
    const lower = v.name.toLowerCase();
    return profile.femaleKeywords.some((keyword) => lower.includes(keyword));
  });
  if (femaleMatch) return femaleMatch;

  // 3. First available voice matching the target language family
  return matchingLangVoices[0] || null;
}

export function applyBrowserTTSProfileToUtterance(
  utterance: SpeechSynthesisUtterance,
  synth: SpeechSynthesis | null,
  profile: BrowserTTSProfile,
  language: string = DEFAULT_TTS_LANGUAGE,
  overrides?: TTSUtteranceOverrides
): ResolvedBrowserVoice {
  const preset = resolveBrowserTTSPreset(profile, language);
  const voices = synth ? synth.getVoices() : [];
  const voice = selectBestVoiceForProfile(voices, preset, profile);

  utterance.lang = preset.lang;
  utterance.rate = overrides?.rate !== undefined ? overrides.rate : preset.rate;
  utterance.pitch = overrides?.pitch !== undefined ? overrides.pitch : preset.pitch;
  utterance.volume = overrides?.volume !== undefined ? overrides.volume : preset.volume;

  if (voice) {
    utterance.voice = voice;
  }

  return {
    engine: profile.id,
    preset,
    voice,
  };
}

export async function waitForSynthesisVoices(
  synth: SpeechSynthesis | null = getSpeechSynthesisInstance(),
  timeoutMs: number = 500
): Promise<SpeechSynthesisVoice[]> {
  if (!synth) return [];

  const existing = synth.getVoices();
  if (existing.length > 0) return existing;

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      synth.removeEventListener?.('voiceschanged', onVoicesChanged);
      if (synth.onvoiceschanged === onVoicesChanged) {
        synth.onvoiceschanged = null;
      }
      resolve(synth.getVoices());
    };

    const onVoicesChanged = () => {
      if (synth.getVoices().length > 0) {
        finish();
      }
    };

    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', onVoicesChanged);
    } else {
      synth.onvoiceschanged = onVoicesChanged;
    }

    setTimeout(finish, timeoutMs);
  });
}
