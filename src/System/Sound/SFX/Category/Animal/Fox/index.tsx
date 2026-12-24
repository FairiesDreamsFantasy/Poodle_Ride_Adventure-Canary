/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { SoundContext } from '@/src/System/Sound/SoundContext';
import { SurfaceProfilesAI, ReverbProfileAI } from '@/src/System/AI/In-Game/Category/Sound';
import {
  playClassicFoxYip,
  playWhiteFoxGait,
  playWhiteFoxJump,
  playWhiteFoxThump,
  playPetSound as playFoxPetSynth,
  WhiteFoxGait,
} from '@/src/Characters/Foxes/White_Fox/Sounds';

function buildFoxConnector(
  context: SoundContext,
  area: string,
  x: number,
  y: number,
  z: number
) {
  const { ctx, sfxGain, createPanner, reverbDelay } = context as any;
  const surfaceDecision = SurfaceProfilesAI.resolveAt(area, x, y);
  const surfaceType = surfaceDecision.synthSurfaceType;
  const reverbProfile = ReverbProfileAI.resolveAreaReverbProfile(area, x, y);
  if (typeof (context as any).setReverbProfile === 'function') {
    (context as any).setReverbProfile(reverbProfile);
  }
  const hasReverb = Boolean(reverbProfile && reverbProfile.gain > 0);
  const sfxConnector = (node: AudioNode, useReverb: boolean) => {
    const panner = createPanner(x, y, z);
    node.connect(panner);
    panner.connect(sfxGain);
    if (useReverb && reverbDelay) {
      node.connect(reverbDelay);
    }
  };
  return { ctx, surfaceType, hasReverb, sfxConnector };
}

export async function playFoxYip(
  context: SoundContext,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  area: string = 'Foyer'
) {
  if (typeof (context as any).init === 'function') (context as any).init();
  const { ctx, hasReverb, sfxConnector } = buildFoxConnector(context, area, x, y, z);
  playClassicFoxYip(ctx, sfxConnector, hasReverb);
}

export async function playFoxGait(
  context: SoundContext,
  gait: WhiteFoxGait,
  area: string = 'Foyer',
  x: number = 0,
  y: number = 0,
  z: number = 0
) {
  if (typeof (context as any).init === 'function') (context as any).init();
  const { ctx, surfaceType, hasReverb, sfxConnector } = buildFoxConnector(context, area, x, y, z);
  playWhiteFoxGait(ctx, sfxConnector, surfaceType, hasReverb, gait);
}

export async function playFoxWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'Walk', area, x, y, z);
}

export async function playFoxSlowWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'SlowWalk', area, x, y, z);
}

export async function playFoxVerySlowWalk(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'VerySlowWalk', area, x, y, z);
}

export async function playFoxTrot(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'Trot', area, x, y, z);
}

export async function playFoxCanter(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'Canter', area, x, y, z);
}

export async function playFoxGallop(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'Gallop', area, x, y, z);
}

export async function playFoxScoot(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await playFoxGait(context, 'Scoot', area, x, y, z);
}

export async function playFoxJump(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  if (typeof (context as any).init === 'function') (context as any).init();
  const { ctx, hasReverb, sfxConnector } = buildFoxConnector(context, area, x, y, z);
  playWhiteFoxJump(ctx, sfxConnector, hasReverb, false);
}

export async function playFoxRunningJump(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  if (typeof (context as any).init === 'function') (context as any).init();
  const { ctx, hasReverb, sfxConnector } = buildFoxConnector(context, area, x, y, z);
  playWhiteFoxJump(ctx, sfxConnector, hasReverb, true);
}

export async function playFoxThump(
  context: SoundContext,
  area: string = 'Foyer',
  x: number = 0,
  y: number = 0,
  z: number = 0,
  volumeScale: number = 1.0
) {
  if (typeof (context as any).init === 'function') (context as any).init();
  const { ctx, surfaceType, hasReverb, sfxConnector } = buildFoxConnector(context, area, x, y, z);
  playWhiteFoxThump(ctx, sfxConnector, surfaceType, hasReverb, volumeScale);
}

export async function playFoxPetSound(
  context: SoundContext,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  volumeMultiplier: number = 1.0
) {
  const { ctx, sfxGain, createPanner } = context;
  playFoxPetSynth(ctx, sfxGain, createPanner, x, y, z, volumeMultiplier);
}
