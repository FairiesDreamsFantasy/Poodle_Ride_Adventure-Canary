/**
 * Registry Sound Engine Core
 * Handles registration and synthesis parameter indexing for SFX, BGM, and Voice Synthesizers.
 */

export interface SoundRegistryEntry {
  id: string;
  name: string;
  category: 'SFX' | 'BGM' | 'TTS' | 'Synth';
  bitMode: '16-bit' | '32-bit' | '64-bit';
}

export class SoundRegistryEngineCore {
  private soundEntries: Map<string, SoundRegistryEntry> = new Map();

  public registerSound(entry: SoundRegistryEntry): void {
    this.soundEntries.set(entry.id, entry);
  }

  public getSound(id: string): SoundRegistryEntry | undefined {
    return this.soundEntries.get(id);
  }
}

export const SoundRegistryEngine = new SoundRegistryEngineCore();
