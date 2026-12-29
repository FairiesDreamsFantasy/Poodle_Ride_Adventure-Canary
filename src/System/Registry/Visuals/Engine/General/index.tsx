/**
 * Registry Visuals Engine Core
 * Handles registration and resolution of graphical assets and visual renderers.
 */

export interface VisualRegistryEntry {
  id: string;
  name: string;
  type: '2D' | '3D' | 'Pixel' | 'Hybrid';
  rendererKey: string;
}

export class VisualsRegistryEngineCore {
  private visualEntries: Map<string, VisualRegistryEntry> = new Map();

  public registerVisual(entry: VisualRegistryEntry): void {
    this.visualEntries.set(entry.id, entry);
  }

  public getVisual(id: string): VisualRegistryEntry | undefined {
    return this.visualEntries.get(id);
  }
}

export const VisualsRegistryEngine = new VisualsRegistryEngineCore();
