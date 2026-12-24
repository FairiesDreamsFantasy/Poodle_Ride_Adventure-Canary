/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import React from 'react';
import { GameState } from '../../../../../../AI/In-Game/Logic/GameLogic';
import { SoundManager } from '../../../../../../Sound/SoundManager';
import { DiagnosticManager } from '../../../../../../Diagnostics/DiagnosticManager';
import { handlePoodleBark, handlePoodlePet, handlePoodleLean, handlePoodleCollar } from '../Poodle/PoodleInteractions';
import { handleFoxBark, handleFoxPet, handleFoxLean, handleFoxCollar } from '../Fox/FoxInteractions';

export function bark(
  gameStateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (text: string, lang?: any) => void,
  announceToScreenReader: (text: string) => void,
  msg?: string,
  isCore?: boolean,
  count?: number,
  area?: string
) {
  DiagnosticManager.logInteraction('Bark', msg);
  if (gameStateRef.current.ridingAnimal === 'White Fox') {
    return handleFoxBark(gameStateRef, audio, speak, announceToScreenReader, isCore, count, area);
  }
  return handlePoodleBark(gameStateRef, audio, speak, announceToScreenReader, msg, isCore, count, area);
}

export function pet(
  gameStateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (text: string, lang?: any) => void
) {
  DiagnosticManager.logInteraction('Pet');
  if (gameStateRef.current.ridingAnimal === 'White Fox') {
    return handleFoxPet(gameStateRef, setGameState, audio, speak);
  }
  return handlePoodlePet(gameStateRef, setGameState, audio, speak);
}

export function lean(
  gameStateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (text: string, lang?: any) => void
) {
  DiagnosticManager.logInteraction('Lean');
  if (gameStateRef.current.ridingAnimal === 'White Fox') {
    return handleFoxLean(gameStateRef, setGameState, audio, speak);
  }
  return handlePoodleLean(gameStateRef, setGameState, audio, speak);
}

export function collar(
  gameStateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (text: string, lang?: any) => void
) {
  DiagnosticManager.logInteraction('Collar');
  if (gameStateRef.current.ridingAnimal === 'White Fox') {
    return handleFoxCollar(gameStateRef, setGameState, audio, speak);
  }
  return handlePoodleCollar(gameStateRef, setGameState, audio, speak);
}
