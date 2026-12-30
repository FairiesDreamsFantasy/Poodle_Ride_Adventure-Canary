import { SynthSurfaceType } from '@/src/System/Engine/Science/Acoustics';
import { playCarpetStep } from '@/src/System/Sound/Synths/CarpetAcoustics';

export interface ClassicBarkAcousticSpec {
  primaryHz: number;
  secondaryHz: number;
  bowStartHz: number;
  bowEndHz: number;
  bowCutoffHz: number;
  waveform: OscillatorType;
  bowWaveform: OscillatorType;
  primaryVolume: number;
  secondaryVolume: number;
}

export interface ClassicMovementAcousticSpec {
  gallopHz: [number, number, number];
  canterHz: [number, number, number];
  trotHz: [number, number];
  walkHz: [number, number];
  slowWalkHz: [number, number];
  verySlowWalkHz: [number, number];
  grassBandHz: [number, number];
  jumpHz: [number, number];
  runningJumpHz: [number, number];
  waveform: OscillatorType;
}

export interface ClassicInteractionAcousticSpec {
  petFilterRangeHz: [number, number];
  collarChimeHz: [number, number, number];
  leanFilterRangeHz: [number, number];
}

export function createClassicBarkPlayer(spec: ClassicBarkAcousticSpec) {
  return function playClassicCharacterBark(
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0,
    disableInternalEcho: boolean = false,
    isInternalReverbEnabled: boolean = false,
    type: 'Generic' | 'BOW' | 'Classic_A' | 'Classic_AA' = 'Classic_A',
    disableDescendingPitch: boolean = false
  ) {
    const now = ctx.currentTime;

    if (type === 'BOW') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = createPanner(x, y, z);

      osc.type = spec.bowWaveform;
      osc.frequency.setValueAtTime(spec.bowStartHz, now);
      osc.frequency.exponentialRampToValueAtTime(spec.bowEndHz, now + 0.18);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.65, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(spec.bowCutoffHz, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(panner);
      panner.connect(sfxGain);

      osc.start(now);
      osc.stop(now + 0.18);
      return;
    }

    const pitchMultiplier = type === 'Classic_AA' ? 1.045 : 1.0;
    const pitch1 = spec.primaryHz * pitchMultiplier;
    const pitch2 = spec.secondaryHz * pitchMultiplier;

    const createYip = (
      delay: number,
      pitch: number,
      volume: number,
      isEcho: boolean = false
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = createPanner(x, y, z);

      const jitter = (Math.random() - 0.5) * (pitch * 0.0025);
      const naturalPitch = pitch + jitter;

      osc.type = spec.waveform;
      osc.frequency.setValueAtTime(naturalPitch, now + delay);
      if (!disableDescendingPitch) {
        osc.frequency.exponentialRampToValueAtTime(naturalPitch * 0.7, now + delay + 0.08);
      }

      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(isEcho ? volume * 0.5 : volume, now + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.08);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(pitch, now + delay);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(panner);
      panner.connect(sfxGain);

      osc.start(now + delay);
      osc.stop(now + delay + 0.08);
    };

    createYip(0, pitch1, spec.primaryVolume, false);
    createYip(0.01, pitch2, spec.secondaryVolume, false);

    if (!disableInternalEcho) {
      const echoVolume = isInternalReverbEnabled ? 0.3262 : 0.2176;
      createYip(0.15, pitch1, echoVolume, true);
      createYip(0.30, pitch1, echoVolume * 0.5, true);
    }
  };
}

function playClassicStepThump(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  time: number,
  volume: number,
  freq: number,
  duration: number,
  hasReverb: boolean,
  waveform: OscillatorType
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = waveform;
  osc.frequency.setValueAtTime(freq, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(24, freq * 0.52), time + duration);
  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start(time);
  osc.stop(time + duration);
}

function playClassicGrassStep(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  time: number,
  volume: number,
  duration: number,
  hasReverb: boolean,
  bandHz: [number, number]
) {
  const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(bandHz[0], time);
  filter.frequency.exponentialRampToValueAtTime(bandHz[1], time + duration);
  filter.Q.setValueAtTime(1.1, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

  noise.connect(filter);
  filter.connect(gain);
  sfxConnector(gain, hasReverb);
  noise.start(time);
}

export function createClassicMovementSuite(spec: ClassicMovementAcousticSpec) {
  const playGallop = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean,
    _area: string
  ) => {
    const now = ctx.currentTime;
    const [f1, f2, f3] = spec.gallopHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.26, f1, 0.095, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.08, 0.31, f2, 0.095, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.20, 0.50, f3, 0.11, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.22, f1, hasReverb, 0.09);
      playCarpetStep(ctx, sfxConnector, now + 0.08, 0.27, f2, hasReverb, 0.09);
      playCarpetStep(ctx, sfxConnector, now + 0.20, 0.42, f3, hasReverb, 0.10);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.34, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.08, 0.38, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.20, 0.52, 0.18, hasReverb, spec.grassBandHz);
    }
  };

  const playCanter = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const [f1, f2, f3] = spec.canterHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.24, f1, 0.095, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.20, 0.21, f2, 0.095, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.45, 0.27, f3, 0.105, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.21, f1, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.20, 0.18, f2, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.45, 0.23, f3, hasReverb);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.30, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.20, 0.24, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.45, 0.29, 0.16, hasReverb, spec.grassBandHz);
    }
  };

  const playTrot = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const [f1, f2] = spec.trotHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.26, f1, 0.09, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.35, 0.23, f2, 0.09, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.22, f1, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.35, 0.19, f2, hasReverb);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.32, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.35, 0.26, 0.14, hasReverb, spec.grassBandHz);
    }
  };

  const playWalk = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const [f1, f2] = spec.walkHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.20, f1, 0.095, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.25, 0.24, f2, 0.095, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.17, f1, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.25, 0.21, f2, hasReverb);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.26, 0.14, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.25, 0.23, 0.14, hasReverb, spec.grassBandHz);
    }
  };

  const playSlowWalk = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const [f1, f2] = spec.slowWalkHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.18, f1, 0.11, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.40, 0.21, f2, 0.11, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.15, f1, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.40, 0.18, f2, hasReverb);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.22, 0.15, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.40, 0.20, 0.15, hasReverb, spec.grassBandHz);
    }
  };

  const playVerySlowWalk = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    surfaceType: SynthSurfaceType,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const [f1, f2] = spec.verySlowWalkHz;
    if (surfaceType === 'hard') {
      playClassicStepThump(ctx, sfxConnector, now, 0.16, f1, 0.12, hasReverb, spec.waveform);
      playClassicStepThump(ctx, sfxConnector, now + 0.55, 0.18, f2, 0.12, hasReverb, spec.waveform);
    } else if (surfaceType === 'carpet') {
      playCarpetStep(ctx, sfxConnector, now, 0.13, f1, hasReverb);
      playCarpetStep(ctx, sfxConnector, now + 0.55, 0.15, f2, hasReverb);
    } else {
      playClassicGrassStep(ctx, sfxConnector, now, 0.18, 0.16, hasReverb, spec.grassBandHz);
      playClassicGrassStep(ctx, sfxConnector, now + 0.55, 0.16, 0.16, hasReverb, spec.grassBandHz);
    }
  };

  const playJumpSound = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = spec.waveform;
    osc.frequency.setValueAtTime(spec.jumpHz[0], now);
    osc.frequency.exponentialRampToValueAtTime(spec.jumpHz[1], now + 0.22);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.24);
  };

  const playRunningJumpSound = (
    ctx: AudioContext,
    sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
    hasReverb: boolean
  ) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = spec.waveform;
    osc.frequency.setValueAtTime(spec.runningJumpHz[0], now);
    osc.frequency.exponentialRampToValueAtTime(spec.runningJumpHz[1], now + 0.30);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.32);
  };

  return {
    playGallop,
    playCanter,
    playTrot,
    playWalk,
    playSlowWalk,
    playVerySlowWalk,
    playJumpSound,
    playRunningJumpSound,
  };
}

export function createClassicInteractionSuite(spec: ClassicInteractionAcousticSpec) {
  const playPetSound = (
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0,
    volumeMultiplier: number = 1.0
  ) => {
    const now = ctx.currentTime;
    const duration = 0.4;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(spec.petFilterRangeHz[0], now);
    filter.frequency.exponentialRampToValueAtTime(spec.petFilterRangeHz[1], now + duration);

    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.052 * volumeMultiplier, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);

    noise.start(now);
    noise.stop(now + duration);
  };

  const playCollarGraspSound = (
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0,
    volumeMultiplier: number = 1.0
  ) => {
    const now = ctx.currentTime;
    spec.collarChimeHz.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.02 * volumeMultiplier, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(createPanner(x, y, z)).connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.1);
    });
  };

  const playLeanForwardSound = (
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0,
    volumeMultiplier: number = 1.0
  ) => {
    const now = ctx.currentTime;
    const duration = 0.2;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(spec.leanFilterRangeHz[0], now);
    filter.frequency.exponentialRampToValueAtTime(spec.leanFilterRangeHz[1], now + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.04 * volumeMultiplier, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    noise.start(now);
    noise.stop(now + duration);
  };

  const playReturnUprightSound = (
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0,
    volumeMultiplier: number = 1.0
  ) => {
    const now = ctx.currentTime;
    const duration = 0.2;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(spec.leanFilterRangeHz[1], now);
    filter.frequency.exponentialRampToValueAtTime(spec.leanFilterRangeHz[0], now + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.04 * volumeMultiplier, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    noise.start(now);
    noise.stop(now + duration);
  };

  return {
    playPetSound,
    playCollarGraspSound,
    playLeanForwardSound,
    playReturnUprightSound,
  };
}
