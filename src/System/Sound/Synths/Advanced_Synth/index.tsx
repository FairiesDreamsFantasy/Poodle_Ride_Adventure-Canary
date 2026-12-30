import { ISynth } from "../I_Synth";
import { disambiguatePoodle, PoodleClass } from "../../../Registry/Characters/Poodles/Disambiguation";

/**
 * Canary Edition Yamaha FM-X / AWM2 4-Operator Hybrid Synthesizer
 *
 * Distinct Canary sound architecture featuring:
 *  - 4-Operator FM-X synthesis (Carrier Op1 + Primary Modulator Op2 + Shimmer Modulator Op3 + Sub-Resonator Op4)
 *  - AWM2-inspired resonant body filtering & surface-aware hard/soft impact transients
 *  - Zero-Fallback explicit character voice profiles with protected rhythms:
 *      * Abigay Rose Kone: 1-2-3 (400ms) gallop cadence, Nyhabinghi slow/very-slow walk rhythms
 *      * Anninne-Amelia Rose Julisus: 1-2-3 (400ms) gallop cadence, regal warm copper-gold voice
 *      * Dymond Daisy Qin-Reynolds: swift golden-bell FM-X voice
 *      * Abigail Marigold Kenyatta: Standardized "AA" 1-2-3 (300ms) gallop cadence, marigold rose-gold clarity
 *      * Classic White Poodle: vintage Yamaha OPL2/YM2612 2-operator FM gait voice
 *      * Olga-Olivia: isolated chaotic non-elegant branch (no crafted 1-2-3 gallop or crafted jump logic)
 */

interface YamahaFMVoiceProfile {
  name: string;
  baseFreq: number;
  mod1Ratio: number;
  mod2Ratio: number;
  mod1Index: number;
  mod2Index: number;
  subRatio: number;
  bodyFilterFreq: number;
  bodyQ: number;
  gallopCycleMs: number;
  attackScale: number;
  gainScale: number;
  carrierWave: OscillatorType;
}

const CANARY_YAMAHA_PROFILES = {
  ABIGAY: {
    name: 'Abigay Rose Kone',
    baseFreq: 196.0,      // G3 - Empress clarity
    mod1Ratio: 2.0,
    mod2Ratio: 3.0,
    mod1Index: 135,
    mod2Index: 55,
    subRatio: 0.5,
    bodyFilterFreq: 1650,
    bodyQ: 2.4,
    gallopCycleMs: 400,   // Protected 1-2-3 (400ms) Standardization "A"
    attackScale: 1.0,
    gainScale: 0.42,
    carrierWave: 'sine' as OscillatorType,
  },
  ANNINNE_AMELIA: {
    name: 'Anninne-Amelia Rose Julisus',
    baseFreq: 164.81,     // E3 - Deep warm regal copper-gold
    mod1Ratio: 1.5,
    mod2Ratio: 2.5,
    mod1Index: 110,
    mod2Index: 42,
    subRatio: 0.5,
    bodyFilterFreq: 1280,
    bodyQ: 2.8,
    gallopCycleMs: 400,   // Protected 1-2-3 (400ms) Standardization "A"
    attackScale: 1.05,
    gainScale: 0.44,
    carrierWave: 'sine' as OscillatorType,
  },
  DYMOND: {
    name: 'Dymond Daisy Qin-Reynolds',
    baseFreq: 220.0,      // A3 - Sparkling golden-bell precision
    mod1Ratio: 2.0,
    mod2Ratio: 4.0,
    mod1Index: 160,
    mod2Index: 68,
    subRatio: 0.5,
    bodyFilterFreq: 2150,
    bodyQ: 2.2,
    gallopCycleMs: 360,
    attackScale: 0.92,
    gainScale: 0.40,
    carrierWave: 'sine' as OscillatorType,
  },
  ABIGAIL: {
    name: 'Abigail Marigold Kenyatta',
    baseFreq: 207.65,     // G#3 - Marigold rose-gold agile cadence
    mod1Ratio: 1.75,
    mod2Ratio: 3.5,
    mod1Index: 145,
    mod2Index: 58,
    subRatio: 0.5,
    bodyFilterFreq: 1850,
    bodyQ: 2.5,
    gallopCycleMs: 300,   // Protected 1-2-3 (300ms) Standardization "AA"
    attackScale: 0.88,
    gainScale: 0.42,
    carrierWave: 'sine' as OscillatorType,
  },
  CLASSIC_WHITE: {
    name: 'Classic White Poodle',
    baseFreq: 185.0,      // F#3 - Vintage Yamaha YM2612/OPL2 character
    mod1Ratio: 2.0,
    mod2Ratio: 1.0,
    mod1Index: 95,
    mod2Index: 25,
    subRatio: 0.5,
    bodyFilterFreq: 1420,
    bodyQ: 1.9,
    gallopCycleMs: 400,
    attackScale: 1.0,
    gainScale: 0.40,
    carrierWave: 'triangle' as OscillatorType,
  },
  CLASSIC_BLUE: {
    name: 'Classic Blue Poodle',
    baseFreq: 204.0,      // Crisp Sapphire frost OPL2 voice
    mod1Ratio: 2.0,
    mod2Ratio: 1.5,
    mod1Index: 105,
    mod2Index: 32,
    subRatio: 0.5,
    bodyFilterFreq: 1580,
    bodyQ: 2.1,
    gallopCycleMs: 400,
    attackScale: 0.96,
    gainScale: 0.40,
    carrierWave: 'triangle' as OscillatorType,
  },
  CLASSIC_BROWN_FEMALE: {
    name: 'Classic Brown Female Poodle',
    baseFreq: 174.61,     // F3 - Warm amber/chocolate vintage Yamaha timbre
    mod1Ratio: 1.5,
    mod2Ratio: 1.0,
    mod1Index: 88,
    mod2Index: 22,
    subRatio: 0.5,
    bodyFilterFreq: 1240,
    bodyQ: 2.2,
    gallopCycleMs: 400,
    attackScale: 1.04,
    gainScale: 0.42,
    carrierWave: 'triangle' as OscillatorType,
  },
  CLASSIC_LAVENDER: {
    name: 'Classic Lavender Poodle',
    baseFreq: 214.0,      // Melodic pastel amethyst vintage OPL2 resonance
    mod1Ratio: 2.0,
    mod2Ratio: 2.5,
    mod1Index: 98,
    mod2Index: 34,
    subRatio: 0.5,
    bodyFilterFreq: 1720,
    bodyQ: 2.0,
    gallopCycleMs: 400,
    attackScale: 0.95,
    gainScale: 0.40,
    carrierWave: 'triangle' as OscillatorType,
  }
} as const;

export class AdvancedSynth implements ISynth {
  private noiseBufferCache: WeakMap<AudioContext, AudioBuffer> = new WeakMap();

  constructor(
    private pannerFactory: (x: number, y: number, z: number) => PannerNode,
    private sfxConnector: (node: AudioNode, hasReverb: boolean) => void
  ) {}

  /**
   * Zero-Fallback Explicit Character Voice Resolution.
   * Returns null for Babylonian characters (Olga-Olivia) so they stay strictly isolated.
   */
  private resolveCharacterProfile(animal: string = 'Abigay Rose Kone'): YamahaFMVoiceProfile | null {
    if (animal === 'Olga-Olivia') {
      return null;
    }
    if (animal === 'Abigay Rose Kone') {
      return CANARY_YAMAHA_PROFILES.ABIGAY;
    }
    if (animal === 'Anninne-Amelia Rose Julisus') {
      return CANARY_YAMAHA_PROFILES.ANNINNE_AMELIA;
    }
    if (animal === 'Dymond Daisy Qin-Reynolds') {
      return CANARY_YAMAHA_PROFILES.DYMOND;
    }
    if (animal === 'Abigail Marigold Kenyatta' || animal === 'Abigail Marigold_Kenyatta') {
      return CANARY_YAMAHA_PROFILES.ABIGAIL;
    }
    if (animal === 'Classic Blue Poodle' || animal === 'Blue Poodle') {
      return CANARY_YAMAHA_PROFILES.CLASSIC_BLUE;
    }
    if (animal === 'Classic Brown Female Poodle' || animal === 'Brown Female Poodle') {
      return CANARY_YAMAHA_PROFILES.CLASSIC_BROWN_FEMALE;
    }
    if (animal === 'Classic Lavender Poodle' || animal === 'Lavender Poodle') {
      return CANARY_YAMAHA_PROFILES.CLASSIC_LAVENDER;
    }
    const pData = disambiguatePoodle(animal);
    if (pData?.className === PoodleClass.BABYLONIAN) {
      return null;
    }
    if (pData?.className === PoodleClass.CLASSIC) {
      return CANARY_YAMAHA_PROFILES.CLASSIC_WHITE;
    }
    return CANARY_YAMAHA_PROFILES.ABIGAY;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const cached = this.noiseBufferCache.get(ctx);
    if (cached) return cached;
    const length = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBufferCache.set(ctx, buffer);
    return buffer;
  }

  /**
   * Core Canary Yamaha 4-Operator FM-X + AWM2 Surface Strike Generator.
   * Synthesizes a single hoof/paw articulation with pitch drop, dual-operator FM bloom,
   * sub-body chest weight, and surface-accurate transient (hard ceramic/wood tap vs soft turf brush).
   */
  private triggerYamahaFMStrike(
    ctx: AudioContext,
    startTime: number,
    profile: YamahaFMVoiceProfile,
    options: {
      pitchMult: number;
      duration: number;
      velocity: number;
      surfaceType: 'hard' | 'soft';
      hasReverb: boolean;
      pitchEndRatio?: number;
      fmBrightness?: number;
    }
  ): void {
    const {
      pitchMult,
      duration,
      velocity,
      surfaceType,
      hasReverb,
      pitchEndRatio = 0.56,
      fmBrightness = 1.0,
    } = options;

    const carrierFreq = Math.max(45, profile.baseFreq * pitchMult);
    const endFreq = Math.max(32, carrierFreq * pitchEndRatio);
    const dur = Math.max(0.055, duration);
    const peakGain = Math.min(0.68, profile.gainScale * velocity);

    // Master bus for this strike -> AWM2 resonant body filter -> sfxConnector
    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = surfaceType === 'hard' ? 'peaking' : 'lowpass';
    bodyFilter.frequency.setValueAtTime(
      surfaceType === 'hard' ? profile.bodyFilterFreq * fmBrightness : Math.min(950, profile.bodyFilterFreq * 0.55),
      startTime
    );
    bodyFilter.Q.setValueAtTime(surfaceType === 'hard' ? profile.bodyQ : 1.1, startTime);
    if (surfaceType === 'hard') {
      bodyFilter.gain.setValueAtTime(4.5, startTime);
    }

    const outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, startTime);
    outGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.006 * profile.attackScale);
    outGain.gain.exponentialRampToValueAtTime(peakGain * 0.38, startTime + dur * 0.35);
    outGain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    bodyFilter.connect(outGain);
    this.sfxConnector(outGain, hasReverb);

    // Op1: Carrier Oscillator
    const carrier = ctx.createOscillator();
    carrier.type = profile.carrierWave;
    carrier.frequency.setValueAtTime(carrierFreq, startTime);
    carrier.frequency.exponentialRampToValueAtTime(endFreq, startTime + dur);

    // Op2: Primary FM Modulator (metallic/wood percussive transient)
    const mod1 = ctx.createOscillator();
    mod1.type = 'sine';
    mod1.frequency.setValueAtTime(carrierFreq * profile.mod1Ratio, startTime);
    mod1.frequency.exponentialRampToValueAtTime(endFreq * profile.mod1Ratio, startTime + dur);

    const mod1Gain = ctx.createGain();
    const m1Peak = profile.mod1Index * fmBrightness * (surfaceType === 'hard' ? 1.15 : 0.55);
    mod1Gain.gain.setValueAtTime(m1Peak, startTime);
    mod1Gain.gain.exponentialRampToValueAtTime(0.01, startTime + dur * 0.65);

    mod1.connect(mod1Gain);
    mod1Gain.connect(carrier.frequency);

    // Op3: Secondary Harmonic Shimmer Modulator (FM-X crisp click overtone)
    const mod2 = ctx.createOscillator();
    mod2.type = 'sine';
    mod2.frequency.setValueAtTime(carrierFreq * profile.mod2Ratio, startTime);
    mod2.frequency.exponentialRampToValueAtTime(endFreq * profile.mod2Ratio, startTime + dur * 0.7);

    const mod2Gain = ctx.createGain();
    const m2Peak = profile.mod2Index * fmBrightness * (surfaceType === 'hard' ? 1.25 : 0.35);
    mod2Gain.gain.setValueAtTime(m2Peak, startTime);
    mod2Gain.gain.exponentialRampToValueAtTime(0.01, startTime + dur * 0.38);

    mod2.connect(mod2Gain);
    mod2Gain.connect(carrier.frequency);

    // Op4: Sub-Body Resonator (ground weight & warmth)
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(carrierFreq * profile.subRatio, startTime);
    subOsc.frequency.exponentialRampToValueAtTime(Math.max(28, endFreq * profile.subRatio * 0.85), startTime + dur);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.45, startTime);
    subGain.gain.exponentialRampToValueAtTime(0.001, startTime + dur * 0.85);

    carrier.connect(bodyFilter);
    subOsc.connect(subGain);
    subGain.connect(bodyFilter);

    carrier.start(startTime);
    mod1.start(startTime);
    mod2.start(startTime);
    subOsc.start(startTime);

    const stopAt = startTime + dur + 0.015;
    carrier.stop(stopAt);
    mod1.stop(stopAt);
    mod2.stop(stopAt);
    subOsc.stop(stopAt);

    // AWM2 Surface Layer: Hard Floor Ceramic/Wood Clack vs Soft Grass/Carpet Brush
    if (surfaceType === 'hard') {
      this.triggerHardSurfaceTransient(ctx, startTime, profile.bodyFilterFreq * 1.45 * pitchMult, velocity * 0.28, hasReverb);
    } else {
      this.triggerSoftSurfaceBrush(ctx, startTime, dur * 1.15, velocity * 0.42, hasReverb);
    }
  }

  private triggerHardSurfaceTransient(
    ctx: AudioContext,
    startTime: number,
    centerFreq: number,
    volume: number,
    hasReverb: boolean
  ): void {
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(Math.min(4800, Math.max(900, centerFreq)), startTime);
    bp.Q.setValueAtTime(3.2, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.038);

    noise.connect(bp);
    bp.connect(gain);
    this.sfxConnector(gain, hasReverb);

    noise.start(startTime);
    noise.stop(startTime + 0.045);
  }

  private triggerSoftSurfaceBrush(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    volume: number,
    hasReverb: boolean
  ): void {
    const dur = Math.min(0.32, Math.max(0.09, duration));
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(900, startTime);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, startTime);
    bp.frequency.exponentialRampToValueAtTime(1200, startTime + dur);
    bp.Q.setValueAtTime(1.5, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    noise.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    this.sfxConnector(gain, hasReverb);

    noise.start(startTime);
    noise.stop(startTime + dur + 0.01);
  }

  /**
   * Isolated chaotic Babylonian movement synthesis for Olga-Olivia.
   * Explicitly separated from crafted 1-2-3 gallop / Nyhabinghi / crafted jump systems.
   */
  private playBabylonianChaoticStep(
    ctx: AudioContext,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    intensity: number = 1.0
  ): void {
    const now = ctx.currentTime;
    const jitter = (Math.random() - 0.5) * 90;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(Math.max(85, 240 + jitter), now);
    osc.frequency.linearRampToValueAtTime(Math.max(60, 120 - jitter * 0.4), now + 0.09);

    gain.gain.setValueAtTime(0.18 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.12);

    if (surfaceType === 'soft') {
      this.triggerSoftSurfaceBrush(ctx, now, 0.14, 0.25 * intensity, hasReverb);
    }
  }

  // ==================== GAIT & MOVEMENT SYNTHESIS ====================

  playPoodleGallop(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      // Olga-Olivia: chaotic non-elegant movement (strictly NO 1-2-3 crafted gallop)
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 1.15);
      return;
    }

    const now = ctx.currentTime;
    const cycleSec = profile.gallopCycleMs / 1000;
    // Iconic 1-2-3 Gallop Pattern (400ms for Abigay & Anninne-Amelia, 300ms for Abigail AA)
    const offsets = [0, cycleSec * 0.33, cycleSec * 0.66];
    const pitches = [1.0, 1.16, 0.88];
    const velocities = [0.95, 1.12, 0.85];
    const durations = [0.095, 0.088, 0.115];

    offsets.forEach((offset, idx) => {
      this.triggerYamahaFMStrike(ctx, now + offset, profile, {
        pitchMult: pitches[idx],
        duration: durations[idx],
        velocity: velocities[idx],
        surfaceType,
        hasReverb,
        fmBrightness: idx === 1 ? 1.25 : 1.0,
      });
    });
  }

  playPoodleCanter(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 1.0);
      return;
    }

    const now = ctx.currentTime;
    // Graceful 3-beat rolling Yamaha FM-X canter
    const offsets = [0, 0.145, 0.30];
    const pitches = [0.94, 1.08, 0.86];
    const velocities = [0.82, 0.95, 0.78];

    offsets.forEach((offset, idx) => {
      this.triggerYamahaFMStrike(ctx, now + offset, profile, {
        pitchMult: pitches[idx],
        duration: 0.11,
        velocity: velocities[idx],
        surfaceType,
        hasReverb,
        fmBrightness: 0.95,
      });
    });
  }

  playPoodleTrot(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 0.9);
      return;
    }

    const now = ctx.currentTime;
    // Crisp diagonal 2-beat Yamaha FM-X trot
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 1.06,
      duration: 0.095,
      velocity: 0.88,
      surfaceType,
      hasReverb,
      fmBrightness: 1.05,
    });
    this.triggerYamahaFMStrike(ctx, now + 0.175, profile, {
      pitchMult: 0.92,
      duration: 0.10,
      velocity: 0.80,
      surfaceType,
      hasReverb,
      fmBrightness: 0.92,
    });
  }

  playPoodleWalk(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 0.85);
      return;
    }

    const now = ctx.currentTime;
    // Nyhabinghi-inspired steady ceremonial walk cadence
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 0.96,
      duration: 0.125,
      velocity: 0.84,
      surfaceType,
      hasReverb,
      fmBrightness: 0.85,
    });
    this.triggerYamahaFMStrike(ctx, now + 0.19, profile, {
      pitchMult: 1.08,
      duration: 0.11,
      velocity: 0.72,
      surfaceType,
      hasReverb,
      fmBrightness: 0.95,
    });
  }

  playPoodleSlowWalk(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 0.7);
      return;
    }

    const now = ctx.currentTime;
    // Nyhabinghi Heartbeat Slow Walk (Fundeh + Repeater pulse)
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 0.82,
      duration: 0.15,
      velocity: 0.78,
      surfaceType,
      hasReverb,
      fmBrightness: 0.72,
    });
    this.triggerYamahaFMStrike(ctx, now + 0.24, profile, {
      pitchMult: 0.92,
      duration: 0.135,
      velocity: 0.66,
      surfaceType,
      hasReverb,
      fmBrightness: 0.78,
    });
  }

  playPoodleVerySlowWalk(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 0.55);
      return;
    }

    const now = ctx.currentTime;
    // Deep meditative Nyhabinghi Very Slow Walk step
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 0.74,
      duration: 0.18,
      velocity: 0.70,
      surfaceType,
      hasReverb,
      fmBrightness: 0.62,
    });
  }

  playPoodleScoot(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 0.75);
      return;
    }

    const now = ctx.currentTime;
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 1.24,
      duration: 0.11,
      velocity: 0.76,
      surfaceType,
      hasReverb,
      pitchEndRatio: 0.78,
      fmBrightness: 1.05,
    });
  }

  playPoodleThump(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      this.playBabylonianChaoticStep(ctx, surfaceType, hasReverb, 1.0);
      return;
    }

    const now = ctx.currentTime;
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 0.62,
      duration: 0.16,
      velocity: 0.96,
      surfaceType,
      hasReverb,
      pitchEndRatio: 0.42,
      fmBrightness: 0.65,
    });
  }

  // ==================== JUMP & VOCAL FM-X SYNTHESIS ====================

  playJumpSound(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      // Strictly exclude Olga-Olivia from crafted/standardized jump architecture
      return;
    }

    const now = ctx.currentTime;
    // Ascending Yamaha FM-X spring sweep + takeoff strike
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 0.92,
      duration: 0.10,
      velocity: 0.85,
      surfaceType,
      hasReverb,
      fmBrightness: 0.95,
    });

    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const outGain = ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(profile.baseFreq * 1.15, now + 0.02);
    carrier.frequency.exponentialRampToValueAtTime(profile.baseFreq * 2.65, now + 0.24);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(profile.baseFreq * profile.mod1Ratio, now + 0.02);
    mod.frequency.exponentialRampToValueAtTime(profile.baseFreq * profile.mod1Ratio * 2.1, now + 0.24);

    modGain.gain.setValueAtTime(profile.mod1Index * 0.9, now + 0.02);
    modGain.gain.exponentialRampToValueAtTime(8, now + 0.24);

    outGain.gain.setValueAtTime(0.0001, now + 0.02);
    outGain.gain.linearRampToValueAtTime(0.28, now + 0.045);
    outGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(outGain);
    this.sfxConnector(outGain, hasReverb);

    carrier.start(now + 0.02);
    mod.start(now + 0.02);
    carrier.stop(now + 0.27);
    mod.stop(now + 0.27);
  }

  playRunningJumpSound(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      // Strictly exclude Olga-Olivia from crafted/standardized running jump architecture
      return;
    }

    const now = ctx.currentTime;
    // Double-propulsion takeoff + soaring Yamaha FM-X dual-harmonic arc
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 1.0,
      duration: 0.085,
      velocity: 0.90,
      surfaceType,
      hasReverb,
      fmBrightness: 1.15,
    });
    this.triggerYamahaFMStrike(ctx, now + 0.065, profile, {
      pitchMult: 1.25,
      duration: 0.09,
      velocity: 0.96,
      surfaceType,
      hasReverb,
      fmBrightness: 1.3,
    });

    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const outGain = ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(profile.baseFreq * 1.35, now + 0.06);
    carrier.frequency.exponentialRampToValueAtTime(profile.baseFreq * 3.4, now + 0.34);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(profile.baseFreq * profile.mod2Ratio, now + 0.06);
    mod.frequency.exponentialRampToValueAtTime(profile.baseFreq * profile.mod2Ratio * 2.3, now + 0.34);

    modGain.gain.setValueAtTime(profile.mod1Index * 1.15, now + 0.06);
    modGain.gain.exponentialRampToValueAtTime(10, now + 0.34);

    outGain.gain.setValueAtTime(0.0001, now + 0.06);
    outGain.gain.linearRampToValueAtTime(0.32, now + 0.09);
    outGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(outGain);
    this.sfxConnector(outGain, hasReverb);

    carrier.start(now + 0.06);
    mod.start(now + 0.06);
    carrier.stop(now + 0.37);
    mod.stop(now + 0.37);
  }

  playElegantBark(
    ctx: AudioContext,
    _destination: AudioNode,
    surfaceType: 'hard' | 'soft',
    hasReverb: boolean,
    _area: string,
    _disableInternalEcho: boolean,
    animal: string = 'Abigay Rose Kone'
  ): void {
    const profile = this.resolveCharacterProfile(animal);
    if (!profile) {
      return;
    }

    const now = ctx.currentTime;
    this.triggerYamahaFMStrike(ctx, now, profile, {
      pitchMult: 2.35,
      duration: 0.14,
      velocity: 0.92,
      surfaceType,
      hasReverb,
      pitchEndRatio: 0.72,
      fmBrightness: 1.35,
    });
  }
}

export { AdvancedSynth as CanaryYamahaSynth };
