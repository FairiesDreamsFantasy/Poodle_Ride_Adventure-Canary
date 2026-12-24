/**
 * src/System/Sound/SFX/Category/Animal/Dog/Poodle/Movement/Jump/index.tsx
 *
 * Categorized Poodle Jump, Running Jump, and Hop synthesis router.
 * Enforces Zero-Fallback Policy & strictly isolates Olga-Olivia / Babylonian poodles
 * from the crafted/standardized jump and running-jump architecture.
 */

import { SoundContext } from '@/src/System/Sound/SoundContext';
import * as AbigaySynth from '@/src/Characters/Poodles/Abigay_Rose_Kone/Sounds/Synthesizer';
import * as AnninneAmeliaSynth from '@/src/Characters/Poodles/Anninne-Amelia_Rose_Julisus/Sounds/Synthesizer';
import * as DymondSynth from '@/src/Characters/Poodles/Dymond_Daisy_Qin-Reynolds/Sounds/Synthesizer';
import * as AbigailSynth from '@/src/Characters/Poodles/Abigail_Marigold_Kenyatta/Sounds/Synthesizer';
import * as ClassicWhitePoodleSynth from '@/src/Characters/Poodles/Classic/White_Poodle/Sounds/Synthesizer';
import * as ClassicBrownFemalePoodleSynth from '@/src/Characters/Poodles/Classic/Brown_Female_Poodle/Sounds/Synthesizer';
import * as ClassicBluePoodleSynth from '@/src/Characters/Poodles/Classic/Blue_Poodle/Sounds/Synthesizer';
import * as ClassicLavenderPoodleSynth from '@/src/Characters/Poodles/Classic/Lavender_Poodle/Sounds/Synthesizer';
import { playWhiteFoxJump } from '@/src/Characters/Foxes/White_Fox/Sounds';
import {
  playJumpSound as playJump,
  playRunningJumpSound as playRunningJump,
} from '@/src/System/Registry/Sound/SFX/Poodle/Movement';
import {
  disambiguatePoodle,
  PoodleClass,
} from '@/src/System/Registry/Characters/Poodles/Disambiguation';

function dispatchClassicJump(
  animal: string,
  isRunning: boolean,
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  hasReverb: boolean
) {
  if (animal === 'Classic Brown Female Poodle' || animal === 'Brown Female Poodle') {
    if (isRunning) ClassicBrownFemalePoodleSynth.playRunningJumpSound(ctx, sfxConnector, hasReverb);
    else ClassicBrownFemalePoodleSynth.playJumpSound(ctx, sfxConnector, hasReverb);
    return;
  }
  if (animal === 'Classic Blue Poodle' || animal === 'Blue Poodle') {
    if (isRunning) ClassicBluePoodleSynth.playRunningJumpSound(ctx, sfxConnector, hasReverb);
    else ClassicBluePoodleSynth.playJumpSound(ctx, sfxConnector, hasReverb);
    return;
  }
  if (animal === 'Classic Lavender Poodle' || animal === 'Lavender Poodle') {
    if (isRunning) ClassicLavenderPoodleSynth.playRunningJumpSound(ctx, sfxConnector, hasReverb);
    else ClassicLavenderPoodleSynth.playJumpSound(ctx, sfxConnector, hasReverb);
    return;
  }
  if (animal === 'Classic White Poodle' || animal === 'White Poodle') {
    if (isRunning) ClassicWhitePoodleSynth.playClassicWhitePoodleRunningJumpSound(ctx, sfxConnector, hasReverb);
    else ClassicWhitePoodleSynth.playClassicWhitePoodleJumpSound(ctx, sfxConnector, hasReverb);
    return;
  }
  if (isRunning) playRunningJump(ctx, sfxConnector, hasReverb);
  else playJump(ctx, sfxConnector, hasReverb);
}

export async function playJumpSound(
  context: SoundContext,
  area: string = 'Foyer',
  x: number = 0,
  y: number = 0,
  z: number = 0,
  animal: string = 'Abigay Rose Kone'
) {
  const { ctx, connectSFX, currentSynthMode } = context;
  const hasReverb = area === 'Foyer' || area === 'Meditation Hall';
  const normalizedAnimal =
    animal === 'Abigail Marigold_Kenyatta' ? 'Abigail Marigold Kenyatta' : animal;

  if (normalizedAnimal === 'White Fox') {
    playWhiteFoxJump(ctx, connectSFX, hasReverb, false);
    return;
  }

  const pData = disambiguatePoodle(normalizedAnimal);
  if (!pData || pData.className === PoodleClass.BABYLONIAN) return;

  const mode = currentSynthMode || 'Classic';
  const isAdvanced =
    mode === 'Advanced' || mode === 'Advanced Yamaha' || mode === 'ADVANCED';
  const isMix = mode === 'Mix';

  if (pData.className === PoodleClass.CLASSIC) {
    if (isAdvanced) {
      await context.playWithSynth('playJumpSound', area, x, y, z, normalizedAnimal);
      return;
    }
    dispatchClassicJump(normalizedAnimal, false, ctx, connectSFX, hasReverb);
    if (isMix) {
      await context.playWithSynth('playJumpSound', area, x, y, z, normalizedAnimal);
    }
    return;
  }

  if (isAdvanced || isMix) {
    await context.playWithSynth('playJumpSound', area, x, y, z, normalizedAnimal);
    return;
  }

  if (normalizedAnimal === 'Abigay Rose Kone') {
    AbigaySynth.playJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Anninne-Amelia Rose Julisus') {
    AnninneAmeliaSynth.playJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Dymond Daisy Qin-Reynolds') {
    DymondSynth.playJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Abigail Marigold Kenyatta') {
    AbigailSynth.playJumpSound(ctx, connectSFX, hasReverb);
  }
}

export async function playRunningJumpSound(
  context: SoundContext,
  area: string = 'Foyer',
  x: number = 0,
  y: number = 0,
  z: number = 0,
  animal: string = 'Abigay Rose Kone'
) {
  const { ctx, connectSFX, currentSynthMode } = context;
  const hasReverb = area === 'Foyer' || area === 'Meditation Hall';
  const normalizedAnimal =
    animal === 'Abigail Marigold_Kenyatta' ? 'Abigail Marigold Kenyatta' : animal;

  if (normalizedAnimal === 'White Fox') {
    playWhiteFoxJump(ctx, connectSFX, hasReverb, true);
    return;
  }

  const pData = disambiguatePoodle(normalizedAnimal);
  if (!pData || pData.className === PoodleClass.BABYLONIAN) return;

  const mode = currentSynthMode || 'Classic';
  const isAdvanced =
    mode === 'Advanced' || mode === 'Advanced Yamaha' || mode === 'ADVANCED';
  const isMix = mode === 'Mix';

  if (pData.className === PoodleClass.CLASSIC) {
    if (isAdvanced) {
      await context.playWithSynth('playRunningJumpSound', area, x, y, z, normalizedAnimal);
      return;
    }
    dispatchClassicJump(normalizedAnimal, true, ctx, connectSFX, hasReverb);
    if (isMix) {
      await context.playWithSynth('playRunningJumpSound', area, x, y, z, normalizedAnimal);
    }
    return;
  }

  if (isAdvanced || isMix) {
    await context.playWithSynth('playRunningJumpSound', area, x, y, z, normalizedAnimal);
    return;
  }

  if (normalizedAnimal === 'Abigay Rose Kone') {
    AbigaySynth.playRunningJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Anninne-Amelia Rose Julisus') {
    AnninneAmeliaSynth.playRunningJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Dymond Daisy Qin-Reynolds') {
    DymondSynth.playRunningJumpSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Abigail Marigold Kenyatta') {
    AbigailSynth.playRunningJumpSound(ctx, connectSFX, hasReverb);
  }
}

export async function playHopSound(
  context: SoundContext,
  area: string = 'Foyer',
  x: number = 0,
  y: number = 0,
  z: number = 0,
  animal: string = 'Abigay Rose Kone'
) {
  const { ctx, connectSFX, currentSynthMode } = context;
  const hasReverb = area === 'Foyer' || area === 'Meditation Hall';
  const normalizedAnimal =
    animal === 'Abigail Marigold_Kenyatta' ? 'Abigail Marigold Kenyatta' : animal;

  if (normalizedAnimal === 'White Fox') {
    playWhiteFoxJump(ctx, connectSFX, hasReverb, false);
    return;
  }

  const pData = disambiguatePoodle(normalizedAnimal);
  if (!pData || pData.className === PoodleClass.BABYLONIAN) return;

  const mode = currentSynthMode || 'Classic';
  const isAdvanced =
    mode === 'Advanced' || mode === 'Advanced Yamaha' || mode === 'ADVANCED';
  const isMix = mode === 'Mix';

  if (isAdvanced || isMix) {
    await context.playWithSynth('playJumpSound', area, x, y, z, normalizedAnimal);
    return;
  }

  if (normalizedAnimal === 'Abigay Rose Kone') {
    AbigaySynth.playHopSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Anninne-Amelia Rose Julisus') {
    AnninneAmeliaSynth.playHopSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Dymond Daisy Qin-Reynolds') {
    DymondSynth.playHopSound(ctx, connectSFX, hasReverb);
  } else if (normalizedAnimal === 'Abigail Marigold Kenyatta') {
    AbigailSynth.playHopSound(ctx, connectSFX, hasReverb);
  } else if (pData.className === PoodleClass.CLASSIC) {
    dispatchClassicJump(normalizedAnimal, false, ctx, connectSFX, hasReverb);
  }
}

export async function playStandardizedJump(
  contextState: any,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  area: string = 'Foyer',
  animal: string = 'Abigay Rose Kone',
  isRunning: boolean = false
) {
  try {
    contextState.init();
    const { ctx, sfxGain } = contextState;

    if (animal === 'White Fox') {
      const sfxConnector = (node: AudioNode, hasReverb: boolean) => {
        node.connect(contextState.createPanner(x, y, z)).connect(sfxGain);
        if (hasReverb && contextState.reverbDelay) {
          node.connect(contextState.reverbDelay);
        }
      };
      const profile = contextState.currentReverbProfile;
      playWhiteFoxJump(ctx, sfxConnector, !!profile, isRunning);
      return;
    }

    const pData = disambiguatePoodle(animal);
    if (!pData || !pData.isElegant) {
      return;
    }

    const sfxConnector = (node: AudioNode, hasReverb: boolean) => {
      node.connect(contextState.createPanner(x, y, z)).connect(sfxGain);
      if (hasReverb && contextState.reverbDelay) {
        node.connect(contextState.reverbDelay);
      }
    };

    const profile = contextState.currentReverbProfile;
    const hasReverb = !!profile;

    if (pData.className === PoodleClass.CLASSIC) {
      dispatchClassicJump(animal, isRunning, ctx, sfxConnector, hasReverb);
    } else if (isRunning) {
      playRunningJump(ctx, sfxConnector, hasReverb);
    } else {
      playJump(ctx, sfxConnector, hasReverb);
    }
  } catch (e) {
    console.error('playStandardizedJump failed:', e);
  }
}
