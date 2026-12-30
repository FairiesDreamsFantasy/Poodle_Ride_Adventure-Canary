/**
 * Carpet Acoustics Synthesizer Helpers
 * Synthesizes soft damped thump and muted weave brush for carpeted interiors.
 */

export function playCarpetStep(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  startTime: number,
  volume: number = 0.22,
  freq: number = 55,
  hasReverb: boolean = false,
  duration: number = 0.09
): void {
  const safeDur = Math.max(0.05, duration);
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(28, freq * 0.55), startTime + safeDur);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(360, startTime);
  filter.Q.setValueAtTime(0.8, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur);

  osc.connect(filter);
  filter.connect(gain);
  sfxConnector(gain, hasReverb);

  osc.start(startTime);
  osc.stop(startTime + safeDur + 0.01);
}

export function playCarpetSlide(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  startTime: number,
  volume: number = 0.16,
  hasReverb: boolean = false,
  duration: number = 0.16
): void {
  const safeDur = Math.max(0.08, duration);
  const bufferSize = Math.floor(ctx.sampleRate * safeDur);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(650, startTime);
  bp.frequency.exponentialRampToValueAtTime(320, startTime + safeDur);
  bp.Q.setValueAtTime(1.2, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur);

  noise.connect(bp);
  bp.connect(gain);
  sfxConnector(gain, hasReverb);

  noise.start(startTime);
  noise.stop(startTime + safeDur + 0.01);
}
