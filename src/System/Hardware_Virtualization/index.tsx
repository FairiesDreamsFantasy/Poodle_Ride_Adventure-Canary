import { cpu, type CPUDiagnostics } from './CPU';
import { ram, type RAMOptimizationResult, type RAMSnapshot } from './RAM';
import { gpu, type GPUCapabilities } from './GPU';
import { videoCard, type VideoFrameMetrics } from './Video_Card';
import { soundCard, type SoundCardDiagnostics } from './Sound_Card';
import { hdmiCard, type DisplaySignalProfile } from './HDMI_Card';

export interface HardwareSystemProfile {
  cpu: CPUDiagnostics;
  ram: RAMSnapshot;
  gpu: GPUCapabilities;
  video: VideoFrameMetrics;
  sound: SoundCardDiagnostics;
  display: DisplaySignalProfile;
  timestamp: number;
}

export const HardwareVirtualizationSuite = {
  getSystemProfile(): HardwareSystemProfile {
    return {
      cpu: cpu.getDiagnostics(),
      ram: ram.monitorUsage(),
      gpu: gpu.probeCapabilities(),
      video: videoCard.getMetrics(),
      sound: soundCard.getDiagnostics(),
      display: hdmiCard.getDisplayProfile(),
      timestamp: Date.now(),
    };
  },

  optimizeAll(): {
    ram: RAMOptimizationResult;
    cpuTasksExecuted: number;
    recommendedPixelRatio: number;
  } {
    const ramResult = ram.optimize(0.75);
    const cpuTasksExecuted = cpu.flushTimeSlice(4.0);
    const videoMetrics = videoCard.getMetrics();
    return {
      ram: ramResult,
      cpuTasksExecuted,
      recommendedPixelRatio: videoMetrics.recommendedPixelRatio,
    };
  },

  getStatusSummary(): string[] {
    return [
      cpu.getStatus(),
      ram.getStatus(),
      gpu.getStatus(),
      videoCard.getStatus(),
      soundCard.getStatus(),
      hdmiCard.getStatus(),
    ];
  },
};

export * from './CPU';
export * from './RAM';
export * from './HDMI_Card';
export * from './Video_Card';
export * from './Sound_Card';
export * from './GPU';
