export type BrowserTTSEngineId = 'firefox' | 'chrome' | 'universal';

export interface BrowserVoicePreset {
  lang: string;
  rate: number;
  pitch: number;
  volume: number;
  preferredVoices: string[];
}

export interface BrowserTTSRateCurve {
  multiplier: number;
  min: number;
  max: number;
}

export interface BrowserTTSPitchCurve {
  multiplier: number;
  min: number;
  max: number;
}

export interface BrowserTTSProfile {
  id: BrowserTTSEngineId;
  displayName: string;
  userAgentMatches: (userAgent: string) => boolean;
  asyncVoiceLoad: boolean;
  voiceLoadTimeoutMs: number;
  rateCurve: BrowserTTSRateCurve;
  pitchCurve: BrowserTTSPitchCurve;
  defaultPreferredVoices: string[];
  languageVoiceOverrides: Record<string, string[]>;
  femaleKeywords: string[];
}

export interface TTSUtteranceOverrides {
  rate?: number;
  pitch?: number;
  volume?: number;
  cancelPrevious?: boolean;
  waitForVoices?: boolean;
}

export interface ResolvedBrowserVoice {
  engine: BrowserTTSEngineId;
  preset: BrowserVoicePreset;
  voice: SpeechSynthesisVoice | null;
}
