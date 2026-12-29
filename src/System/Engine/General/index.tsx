/**
 * Game Engine General Logic and Core Systems.
 */

export interface EngineConfig {
  fps: number;
  physicsStep: number;
}

export class GeneralEngine {
  private config: EngineConfig;

  constructor(config: EngineConfig = { fps: 60, physicsStep: 1000 / 60 }) {
    this.config = config;
  }

  public init() {
    console.log("Game Engine General Systems Initialized.");
  }
}
