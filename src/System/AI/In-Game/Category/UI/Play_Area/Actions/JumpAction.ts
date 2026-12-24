/**
 * System/AI/In-Game/Category/UI/Play_Area/Actions/JumpAction.ts
 * 
 * Imprint: Fairies Dreams & Fantasy
 * Dedicated Jump Maneuver Pipeline for Crafted Poodles and Special Environments.
 * 
 * Enforces:
 * 1. Diagnostic tracking.
 * 2. Elevator button interaction logic when situated inside Northeast Lobby Elevator.
 * 3. Strict Babylonian block: Olga-Olivia, Chloe, and Priscilla CANNOT use crafted jump maneuvers.
 * 4. Running jump vs standing jump distance calculation (35ft) using rotation angles for Cedella and Arden Denis layouts.
 * 5. Obstacle clearance detection (+10 points) and land thumps.
 * 6. Vaulted ceiling audio-description announcements in Rasta-Manor Foyer.
 */

import { Dispatch, SetStateAction, MutableRefObject } from 'react';
import { GameState } from '@/src/System/AI/In-Game/Logic/GameLogic';
import { checkObstacleCollision, generateObstacles } from '@/src/System/Building_Blocks/Obstacles/ObstacleManager';
import { generateCoins } from '@/src/System/Items/Coins';
import { CourseGraphEngine, clampLaneIndex } from '@/src/System/Engine/Computer_Science/Course_Graph';
import { PlaceResolverGeneralEngine } from '@/src/System/Engine/Resolver/Place';
import { DiagnosticManager } from '@/src/System/Diagnostics/DiagnosticManager';
import { validateRunningJump } from '@/src/System/Engine/Science/Physics/Kinematics/RunningJumpKinematics';

export interface JumpActionContext {
  gameStateRef: MutableRefObject<GameState>;
  keysPressed: MutableRefObject<Set<string>>;
  setGameState: Dispatch<SetStateAction<GameState>>;
  audio: any;
  speak: (text: string, locale?: string) => void;
  announceToScreenReader: (msg: string) => void;
  checkCollision: any;
  bark: (msg?: string, isCore?: boolean, count?: number, area?: string) => void;
  mt: (text: string) => string;
  lastKeyTime?: MutableRefObject<{ [key: string]: number }>;
  continuousGallopCount?: MutableRefObject<number>;
}

export function executePoodleJump(context: JumpActionContext): void {
  const {
    gameStateRef,
    keysPressed,
    setGameState,
    audio,
    speak,
    announceToScreenReader,
    checkCollision,
    bark,
    mt,
    lastKeyTime,
    continuousGallopCount
  } = context;

  const state = gameStateRef.current;
  if (state.showDiagnostics) {
    DiagnosticManager.logInteraction('Jump');
  }

  if (state.isJumping) return;

  const resolvedLastKeyTime = lastKeyTime?.current;
  const resolvedGallopCount = continuousGallopCount?.current ?? 0;

  const runningJumpEvaluation = validateRunningJump({
    state,
    keysPressed: keysPressed.current,
    lastKeyTime: resolvedLastKeyTime,
    currentTime: Date.now(),
    continuousGallopCount: resolvedGallopCount
  });

  const isRunning = runningJumpEvaluation.shouldExecuteRunningJump;

  const { area, level, direction, gridX, gridY, rotation } = state;

  // 1. Elevator Logic: Jump to move elevator / trigger button click
  const isInsideElevator =
    (area === 'LobbyStairwayAndRamps' ||
      area === 'SouthwestMezzanineStairwayAndRamps' ||
      area === 'RastaManor2ndFloor' ||
      area === 'Cellar') &&
    gridX >= 980 &&
    gridX <= 1000 &&
    gridY >= 980 &&
    gridY <= 1000;

  if (isInsideElevator) {
    audio.playElevatorButtonIntersection(gridX, gridY);
    speak('Elevator button clicked.', 'EN_US');
    setGameState(prev => ({ ...prev, isJumping: true }));
    setTimeout(() => {
      setGameState(prev => ({ ...prev, isJumping: false }));
    }, 500);
    return;
  }

  // 2. SCIENTIFIC MANDATE: Olga-Olivia and other Babylonian characters MUST NOT use the crafted jump system.
  if (
    state.ridingAnimal === 'Olga-Olivia' ||
    state.ridingAnimal === 'Chloe Joseph Gray-Michaels' ||
    state.ridingAnimal === 'Priscilla'
  ) {
    speak('Babylonian characters cannot use elegant jump maneuvers.', 'EN_US');
    audio.playNoInteractionSound();
    return;
  }

  const jumpingStateProps = { isJumping: true, isRunningJump: isRunning };

  if (isRunning) {
    audio.playRunningJumpSound(area, gridX, gridY, 0, state.ridingAnimal);

    // Forward translation during jump using rotation for continuous angle travel
    const jumpDistance = 35; // Calibrated to ensure 10ft range obstacles are fully cleared
    let nextX = gridX;
    let nextY = gridY;
    let proposedS = state.pathDistanceFeet;
    let jumpDirection = direction;
    let jumpRotation = rotation;

    if (CourseGraphEngine.hasDistanceSpine(area)) {
      const lane = clampLaneIndex(state.currentLane ?? 0);
      const adv = CourseGraphEngine.advanceAlongPath(area, state.pathDistanceFeet ?? 0, jumpDistance, lane);
      proposedS = adv.rawNextS;
      nextX = adv.pose.x;
      nextY = adv.pose.y;
      jumpRotation = adv.pose.bearingDeg;
      jumpDirection = adv.pose.direction;
    } else {
      const is3D =
        state.visualPrefs === '3D' ||
        state.visualPrefs === '3DPlus' ||
        state.visualPrefs === 'Super3D';

      if (is3D || state.keyboardLayout === 'Arden Denis' || state.keyboardLayout === 'Cedella') {
        const moveAngle = (rotation * Math.PI) / 180;
        nextX += jumpDistance * Math.sin(moveAngle);
        nextY += jumpDistance * Math.cos(moveAngle);
      } else {
        switch (direction) {
          case 'North':
            nextY += jumpDistance;
            break;
          case 'South':
            nextY -= jumpDistance;
            break;
          case 'East':
            nextX += jumpDistance;
            break;
          case 'West':
            nextX -= jumpDistance;
            break;
        }
      }
    }

    const stateWithProposedS: GameState =
      proposedS !== undefined ? { ...state, pathDistanceFeet: proposedS } : state;

    const collision = checkCollision(
      gridX,
      gridY,
      nextX,
      nextY,
      level,
      area,
      jumpDirection,
      state.doorwayStep,
      stateWithProposedS
    );

    // Check for obstacle collision during the jump to mark it as cleared
    const jumpObstacleResult = checkObstacleCollision(
      { ...stateWithProposedS, gridX: collision.nextX, gridY: collision.nextY, isJumping: true },
      state.obstacles
    );

    if (collision.shouldBark) {
      bark(collision.barkMsg, true, collision.barkCount, collision.barkArea);
    }

    const didChangeArea = collision.nextArea !== area;
    const nextSeg = CourseGraphEngine.getSegment(collision.nextArea);
    const resolvedPathS =
      didChangeArea
        ? (collision.nextPathDistanceFeet ?? 0)
        : nextSeg?.hasDistanceSpine && proposedS !== undefined
        ? Math.max(0, Math.min(nextSeg.lengthFeet, proposedS))
        : (state.pathDistanceFeet ?? 0);

    setGameState(prev => {
      let nextObstacles = prev.obstacles;
      let nextCoins = prev.coins;
      if (didChangeArea) {
        const nextLength = CourseGraphEngine.getTrackLengthFeet(collision.nextArea) ?? PlaceResolverGeneralEngine.getDimensions(collision.nextArea).height;
        nextObstacles = generateObstacles(collision.nextArea, nextLength);
        nextCoins = generateCoins(collision.nextArea, nextLength);
      } else if (jumpObstacleResult.obstacle) {
        audio.playPointEarned();
        nextObstacles = prev.obstacles.map(o =>
          o.id === jumpObstacleResult.obstacle!.id ? { ...o, isJumped: true } : o
        );
        speak(`You jumped over a ${jumpObstacleResult.obstacle.type}! +10 points.`, 'EN_US');
      }

      return {
        ...prev,
        ...jumpingStateProps,
        gridX: collision.nextX,
        gridY: collision.nextY,
        pathDistanceFeet: resolvedPathS,
        rotation: didChangeArea ? (collision.nextRotation ?? prev.rotation) : (nextSeg?.hasDistanceSpine ? jumpRotation : prev.rotation),
        direction: didChangeArea ? (collision.nextDirection || prev.direction) : (nextSeg?.hasDistanceSpine ? jumpDirection : prev.direction),
        currentLane: didChangeArea ? 0 : prev.currentLane,
        laneVisualOffset: didChangeArea ? 0 : prev.laneVisualOffset,
        isStrafingEnabled: didChangeArea ? CourseGraphEngine.isTrackSegment(collision.nextArea) : prev.isStrafingEnabled,
        arrowKeyTurningMode: didChangeArea ? PlaceResolverGeneralEngine.getTurningMode(collision.nextArea) : prev.arrowKeyTurningMode,
        area: collision.nextArea as any,
        level: collision.nextLevel as any,
        doorwayStep: collision.nextDoorwayStep,
        isLevelComplete: didChangeArea ? false : (collision.isLevelComplete || false),
        score: jumpObstacleResult.obstacle ? prev.score + 10 : prev.score,
        obstaclesJumped: jumpObstacleResult.obstacle
          ? prev.obstaclesJumped + 1
          : prev.obstaclesJumped,
        obstacles: nextObstacles,
        coins: nextCoins
      };
    });

    if (collision.msg && !collision.isBlocked) {
      speak(mt(collision.msg), 'EN_US');
      announceToScreenReader(mt(collision.msg));
    }

    if (collision.isBlocked && collision.wallDesc) {
      speak(mt(collision.wallDesc), 'EN_US');
      announceToScreenReader(mt(collision.wallDesc));
      audio.playWallHit(area);
    }
  } else {
    setGameState(prev => ({ ...prev, ...jumpingStateProps }));
    audio.playJumpSound(area, gridX, gridY, 0, state.ridingAnimal);
    if (state.notifications.jump) {
      announceToScreenReader('Jump Notification');
    }
  }

  if (area === 'Foyer') {
    const ceilingMsg =
      level === 'Sky'
        ? mt('You jump high into the 20-foot space above the walkway.')
        : mt('You jump high towards the 45-foot vaulted ceiling.');
    announceToScreenReader(ceilingMsg);
  }

  const jumpDuration = isRunning ? 800 : 500;

  setTimeout(() => {
    const latest = gameStateRef.current;
    audio.playPoodleThump(latest.area || area, latest.gridX ?? gridX, latest.gridY ?? gridY, 0, state.ridingAnimal); // Land thump
    setGameState(prev => ({ ...prev, isJumping: false, isRunningJump: false }));
  }, jumpDuration);
}
