import React from 'react';
import { GameState } from '@/src/System/AI/In-Game/Logic/GameLogic';
import { SoundManager } from '@/src/System/Sound/SoundManager';

export const CLASSIC_INTERACTIONS_GENERAL = true;

export interface ClassicInteractionCopySpec {
  barkMessage: string;
  petMessage: string;
  spankedPetMessage: string;
  leanForwardMessage: string;
  returnUprightMessage: string;
  collarGraspMessage: string;
  collarReleaseMessage: string;
}

export function createClassicPoodleInteractionHandlers(spec: ClassicInteractionCopySpec) {
  const handleBark = (
    stateRef: React.MutableRefObject<GameState>,
    audio: SoundManager,
    speak: (t: string, l?: string) => void,
    announce: (t: string) => void,
    isCore: boolean = true,
    count: number = 1,
    areaOverride?: string
  ) => {
    const { area, ridingAnimal } = stateRef.current;

    if (isCore || stateRef.current.notifications.bark) {
      const targetArea = areaOverride || area;
      const barkType = 'Classic_A';
      if (count > 1) {
        audio.playMultipleBarks(count, 0, 0, 0, targetArea, ridingAnimal, barkType);
      } else {
        audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal, barkType);
      }
    }
    if (stateRef.current.notifications.bark) {
      announce(spec.barkMessage);
      speak(spec.barkMessage, 'EN_US');
    }
  };

  const handlePet = (
    stateRef: React.MutableRefObject<GameState>,
    setGameState: React.Dispatch<React.SetStateAction<GameState>>,
    audio: SoundManager,
    speak: (t: string, l?: string) => void
  ) => {
    const { isSpanked, ridingAnimal } = stateRef.current;
    audio.playPetSound(0, 0, 0, 1.040, ridingAnimal);

    const msg = isSpanked ? spec.spankedPetMessage : spec.petMessage;
    speak(msg, 'EN_US');

    setGameState((prev) => ({ ...prev, isPetting: true, lastPetTime: Date.now() }));
    setTimeout(() => {
      setGameState((prev) => ({ ...prev, isPetting: false }));
    }, 700);
  };

  const handleLean = (
    stateRef: React.MutableRefObject<GameState>,
    setGameState: React.Dispatch<React.SetStateAction<GameState>>,
    audio: SoundManager,
    speak: (t: string, l?: string) => void
  ) => {
    const { isLeaning, ridingAnimal } = stateRef.current;
    const next = !isLeaning;
    if (next) audio.playLeanForwardSound(0, 0, 0, 1.034, ridingAnimal);
    else audio.playReturnUprightSound(0, 0, 0, 1.034, ridingAnimal);

    const msg = next ? spec.leanForwardMessage : spec.returnUprightMessage;
    speak(msg, 'EN_US');
    setGameState((prev) => ({ ...prev, isLeaning: next }));
  };

  const handleCollar = (
    stateRef: React.MutableRefObject<GameState>,
    setGameState: React.Dispatch<React.SetStateAction<GameState>>,
    audio: SoundManager,
    speak: (t: string, l?: string) => void
  ) => {
    const { isGraspingCollar, ridingAnimal } = stateRef.current;
    const next = !isGraspingCollar;
    if (next) audio.playCollarGraspSound(0, 0, 0, 1.0661, ridingAnimal);
    else audio.playDefaultGraspSound(0, 0, 0, 1.0661);

    const msg = next ? spec.collarGraspMessage : spec.collarReleaseMessage;
    speak(msg, 'EN_US');
    setGameState((prev) => ({ ...prev, isGraspingCollar: next }));
  };

  return {
    handleBark,
    handlePet,
    handleLean,
    handleCollar,
  };
}
