/**
 * src/System/Visuals/MP4_Graphics/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * Paid-BYOK MP4-Style Cinematic Graphics Compositor.
 *
 * Architectural Separation Invariant:
 * - FREE TIER: Strictly returns `{ active: false, mode: 'procedural' }` without altering
 *   the pure Procedural Canvas graphics pipeline.
 * - PAID API KEY TIER (Player-provided Paid GCP/GCS API Key via Insert AI):
 *   Unlocks MP4-style cinematic backdrop playback (via player-provided GCS `.mp4` stream if
 *   configured) plus filmic volumetric light-shafts, smooth cinema-frame motion bloom, and
 *   wide-gamut atmospheric grading over AI-Generated arenas.
 */

import {
  getPlayerMediaCapabilities,
  isPaidAPIKeyTierUnlocked,
} from '@/src/System/AI/External/Gemini/Tier';

export interface MP4RenderFrameContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  category?: string;
  skyColor?: string;
  horizonColor?: string;
}

export interface MP4GraphicsStatus {
  unlocked: boolean;
  mode: 'mp4_cinematic' | 'procedural';
  hasActiveVideoBackdrop: boolean;
}

class MP4GraphicsSystemController {
  private videoElement: HTMLVideoElement | null = null;
  private activeVideoSrc: string | null = null;

  public isUnlocked(): boolean {
    return isPaidAPIKeyTierUnlocked();
  }

  public getStatus(): MP4GraphicsStatus {
    const caps = getPlayerMediaCapabilities();
    return {
      unlocked: caps.mp4GraphicsUnlocked,
      mode: caps.graphicsEngine,
      hasActiveVideoBackdrop: Boolean(this.videoElement && this.videoElement.readyState >= 2),
    };
  }

  public resolveVideoBackdropUrl(category: string = 'fantasy'): string | null {
    if (!this.isUnlocked()) return null;
    const caps = getPlayerMediaCapabilities();
    const base = caps.gcpGcsMediaBaseUrl.replace(/\/+$/, '');
    if (!base) return null;
    const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    return `${base}/video/${slug}_backdrop.mp4`;
  }

  private ensureVideoStream(category?: string): HTMLVideoElement | null {
    const url = this.resolveVideoBackdropUrl(category || 'fantasy');
    if (!url || typeof document === 'undefined') {
      return null;
    }
    if (this.videoElement && this.activeVideoSrc === url) {
      return this.videoElement;
    }
    this.detachVideoStream();
    try {
      const video = document.createElement('video');
      video.src = url;
      video.crossOrigin = 'anonymous';
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      void video.play().catch(() => {
        // Auto-fallback to cinematic procedural pass if stream unavailable
      });
      this.videoElement = video;
      this.activeVideoSrc = url;
      return video;
    } catch {
      return null;
    }
  }

  public detachVideoStream(): void {
    if (this.videoElement) {
      try {
        this.videoElement.pause();
        this.videoElement.removeAttribute('src');
        this.videoElement.load();
      } catch {
        // Safe cleanup
      }
      this.videoElement = null;
      this.activeVideoSrc = null;
    }
  }

  /**
   * Composites MP4-style cinematic motion graphics onto the arena canvas
   * ONLY when the player's Paid API Key Tier is active.
   * Free Tier returns immediately (zero-cost pure procedural pass).
   */
  public renderCinematicLayerIfUnlocked(frame: MP4RenderFrameContext): boolean {
    if (!this.isUnlocked()) {
      if (this.videoElement) this.detachVideoStream();
      return false;
    }

    const { ctx, width, height, time, category, horizonColor = '#FFD166' } = frame;

    // 1. Optional Player GCS MP4 Video Frame Layer (if ready)
    const video = this.ensureVideoStream(category);
    if (video && video.readyState >= 2) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.drawImage(video, 0, 0, width, height);
      ctx.restore();
    }

    // 2. MP4-Style Filmic Volumetric Light Shafts & Atmospheric Bloom
    ctx.save();
    const phase = time * 0.0008;
    for (let i = 0; i < 4; i++) {
      const beamX = width * (0.15 + i * 0.24) + Math.sin(phase + i * 1.4) * (width * 0.04);
      const beamW = width * 0.11;
      const grad = ctx.createLinearGradient(beamX, 0, beamX + beamW * 0.6, height * 0.72);
      grad.addColorStop(0, 'rgba(255, 248, 220, 0.14)');
      grad.addColorStop(0.55, 'rgba(255, 225, 160, 0.05)');
      grad.addColorStop(1, 'rgba(255, 225, 160, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(beamX, 0);
      ctx.lineTo(beamX + beamW, 0);
      ctx.lineTo(beamX + beamW * 1.55, height * 0.72);
      ctx.lineTo(beamX + beamW * 0.35, height * 0.72);
      ctx.closePath();
      ctx.fill();
    }

    // Floating iridescent cinema bokeh particles
    for (let p = 0; p < 14; p++) {
      const px = ((p * 173 + time * 0.028 * (1 + (p % 3) * 0.35)) % (width + 40)) - 20;
      const py = height * 0.12 + ((p * 89) % Math.max(1, height * 0.52)) + Math.sin(phase * 1.8 + p) * 10;
      const radius = 2.5 + (p % 4) * 1.8;
      ctx.fillStyle = p % 2 === 0 ? 'rgba(255, 255, 255, 0.24)' : `${horizonColor}44`;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle widescreen cinema vignette
    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.35,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72
    );
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(8, 10, 22, 0.28)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    return true;
  }
}

export const MP4GraphicsSystemEngine = new MP4GraphicsSystemController();
