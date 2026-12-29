import { inspectClientEnvironment, BotInspectionResult } from '../Anti-Bot';

export interface SecurityEngineState {
  isActive: boolean;
  lastInspection: BotInspectionResult | null;
  blockedRequestsCount: number;
}

class SecurityEngineClass {
  private state: SecurityEngineState = {
    isActive: true,
    lastInspection: null,
    blockedRequestsCount: 0,
  };

  public initialize(): void {
    this.state.lastInspection = inspectClientEnvironment();
    if (this.state.lastInspection.isBot) {
      this.state.blockedRequestsCount++;
    }
  }

  public getStatus(): SecurityEngineState {
    return { ...this.state };
  }

  public validateAction(actionName: string): boolean {
    if (!this.state.isActive) return true;
    const current = inspectClientEnvironment();
    this.state.lastInspection = current;
    return !current.isBot;
  }
}

export const SecurityEngine = new SecurityEngineClass();
export default SecurityEngine;
