// Accessibility Engine Architecture
// Centralizes TTS narration, high-contrast visual filters, keyboard focus assist, and descriptive speech flags
import { DEFAULT_TTS_LANGUAGE, speakWithTTSAI } from '../../AI/In-Game/Category/Sound/TTS';

export interface AccessibilitySettings {
  ttsMode: 'ON' | 'ON_LOCAL' | 'OFF';
  speechRate: number;
  speechPitch: number;
  highContrast: boolean;
  largeText: boolean;
  screenReaderDescriptions: {
    petting: boolean;
    collarGrasp: boolean;
    leaningForward: boolean;
    loveLogic: boolean;
    doorways: boolean;
  };
}

export const defaultAccessibilitySettings: AccessibilitySettings = {
  ttsMode: 'ON',
  speechRate: 1.0,
  speechPitch: 1.0,
  highContrast: false,
  largeText: false,
  screenReaderDescriptions: {
    petting: true,
    collarGrasp: true,
    leaningForward: true,
    loveLogic: true,
    doorways: true,
  },
};

class AccessibilityEngineClass {
  private settings: AccessibilitySettings = { ...defaultAccessibilitySettings };

  public getSettings(): AccessibilitySettings {
    return { ...this.settings };
  }

  public updateSettings(partial: Partial<AccessibilitySettings>): void {
    this.settings = { ...this.settings, ...partial };
  }

  public speak(text: string, category?: keyof AccessibilitySettings['screenReaderDescriptions']): void {
    if (this.settings.ttsMode === 'OFF') return;
    if (category && !this.settings.screenReaderDescriptions[category]) return;

    void speakWithTTSAI(text, DEFAULT_TTS_LANGUAGE, {
      rate: this.settings.speechRate,
      pitch: this.settings.speechPitch,
    });
  }
}

export const AccessibilityEngine = new AccessibilityEngineClass();
export default AccessibilityEngine;
