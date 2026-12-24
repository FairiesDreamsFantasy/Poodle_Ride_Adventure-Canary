/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import React from 'react';
import { GameState } from '../../../../../../AI/In-Game/Logic/GameLogic';
import { SoundManager } from '../../../../../../Sound/SoundManager';

export function handleFoxBark(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  _speak: (t: string, l?: string) => void,
  announce: (t: string) => void,
  isCore: boolean = true,
  count: number = 1,
  areaOverride?: string
) {
  const { ridingAnimal, area, poodleBarkType } = stateRef.current;
  const targetArea = areaOverride || area;
  if (isCore || stateRef.current.notifications.bark) {
    if (count > 1) {
      audio.playMultipleBarks(count, 0, 0, 0, targetArea, ridingAnimal, poodleBarkType);
    } else {
      audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal, poodleBarkType);
    }
    const animalMsg = 'The White Fox yips elegantly.';
    if (stateRef.current.notifications.bark) {
      announce(animalMsg);
    }
  }
}

export function handleFoxPet(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  audio.playPetSound(0, 0, 0, 1.0, ridingAnimal);
  speak(`You pet ${ridingAnimal} gently. She stands calm and enjoys your kindness.`, 'EN_US');

  setGameState((prev) => ({ ...prev, isPetting: true, lastPetTime: Date.now() }));
  setTimeout(() => {
    setGameState((prev) => ({ ...prev, isPetting: false }));
  }, 700);
}

export function handleFoxLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isLeaning;
  const { ridingAnimal } = stateRef.current;
  if (next) audio.playLeanForwardSound(0, 0, 0, 1.0, ridingAnimal);
  else audio.playReturnUprightSound(0, 0, 0, 1.0, ridingAnimal);
  speak(next ? `Leaning forward towards ${ridingAnimal}'s head.` : 'Returning to upright position.', 'EN_US');
  setGameState((prev) => ({ ...prev, isLeaning: next }));
}

export function handleFoxCollar(
  stateRef: React.MutableRefObject<GameState>,
  _setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  _audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  speak(`The ${ridingAnimal} does not wear a collar, in strict accordance with the guidelines.`);
}
