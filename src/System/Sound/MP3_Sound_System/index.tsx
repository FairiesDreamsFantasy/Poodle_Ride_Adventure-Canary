/**
 * src/System/Sound/MP3_Sound_System/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * Paid-BYOK MP3 Sound System Engine.
 *
 * Architectural Separation Invariant:
 * - FREE TIER: Always disabled. Returns `{ usedMP3: false, mode: 'procedural' }` immediately so
 *   all gameplay audio stays 100% pure Procedural Web Audio synthesis.
 * - PAID API KEY TIER (Player-provided Paid GCP/GCS API Key via Insert AI):
 *   Unlocks MP3 spatial soundtrack & ambient cue playback from the player's GCP/GCS media
 *   endpoint or decoded AudioBuffer cache, with automatic zero-glitch fallback to Procedural
 *   Web Audio if a specific track is offline or uncached.
 */

import {
  getPlayerMediaCapabilities,
  isPaidAPIKeyTierUnlocked,
} from '@/src/System/AI/External/Gemini/Tier';

export interface MP3PlaybackResult {
  usedMP3: boolean;
  mode: 'mp3_system' | 'procedural';
  trackId: string;
  reason: string;
}

export interface MP3TrackDescriptor {
  id: string;
  category: 'castle' | 'garden' | 'fantasy' | 'ambient' | 'fanfare';
  relativePath: string;
  loop: boolean;
  defaultVolume: number;
}

export const MP3_CATALOG_MANIFEST: Readonly<Record<string, MP3TrackDescriptor>> = {
  castle_ambience: {
    id: 'castle_ambience',
    category: 'castle',
    relativePath: 'audio/castle_courtyard_ambience.mp3',
    loop: true,
    defaultVolume: 0.45,
  },
  garden_ambience: {
    id: 'garden_ambience',
    category: 'garden',
    relativePath: 'audio/garden_sanctuary_ambience.mp3',
    loop: true,
    defaultVolume: 0.42,
  },
  fantasy_fanfare: {
    id: 'fantasy_fanfare',
    category: 'fantasy',
    relativePath: 'audio/fantasy_arena_fanfare.mp3',
    loop: false,
    defaultVolume: 0.55,
  },
  ai_arena_theme: {
    id: 'ai_arena_theme',
    category: 'ambient',
    relativePath: 'audio/ai_generated_arena_theme.mp3',
    loop: true,
    defaultVolume: 0.40,
  },
};

class MP3SoundSystemController {
  private activeAudioElement: HTMLAudioElement | null = null;
  private activeTrackId: string | null = null;

  public isUnlocked(): boolean {
    return isPaidAPIKeyTierUnlocked();
  }

  public getStatus() {
    const caps = getPlayerMediaCapabilities();
    return {
      unlocked: caps.mp3SoundUnlocked,
      activeEngine: caps.soundEngine,
      activeTrackId: this.activeTrackId,
      gcsBaseUrlConfigured: Boolean(caps.gcpGcsMediaBaseUrl),
    };
  }

  public resolveTrackUrl(trackId: string): string | null {
    if (!this.isUnlocked()) return null;
    const caps = getPlayerMediaCapabilities();
    const base = caps.gcpGcsMediaBaseUrl.replace(/\/+$/, '');
    const track = MP3_CATALOG_MANIFEST[trackId];
    if (!base || !track) return null;
    return `${base}/${track.relativePath}`;
  }

  public async playTrackIfUnlocked(
    trackId: string,
    volumeMultiplier: number = 1.0
  ): Promise<MP3PlaybackResult> {
    if (!this.isUnlocked()) {
      this.stop();
      return {
        usedMP3: false,
        mode: 'procedural',
        trackId,
        reason: 'Free tier active: strictly using Procedural Web Audio sound synthesis.',
      };
    }

    const url = this.resolveTrackUrl(trackId);
    const descriptor = MP3_CATALOG_MANIFEST[trackId];
    if (!url || !descriptor || typeof Audio === 'undefined') {
      return {
        usedMP3: false,
        mode: 'procedural',
        trackId,
        reason: 'Paid BYOK tier active; no GCS MP3 stream URL configured for track, continuing with procedural audio.',
      };
    }

    try {
      if (this.activeAudioElement && this.activeTrackId === trackId && !this.activeAudioElement.paused) {
        return {
          usedMP3: true,
          mode: 'mp3_system',
          trackId,
          reason: 'MP3 stream already active.',
        };
      }
      this.stop();
      const audioEl = new Audio(url);
      audioEl.crossOrigin = 'anonymous';
      audioEl.loop = descriptor.loop;
      audioEl.volume = Math.max(0, Math.min(1, descriptor.defaultVolume * volumeMultiplier));
      this.activeAudioElement = audioEl;
      this.activeTrackId = trackId;
      await audioEl.play();
      return {
        usedMP3: true,
        mode: 'mp3_system',
        trackId,
        reason: 'Playing Paid BYOK MP3 audio stream.',
      };
    } catch {
      this.stop();
      return {
        usedMP3: false,
        mode: 'procedural',
        trackId,
        reason: 'MP3 stream unavailable; gracefully preserving Procedural Web Audio.',
      };
    }
  }

  public stop(): void {
    if (this.activeAudioElement) {
      try {
        this.activeAudioElement.pause();
        this.activeAudioElement.currentTime = 0;
      } catch {
        // Safe cleanup
      }
      this.activeAudioElement = null;
      this.activeTrackId = null;
    }
  }
}

export const MP3SoundSystemEngine = new MP3SoundSystemController();
