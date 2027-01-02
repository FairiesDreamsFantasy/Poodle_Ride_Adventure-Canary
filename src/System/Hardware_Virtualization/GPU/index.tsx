/**
 * GPU Logic - Hardware Virtualization & 3D Projection Tool
 * Probes real WebGL / WebGL2 capabilities and provides mathematically sound
 * 3D-to-2D perspective projection utilities for active 3D canvas craft.
 */

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint2D {
  x: number;
  y: number;
  scale: number;
  depth: number;
  visible: boolean;
}

export interface GPUCapabilities {
  webglSupported: boolean;
  webgl2Supported: boolean;
  maxTextureSize: number;
  maxViewportDims: [number, number];
  renderer: string;
  vendor: string;
}

export class GPULogic {
  private static instance: GPULogic;
  private cachedCapabilities: GPUCapabilities | null = null;
  private vectorsProcessed: number = 0;

  private constructor() {}

  public static getInstance(): GPULogic {
    if (!GPULogic.instance) {
      GPULogic.instance = new GPULogic();
    }
    return GPULogic.instance;
  }

  public probeCapabilities(forceRefresh: boolean = false): GPUCapabilities {
    if (this.cachedCapabilities && !forceRefresh) {
      return this.cachedCapabilities;
    }

    const fallback: GPUCapabilities = {
      webglSupported: false,
      webgl2Supported: false,
      maxTextureSize: 2048,
      maxViewportDims: [2048, 2048],
      renderer: 'Canvas 2D Software Pipeline',
      vendor: 'Browser',
    };

    if (typeof document === 'undefined') {
      this.cachedCapabilities = fallback;
      return fallback;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl2 = canvas.getContext('webgl2');
      const gl = (gl2 ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;

      if (!gl) {
        this.cachedCapabilities = fallback;
        return fallback;
      }

      const maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 2048;
      const vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS) as Int32Array | number[] | null;
      const maxViewportDims: [number, number] =
        vp && vp.length >= 2 ? [Number(vp[0]), Number(vp[1])] : [2048, 2048];

      let renderer = String(gl.getParameter(gl.RENDERER) || 'WebGL Renderer');
      let vendor = String(gl.getParameter(gl.VENDOR) || 'Browser');
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || renderer);
        vendor = String(gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) || vendor);
      }

      this.cachedCapabilities = {
        webglSupported: true,
        webgl2Supported: Boolean(gl2),
        maxTextureSize,
        maxViewportDims,
        renderer,
        vendor,
      };
      return this.cachedCapabilities;
    } catch {
      this.cachedCapabilities = fallback;
      return fallback;
    }
  }

  /**
   * Projects a 3D world-space point into 2D canvas coordinates using perspective divide.
   */
  public projectPoint3DTo2D(
    point: Vector3D,
    viewportWidth: number,
    viewportHeight: number,
    focalLength: number = 420,
    nearPlane: number = 1
  ): ProjectedPoint2D {
    this.vectorsProcessed++;
    const depth = point.z;
    if (depth <= nearPlane) {
      return { x: viewportWidth / 2, y: viewportHeight / 2, scale: 0, depth, visible: false };
    }
    const scale = focalLength / depth;
    return {
      x: viewportWidth / 2 + point.x * scale,
      y: viewportHeight / 2 - point.y * scale,
      scale,
      depth,
      visible: true,
    };
  }

  public projectBatch(
    points: readonly Vector3D[],
    viewportWidth: number,
    viewportHeight: number,
    focalLength: number = 420
  ): ProjectedPoint2D[] {
    return points.map((p) =>
      this.projectPoint3DTo2D(p, viewportWidth, viewportHeight, focalLength)
    );
  }

  public processVectors(points?: readonly Vector3D[], width: number = 1500, height: number = 1000): ProjectedPoint2D[] {
    if (!points || points.length === 0) return [];
    return this.projectBatch(points, width, height);
  }

  public getVectorsProcessed(): number {
    return this.vectorsProcessed;
  }

  public getStatus(): string {
    const caps = this.probeCapabilities();
    const api = caps.webgl2Supported ? 'WebGL2' : caps.webglSupported ? 'WebGL' : 'Canvas2D';
    return `GPU Tool: ${api} (${caps.renderer}), max texture ${caps.maxTextureSize}px, projected ${this.vectorsProcessed} vectors.`;
  }
}

export const gpu = GPULogic.getInstance();
