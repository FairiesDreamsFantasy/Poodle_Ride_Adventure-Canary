import { getClassicPoodleNarration } from '@/src/System/AI/In-Game/Category/Accessibility/Narration/Animal/Poodle/Classic';

export * from '@/src/System/AI/In-Game/Category/Animal/Poodle/Classic/White_Female_Poodle';

export function handleClassicWhitePoodleAboutAI(speak: (t: string, l?: string) => void): void {
  const profile = getClassicPoodleNarration('Classic White Poodle');
  speak(profile.fullBio, 'EN_US');
}

export function handleClassicBrownFemalePoodleAboutAI(speak: (t: string, l?: string) => void): void {
  const profile = getClassicPoodleNarration('Classic Brown Female Poodle');
  speak(profile.fullBio, 'EN_US');
}

export function handleClassicBluePoodleAboutAI(speak: (t: string, l?: string) => void): void {
  const profile = getClassicPoodleNarration('Classic Blue Poodle');
  speak(profile.fullBio, 'EN_US');
}

export function handleClassicLavenderPoodleAboutAI(speak: (t: string, l?: string) => void): void {
  const profile = getClassicPoodleNarration('Classic Lavender Poodle');
  speak(profile.fullBio, 'EN_US');
}
