/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
/**
 * WHITE FOX ANIMATIONS
 * Preserved verbatim from Poodle Ride Adventure Beta (Characters/Fox/White_Fox/Animations)
 * + AnimalRenderer Rider view & Fairy-Rider POV view.
 */
import { drawRiderLegs } from '@/src/Characters/Riders/Fairy-Rider/Animations/2-D';
import { drawRiderPOV } from '@/src/Characters/Riders/Fairy-Rider/POV';

export function drawFox(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  totalYOffset: number,
  time: number
) {
  // Butterfly Wings
  const wingWave = Math.sin(time * 5) * 0.2;
  const wingGrad = ctx.createRadialGradient(
    centerX,
    bottomY - 150 + totalYOffset,
    20,
    centerX,
    bottomY - 150 + totalYOffset,
    250
  );
  wingGrad.addColorStop(0, '#ff00ff');
  wingGrad.addColorStop(0.5, '#4b0082');
  wingGrad.addColorStop(1, '#0000ff');
  ctx.fillStyle = wingGrad;

  ctx.beginPath();
  ctx.ellipse(
    centerX - 120,
    bottomY - 180 + totalYOffset,
    150,
    220,
    Math.PI / 6 + wingWave,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(
    centerX + 120,
    bottomY - 180 + totalYOffset,
    150,
    220,
    -Math.PI / 6 - wingWave,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // White Body
  ctx.fillStyle = '#fdf5e6';
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 100, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // Peach skin
  ctx.fillStyle = '#ffdab9';
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 240 + totalYOffset, 60, 0, Math.PI * 2);
  ctx.fill();

  // Pinkish red side puffs
  ctx.fillStyle = '#ff4d4d';
  ctx.beginPath();
  ctx.arc(centerX - 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.arc(centerX + 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  const noseGrad = ctx.createRadialGradient(
    centerX - 2,
    bottomY - 212 + totalYOffset,
    2,
    centerX,
    bottomY - 210 + totalYOffset,
    12
  );
  noseGrad.addColorStop(0, '#ffc0cb');
  noseGrad.addColorStop(1, '#ff69b4');
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 210 + totalYOffset, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 250 + totalYOffset, 12, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 250 + totalYOffset, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'blue';
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 250 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 250 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawGenericRider(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  totalYOffset: number
) {
  const riderY = bottomY - 180 + totalYOffset;
  const riderWidth = 70;
  const riderHeight = 90;

  // Blue onesie
  const grad = ctx.createLinearGradient(centerX - 35, riderY, centerX + 35, riderY);
  grad.addColorStop(0, '#00008b');
  grad.addColorStop(0.5, '#0000ff');
  grad.addColorStop(1, '#00008b');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(centerX, riderY, riderWidth / 2, riderHeight / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#3b2219';
  ctx.beginPath();
  ctx.arc(centerX, riderY - 55, 20, 0, Math.PI * 2);
  ctx.fill();

  // Legs (fused into animal)
  drawRiderLegs(ctx, centerX, bottomY + 20, totalYOffset);
}

export function drawWhiteFoxRiderView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  time: number
) {
  const centerX = width / 2;
  const bottomY = height - 50;

  ctx.save();
  const bounce = Math.sin(time * 4) * 4;
  const totalYOffset = (isLeaning ? 40 : 0) + bounce;

  drawFox(ctx, centerX, bottomY, totalYOffset, time);
  drawGenericRider(ctx, centerX, bottomY, totalYOffset);
  ctx.restore();
}

export function drawWhiteFoxPOV(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isJumping: boolean,
  isLeaning: boolean,
  time: number,
  isPetting: boolean = false,
  lastPetTime: number = 0
) {
  ctx.save();
  const centerX = width / 2;
  const centerY = height - 100 + (isJumping ? -50 : 0) + (isLeaning ? 50 : 0);
  const foxYOffset = (isJumping ? -50 : 0) + Math.sin(time * 4) * 3;
  const headScale = isLeaning ? 1.1 : 1.0;
  const headOffset = isLeaning ? 20 : 0;

  // Large butterfly wings spreading behind the rider
  const wingWave = Math.sin(time * 5) * 0.18;
  const wingGrad = ctx.createRadialGradient(
    centerX,
    centerY + 10 + foxYOffset,
    20,
    centerX,
    centerY + 10 + foxYOffset,
    280
  );
  wingGrad.addColorStop(0, '#ff00ff');
  wingGrad.addColorStop(0.5, '#4b0082');
  wingGrad.addColorStop(1, '#0000ff');
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.ellipse(centerX - 180, centerY + 30 + foxYOffset, 150, 210, Math.PI / 6 + wingWave, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(centerX + 180, centerY + 30 + foxYOffset, 150, 210, -Math.PI / 6 - wingWave, 0, Math.PI * 2);
  ctx.fill();

  // White Fox body sphere
  ctx.fillStyle = '#fdf5e6';
  ctx.beginPath();
  ctx.ellipse(centerX, centerY + 50 + foxYOffset, 100, 75, 0, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = '#fdf5e6';
  ctx.fillRect(centerX - 34 * headScale, centerY - 155 + headOffset + foxYOffset, 68 * headScale, 105 * headScale);

  // Peach skin girl-like head (collarless)
  const headY = centerY - 200 + headOffset + foxYOffset;
  ctx.fillStyle = '#ffdab9';
  ctx.beginPath();
  ctx.arc(centerX, headY, 72 * headScale, 0, Math.PI * 2);
  ctx.fill();

  // Pinkish red 24-inch side puffs
  ctx.fillStyle = '#ff4d4d';
  ctx.beginPath();
  ctx.arc(centerX - 84 * headScale, headY, 42 * headScale, 0, Math.PI * 2);
  ctx.arc(centerX + 84 * headScale, headY, 42 * headScale, 0, Math.PI * 2);
  ctx.fill();

  // Blue eyes with circular pupils
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(centerX - 28 * headScale, headY - 12 * headScale, 14 * headScale, 0, Math.PI * 2);
  ctx.arc(centerX + 28 * headScale, headY - 12 * headScale, 14 * headScale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'blue';
  ctx.beginPath();
  ctx.arc(centerX - 28 * headScale, headY - 12 * headScale, 7 * headScale, 0, Math.PI * 2);
  ctx.arc(centerX + 28 * headScale, headY - 12 * headScale, 7 * headScale, 0, Math.PI * 2);
  ctx.fill();

  // Shiny pink warm nose without nostrils
  const noseY = headY + 28 * headScale;
  const noseGrad = ctx.createRadialGradient(
    centerX - 2 * headScale,
    noseY - 2 * headScale,
    2 * headScale,
    centerX,
    noseY,
    14 * headScale
  );
  noseGrad.addColorStop(0, '#ffc0cb');
  noseGrad.addColorStop(1, '#ff69b4');
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, noseY, 14 * headScale, 9 * headScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fairy-Rider POV hands (White Fox never has a collar grasped)
  drawRiderPOV(ctx, centerX, centerY, false, isPetting, lastPetTime, time, 'White Fox');

  ctx.restore();
}
