/**
 * src/System/AI/External/Gemini/Tier/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * BYOK (Bring Your Own Key) Tier Separation & Media Capability Engine.
 *
 * Strictly separates:
 * 1. Free Tier (Default / No Key / Free API Key):
 *    - ALWAYS relies strictly on Procedural Graphics (2D/3D Canvas math) and
 *      Procedural Web Audio Sounds. Zero MP3/MP4 asset or paid cloud dependency.
 * 2. Paid API Key Tier (Player-provided Paid GCP/GCS-backed API Key via "Insert AI"):
 *    - Exclusively unlocks the MP3 Sound System and MP4-Style Cinematic Graphics.
 *    - Players bring their own paid API keys so the developer never burns their own quota.
 */

import { hasPlayerGeminiKey, getPlayerGeminiKey } from '../General';

export type AIKeyTier = 'free' | 'paid';

export type ActiveGraphicsPipeline = 'procedural' | 'mp4_cinematic';
export type ActiveSoundPipeline = 'procedural' | 'mp3_system';

export interface PlayerMediaCapabilities {
  tier: AIKeyTier;
  hasPlayerKey: boolean;
  isPaidTierUnlocked: boolean;
  graphicsEngine: ActiveGraphicsPipeline;
  soundEngine: ActiveSoundPipeline;
  mp3SoundUnlocked: boolean;
  mp4GraphicsUnlocked: boolean;
  gcpGcsMediaBaseUrl: string;
  aiAdBreakIntervalLevels: number;
}

export const AI_KEY_TIER_STORAGE_KEY = 'POODLE_AI_KEY_TIER';
export const PAID_GCS_MEDIA_URL_STORAGE_KEY = 'POODLE_PAID_GCS_MEDIA_URL';
export const AI_GENERATED_AD_BREAK_INTERVAL_LEVELS = 8;

/**
 * Reads the persisted player BYOK tier preference.
 * Guaranteed to return 'free' unless the player has BOTH saved their own API key
 * AND explicitly enabled Paid API Key (GCP/GCS) tier in the Insert AI modal.
 */
export function getPlayerAIKeyTier(): AIKeyTier {
  if (typeof window === 'undefined' || !hasPlayerGeminiKey()) {
    return 'free';
  }
  try {
    const stored =
      typeof localStorage !== 'undefined'
        ? localStorage.getItem(AI_KEY_TIER_STORAGE_KEY)
        : null;
    return stored === 'paid' ? 'paid' : 'free';
  } catch {
    return 'free';
  }
}

/**
 * Persists the player's BYOK tier selection ('free' or 'paid') and optional GCP/GCS media base URL.
 * Automatically resets to 'free' if no player API key is present.
 */
export function setPlayerAIKeyTier(tier: AIKeyTier, gcsMediaBaseUrl?: string): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    const effectiveTier: AIKeyTier = hasPlayerGeminiKey() && tier === 'paid' ? 'paid' : 'free';
    localStorage.setItem(AI_KEY_TIER_STORAGE_KEY, effectiveTier);
    if (typeof gcsMediaBaseUrl === 'string') {
      const cleaned = gcsMediaBaseUrl.trim();
      if (cleaned && effectiveTier === 'paid') {
        localStorage.setItem(PAID_GCS_MEDIA_URL_STORAGE_KEY, cleaned);
      } else {
        localStorage.removeItem(PAID_GCS_MEDIA_URL_STORAGE_KEY);
      }
    } else if (effectiveTier === 'free') {
      localStorage.removeItem(PAID_GCS_MEDIA_URL_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / privacy mode exceptions safely
  }
}

/**
 * Returns the optional player-supplied GCP/GCS media base URL when Paid Tier is active.
 */
export function getPlayerPaidGcsMediaBaseUrl(): string {
  if (getPlayerAIKeyTier() !== 'paid') return '';
  try {
    return (localStorage.getItem(PAID_GCS_MEDIA_URL_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

/**
 * True ONLY when the player has supplied their own Paid API key tier via Insert AI.
 */
export function isPaidAPIKeyTierUnlocked(): boolean {
  return getPlayerAIKeyTier() === 'paid' && getPlayerGeminiKey().length > 0;
}

/**
 * Resolves the active media & graphics pipeline for the current session.
 * Free Tier ALWAYS resolves to strictly procedural graphics and procedural sounds.
 */
export function getPlayerMediaCapabilities(): PlayerMediaCapabilities {
  const hasKey = hasPlayerGeminiKey();
  const tier = getPlayerAIKeyTier();
  const paidUnlocked = hasKey && tier === 'paid';

  return {
    tier,
    hasPlayerKey: hasKey,
    isPaidTierUnlocked: paidUnlocked,
    graphicsEngine: paidUnlocked ? 'mp4_cinematic' : 'procedural',
    soundEngine: paidUnlocked ? 'mp3_system' : 'procedural',
    mp3SoundUnlocked: paidUnlocked,
    mp4GraphicsUnlocked: paidUnlocked,
    gcpGcsMediaBaseUrl: paidUnlocked ? getPlayerPaidGcsMediaBaseUrl() : '',
    aiAdBreakIntervalLevels: AI_GENERATED_AD_BREAK_INTERVAL_LEVELS,
  };
}
