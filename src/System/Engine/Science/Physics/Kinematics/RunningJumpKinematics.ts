/**
 * src/System/Engine/Science/Physics/Kinematics/RunningJumpKinematics.ts
 * 
 * Imprint: Fairies Dreams & Fantasy
 * Scientific Running Jump Kinematics Engine.
 * 
 * Enforces:
 * 1. Mode Qualification:
 *    - Running jump is strictly RESTRICTED to 'Gallop' mode.
 *    - 'Trot', 'Walk', 'Slow Walk', and 'Very Slow Walk' CANNOT use running jump.
 *    - 'Canter' mode DOES NOT include running jump.
 * 2. Scientific Gallop Calculation:
 *    - Dynamically resolves gallop rhythm period (400ms for Abigay/Anninne-Amelia/Dymond/Classics,
 *      300ms for Abigail, or ANY future gallop rhythm).
 *    - Calculates the number of continuous gallop movements executed while holding "UP".
 *    - Kinematic takeoff equation: requiredGallops = max(1.0, (D_jump * T_gallop) / (S_gallop * T_jump)).
 *    - Validates whether sufficient momentum has been established before permitting running jump.
 * 3. Babylonian Character Block:
 *    - Olga-Olivia, Priscilla, and Chloe Joseph Gray-Michaels are strictly forbidden from crafted jump mechanics.
 */

import { GameState } from '@/src/System/AI/In-Game/Logic/GameLogic';
import { MovementMode } from '@/src/System/Engine/Core/Types/Movement';
import { getGaitRhythmProfile } from '@/src/System/AI/In-Game/Category/Sound/SFX/General/SFXEngine';
import { CRAFTED_POODLE_METADATA } from '@/src/System/Registry/Characters/Poodles/Crafted/General';

export interface RunningJumpValidationParams {
  state: GameState;
  keysPressed: Set<string>;
  lastKeyTime?: Record<string, number>;
  currentTime?: number;
  continuousGallopCount?: number;
  jumpDistanceFeet?: number;
  jumpDurationMs?: number;
}

export interface RunningJumpValidationResult {
  /** Whether the character and environment are eligible for running jump evaluation */
  isEligible: boolean;
  /** Whether the running jump criteria are fully met (otherwise standing jump executes) */
  shouldExecuteRunningJump: boolean;
  /** Mathematical and systemic reason for the determination */
  reason: string;
  /** The active movement mode */
  movementMode: MovementMode;
  /** Resolved gallop rhythm period in milliseconds */
  gallopRhythmMs: number;
  /** Duration in milliseconds that the forward key has been continuously held down */
  holdDurationMs: number;
  /** Calculated continuous gallop cycles elapsed while holding forward (t_held / T_gallop) */
  calculatedGallops: number;
  /** Integer complete gallop stride cycles completed */
  completedGallopCycles: number;
  /** Required gallop count determined by kinematic momentum transfer */
  requiredGallops: number;
  /** Whether the poodle was in continuous cruise or auto-throttle mode */
  isContinuousCruise: boolean;
}

/** Standard physical parameters for crafted running jumps */
export const RUNNING_JUMP_CALIBRATION = {
  DEFAULT_JUMP_DISTANCE_FEET: 35,
  DEFAULT_JUMP_DURATION_MS: 800,
  GALLOP_STEP_SIZE_FEET: 16,
  CANONICAL_GALLOP_RHYTHM_MS: 400,
  MINIMUM_REQUIRED_GALLOP_CYCLES: 1.0,
} as const;

/**
 * Checks if a movement mode qualifies for running jump.
 * Strictly permits 'Gallop' and rejects 'Canter', 'Trot', 'Walk', 'Slow Walk', 'Very Slow Walk'.
 */
export function isModeEligibleForRunningJump(mode?: string | MovementMode): boolean {
  return mode === 'Gallop';
}

/**
 * Dynamically resolves the gallop rhythm period (T_gallop) in milliseconds for the given animal.
 * Supports:
 * - 400ms: Abigay Rose Kone, Anninne-Amelia Rose Julisus, Dymond Daisy Qin-Reynolds, Classic Poodles
 * - 300ms: Abigail Marigold Kenyatta (Standardization "AA")
 * - ANY future custom or dynamically modulated gallop rhythm
 * - 0: Babylonian characters (Olga-Olivia, Priscilla, Chloe)
 */
export function resolvePoodleGallopRhythmMs(ridingAnimal?: string, stateRhythm?: number): number {
  if (stateRhythm !== undefined && stateRhythm > 0) {
    return stateRhythm;
  }

  if (!ridingAnimal) {
    return RUNNING_JUMP_CALIBRATION.CANONICAL_GALLOP_RHYTHM_MS;
  }

  // Babylonian characters have no valid crafted gallop rhythm
  if (
    ridingAnimal === 'Olga-Olivia' ||
    ridingAnimal === 'Chloe Joseph Gray-Michaels' ||
    ridingAnimal === 'Priscilla'
  ) {
    return 0;
  }

  // Check crafted registry metadata
  const craftedMeta = CRAFTED_POODLE_METADATA[ridingAnimal];
  if (craftedMeta?.gallopRhythm && craftedMeta.gallopRhythm > 0) {
    return craftedMeta.gallopRhythm;
  }

  // Check SFX gait rhythm profile
  const gaitProfile = getGaitRhythmProfile(ridingAnimal);
  if (gaitProfile?.gallopIntervalMs && gaitProfile.gallopIntervalMs > 0) {
    return gaitProfile.gallopIntervalMs;
  }

  return RUNNING_JUMP_CALIBRATION.CANONICAL_GALLOP_RHYTHM_MS;
}

/**
 * Calculates the required number of gallop strides needed to establish sufficient
 * kinematic momentum for take-off into an aerial running jump of distance D_jump over time T_jump.
 *
 * Formula:
 *   v_jump = D_jump / (T_jump / 1000)
 *   v_gallop = S_gallop / (T_gallop / 1000)
 *   R_momentum = v_jump / v_gallop = (D_jump * T_gallop) / (S_gallop * T_jump)
 *   requiredGallops = max(1.0, R_momentum)
 */
export function calculateRequiredGallopsForRunningJump(
  gallopRhythmMs: number,
  jumpDistanceFeet: number = RUNNING_JUMP_CALIBRATION.DEFAULT_JUMP_DISTANCE_FEET,
  gallopStepSize: number = RUNNING_JUMP_CALIBRATION.GALLOP_STEP_SIZE_FEET,
  jumpDurationMs: number = RUNNING_JUMP_CALIBRATION.DEFAULT_JUMP_DURATION_MS
): number {
  if (gallopRhythmMs <= 0 || gallopStepSize <= 0 || jumpDurationMs <= 0) {
    return RUNNING_JUMP_CALIBRATION.MINIMUM_REQUIRED_GALLOP_CYCLES;
  }

  const momentumRatio = (jumpDistanceFeet * gallopRhythmMs) / (gallopStepSize * jumpDurationMs);
  // Ensure at least 1 full gallop movement is required to gather liftoff momentum
  return Math.max(RUNNING_JUMP_CALIBRATION.MINIMUM_REQUIRED_GALLOP_CYCLES, Number(momentumRatio.toFixed(3)));
}

/**
 * Calculates the duration that the forward movement key has been continuously held down.
 */
export function calculateForwardHoldDuration(params: {
  keysPressed: Set<string>;
  keyboardLayout?: string;
  lastKeyTime?: Record<string, number>;
  currentTime?: number;
}): { isForwardHeld: boolean; holdDurationMs: number; activeKey: string | null } {
  const { keysPressed, keyboardLayout, lastKeyTime, currentTime = Date.now() } = params;

  // Determine potential forward keys based on active keyboard layout
  const candidateKeys: string[] = ['ArrowUp'];

  if (keyboardLayout === 'Arden Denis') {
    candidateKeys.push('KeyW');
  } else if (keyboardLayout === 'Cedella') {
    candidateKeys.push('Numpad8', 'Numpad7', 'Numpad9');
  }

  for (const key of candidateKeys) {
    if (keysPressed.has(key)) {
      const startTime = lastKeyTime?.[key] || 0;
      const holdDuration = startTime > 0 ? Math.max(0, currentTime - startTime) : 0;
      return {
        isForwardHeld: true,
        holdDurationMs: holdDuration,
        activeKey: key
      };
    }
  }

  return {
    isForwardHeld: false,
    holdDurationMs: 0,
    activeKey: null
  };
}

/**
 * Calculates the continuous gallop movements elapsed given a hold duration and gallop interval.
 */
export function calculateGallopMovements(
  holdDurationMs: number,
  gallopRhythmMs: number
): { calculatedGallops: number; completedGallopCycles: number } {
  if (gallopRhythmMs <= 0 || holdDurationMs <= 0) {
    return { calculatedGallops: 0, completedGallopCycles: 0 };
  }

  const calculatedGallops = Number((holdDurationMs / gallopRhythmMs).toFixed(3));
  const completedGallopCycles = Math.floor(calculatedGallops);

  return { calculatedGallops, completedGallopCycles };
}

/**
 * Master validation pipeline for running jump triggers.
 * Grounded in computer science and kinematic physics to reduce hardcoded values.
 */
export function validateRunningJump(params: RunningJumpValidationParams): RunningJumpValidationResult {
  const {
    state,
    keysPressed,
    lastKeyTime,
    currentTime = Date.now(),
    continuousGallopCount = 0,
    jumpDistanceFeet = RUNNING_JUMP_CALIBRATION.DEFAULT_JUMP_DISTANCE_FEET,
    jumpDurationMs = RUNNING_JUMP_CALIBRATION.DEFAULT_JUMP_DURATION_MS
  } = params;

  const mode = state.movementMode;
  const gallopRhythmMs = resolvePoodleGallopRhythmMs(state.ridingAnimal);

  // 1. Babylonian character check
  if (
    state.ridingAnimal === 'Olga-Olivia' ||
    state.ridingAnimal === 'Chloe Joseph Gray-Michaels' ||
    state.ridingAnimal === 'Priscilla'
  ) {
    return {
      isEligible: false,
      shouldExecuteRunningJump: false,
      reason: 'Babylonian characters are strictly blocked from crafted running jump maneuvers.',
      movementMode: mode,
      gallopRhythmMs: 0,
      holdDurationMs: 0,
      calculatedGallops: 0,
      completedGallopCycles: 0,
      requiredGallops: 1,
      isContinuousCruise: false
    };
  }

  // 2. Mode Qualification check
  // Trot, Walk, Slow Walk, Very Slow Walk MUST NOT use running jump.
  // Canter mode DOES NOT include running jump.
  if (!isModeEligibleForRunningJump(mode)) {
    return {
      isEligible: false,
      shouldExecuteRunningJump: false,
      reason: `Movement mode "${mode}" is not eligible for running jump. Running jump is exclusively permitted during Gallop mode.`,
      movementMode: mode,
      gallopRhythmMs,
      holdDurationMs: 0,
      calculatedGallops: 0,
      completedGallopCycles: 0,
      requiredGallops: 1,
      isContinuousCruise: false
    };
  }

  // 3. Continuous cruise check (targetSpeed > 0 or auto-forward momentum)
  const isContinuousCruise = Boolean(state.targetSpeed && state.targetSpeed > 0);
  if (isContinuousCruise) {
    return {
      isEligible: true,
      shouldExecuteRunningJump: true,
      reason: 'Continuous cruising gallop momentum validated for running jump.',
      movementMode: mode,
      gallopRhythmMs,
      holdDurationMs: gallopRhythmMs,
      calculatedGallops: 1.0,
      completedGallopCycles: 1,
      requiredGallops: 1.0,
      isContinuousCruise: true
    };
  }

  // 4. Calculate forward key hold duration
  const { isForwardHeld, holdDurationMs, activeKey } = calculateForwardHoldDuration({
    keysPressed,
    keyboardLayout: state.keyboardLayout,
    lastKeyTime,
    currentTime
  });

  if (!isForwardHeld) {
    return {
      isEligible: true,
      shouldExecuteRunningJump: false,
      reason: 'No forward movement key is actively held down. Executing standard jump.',
      movementMode: mode,
      gallopRhythmMs,
      holdDurationMs: 0,
      calculatedGallops: 0,
      completedGallopCycles: 0,
      requiredGallops: 1.0,
      isContinuousCruise: false
    };
  }

  // 5. Calculate gallop movements and kinematic requirements
  const { calculatedGallops, completedGallopCycles } = calculateGallopMovements(
    holdDurationMs,
    gallopRhythmMs
  );

  const requiredGallops = calculateRequiredGallopsForRunningJump(
    gallopRhythmMs,
    jumpDistanceFeet,
    RUNNING_JUMP_CALIBRATION.GALLOP_STEP_SIZE_FEET,
    jumpDurationMs
  );

  // Validation: Either continuous gallop steps have occurred, or calculated time-based gallops satisfy threshold.
  // In physical simulation, if the user has completed at least 1 gallop movement (or the kinematic momentum ratio),
  // the running jump takes flight.
  const hasSufficientGallops =
    calculatedGallops >= requiredGallops ||
    completedGallopCycles >= 1 ||
    continuousGallopCount >= 1;

  if (hasSufficientGallops) {
    return {
      isEligible: true,
      shouldExecuteRunningJump: true,
      reason: `Kinematic gallop threshold validated (${calculatedGallops.toFixed(2)} gallop movements completed while holding ${activeKey}; required: ${requiredGallops}).`,
      movementMode: mode,
      gallopRhythmMs,
      holdDurationMs,
      calculatedGallops,
      completedGallopCycles,
      requiredGallops,
      isContinuousCruise: false
    };
  }

  return {
    isEligible: true,
    shouldExecuteRunningJump: false,
    reason: `Insufficient gallop movements while holding ${activeKey} (${calculatedGallops.toFixed(2)} / ${requiredGallops} gallops; ${holdDurationMs}ms held vs ${gallopRhythmMs}ms rhythm). Executing standard jump.`,
    movementMode: mode,
    gallopRhythmMs,
    holdDurationMs,
    calculatedGallops,
    completedGallopCycles,
    requiredGallops,
    isContinuousCruise: false
  };
}
