import { getClassicVisualPalette } from './ClassicVisualPalettes';
import { ABIGAY_FUR_RANDOM as FUR_RANDOM_VALUES } from '../../Abigay_Rose_Kone/Animations/2-D';
import { drawRiderLegs, drawRiderHands } from '../../../Riders/Fairy-Rider/Animations/2-D';
import { getRiderPOVSpec } from '../../../Riders/Index';

/**
 * 3rd-Person Rider View renderer for all Classic Poodles
 * (Classic White Poodle, Classic Blue Poodle, Classic Brown Female Poodle, Classic Lavender Poodle).
 */
export function drawClassicPoodleRiderView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  isGraspingCollar: boolean,
  time: number,
  ridingAnimal: string,
  isUmbrellaEquipped: boolean = false,
  isUmbrellaOpen: boolean = false,
  isPetting: boolean = false,
  lastPetTime: number = 0,
  characterName: string = 'Fairy-Rider'
) {
  const palette = getClassicVisualPalette(ridingAnimal);
  if (!palette) return;

  const riderSpec = getRiderPOVSpec(characterName);
  const centerX = width / 2;
  const bottomY = height - 50;

  ctx.save();

  if (isUmbrellaEquipped) {
    const umbrellaY = bottomY - 380 + (isLeaning ? 50 : 0);
    const umbrellaX = centerX - 40;
    ctx.strokeStyle = '#c0c0c0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(umbrellaX, umbrellaY);
    ctx.lineTo(umbrellaX, umbrellaY - 150);
    ctx.stroke();

    if (isUmbrellaOpen) {
      const umbrellaGrad = ctx.createLinearGradient(umbrellaX - 100, umbrellaY - 150, umbrellaX + 100, umbrellaY - 150);
      umbrellaGrad.addColorStop(0, palette.headCenter);
      umbrellaGrad.addColorStop(0.5, palette.tiaraMid);
      umbrellaGrad.addColorStop(1, palette.headCenter);
      ctx.fillStyle = umbrellaGrad;
      ctx.beginPath();
      ctx.ellipse(umbrellaX, umbrellaY - 150, 100, 40, 0, Math.PI, 0);
      ctx.fill();
    }
  }

  const gallopTime = (time * 1000) % 400;
  const gallopBounce = Math.sin((gallopTime / 400) * Math.PI) * 5;
  const poodleYOffset = gallopBounce;
  const leanOffset = (isLeaning ? 40 : 0) + gallopBounce;

  const bodyGrad = ctx.createRadialGradient(centerX - 30, bottomY - 150 + poodleYOffset, 20, centerX, bottomY - 100 + poodleYOffset, 150);
  bodyGrad.addColorStop(0, palette.bodyCore);
  bodyGrad.addColorStop(0.7, palette.neckCenter);
  bodyGrad.addColorStop(1, palette.bodyEdge);
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + poodleYOffset, 105, 85, 0, 0, Math.PI * 2);
  ctx.fill();

  const tailX = centerX;
  const tailY = bottomY - 40 + poodleYOffset;
  const tailWag = Math.sin(time * 5) * 14;
  ctx.strokeStyle = palette.neckEdge;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.quadraticCurveTo(tailX + tailWag * 0.5, tailY - 28, tailX + tailWag, tailY - 58);
  ctx.stroke();

  const pomGrad = ctx.createRadialGradient(tailX + tailWag - 3, tailY - 63, 4, tailX + tailWag, tailY - 60, 22);
  pomGrad.addColorStop(0, palette.bodyCore);
  pomGrad.addColorStop(1, palette.bodyEdge);
  ctx.fillStyle = pomGrad;
  ctx.beginPath();
  ctx.arc(tailX + tailWag, tailY - 60, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = `rgba(${palette.shimmerRgb}, 0.55)`;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 45; i++) {
    const { angle, r } = FUR_RANDOM_VALUES[i % 100];
    ctx.beginPath();
    ctx.moveTo(centerX + Math.cos(angle) * r, bottomY - 100 + poodleYOffset + Math.sin(angle) * r);
    ctx.lineTo(centerX + Math.cos(angle) * (r + 14), bottomY - 100 + poodleYOffset + Math.sin(angle) * (r + 14));
    ctx.stroke();
  }

  const neckGrad = ctx.createLinearGradient(centerX - 38, bottomY - 240 + poodleYOffset, centerX + 38, bottomY - 240 + poodleYOffset);
  neckGrad.addColorStop(0, palette.neckEdge);
  neckGrad.addColorStop(0.5, palette.neckCenter);
  neckGrad.addColorStop(1, palette.neckEdge);
  ctx.fillStyle = neckGrad;
  ctx.fillRect(centerX - 38, bottomY - 240 + poodleYOffset, 76, 110);

  const headY = bottomY - 295 + poodleYOffset;
  const headGrad = ctx.createRadialGradient(centerX - 20, headY - 20, 10, centerX, headY, 85);
  headGrad.addColorStop(0, palette.headCenter);
  headGrad.addColorStop(1, palette.headEdge);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(centerX, headY, 76, 0, Math.PI * 2);
  ctx.fill();

  const earSway = Math.sin(time * 2) * 0.05;
  const earGradL = ctx.createRadialGradient(centerX - 70, headY + 25, 5, centerX - 70, headY + 25, 65);
  earGradL.addColorStop(0, palette.earCenter);
  earGradL.addColorStop(1, palette.earEdge);
  ctx.fillStyle = earGradL;
  ctx.beginPath();
  ctx.ellipse(centerX - 70, headY + 25, 33, 66, Math.PI / 12 + earSway, 0, Math.PI * 2);
  ctx.fill();

  const earGradR = ctx.createRadialGradient(centerX + 70, headY + 25, 5, centerX + 70, headY + 25, 65);
  earGradR.addColorStop(0, palette.earCenter);
  earGradR.addColorStop(1, palette.earEdge);
  ctx.fillStyle = earGradR;
  ctx.beginPath();
  ctx.ellipse(centerX + 70, headY + 25, 33, 66, -Math.PI / 12 - earSway, 0, Math.PI * 2);
  ctx.fill();

  // Tiara
  const tiaraY = headY - 62;
  const tiaraGrad = ctx.createLinearGradient(centerX - 42, tiaraY, centerX + 42, tiaraY);
  tiaraGrad.addColorStop(0, palette.tiaraEdge);
  tiaraGrad.addColorStop(0.5, palette.tiaraMid);
  tiaraGrad.addColorStop(1, palette.tiaraEdge);
  ctx.fillStyle = tiaraGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - 42, tiaraY);
  ctx.lineTo(centerX, tiaraY - 40);
  ctx.lineTo(centerX + 42, tiaraY);
  ctx.closePath();
  ctx.fill();

  const gemGrad = ctx.createRadialGradient(centerX, tiaraY - 22, 1, centerX, tiaraY - 22, 7);
  gemGrad.addColorStop(0, palette.gemCenter);
  gemGrad.addColorStop(1, palette.gemEdge);
  ctx.fillStyle = gemGrad;
  ctx.beginPath();
  ctx.arc(centerX, tiaraY - 22, 6, 0, Math.PI * 2);
  ctx.fill();

  // Collar
  const collarY = bottomY - 195 + poodleYOffset;
  const collarGrad = ctx.createLinearGradient(centerX - 40, collarY, centerX - 40, collarY + 20);
  collarGrad.addColorStop(0, palette.collarEdge);
  collarGrad.addColorStop(0.5, palette.collarMid);
  collarGrad.addColorStop(1, palette.collarEdge);
  ctx.fillStyle = collarGrad;
  ctx.fillRect(centerX - 40, collarY, 80, 20);

  // Rider Silhouette / Legs & Hands using active rider palette
  if (riderSpec.id === 'fairy-rider') {
    drawRiderLegs(ctx, centerX, bottomY, leanOffset);
    if (isGraspingCollar) drawRiderHands(ctx, centerX, bottomY, leanOffset);
  } else {
    const legGrad = ctx.createLinearGradient(centerX - 80, bottomY - 140 + leanOffset, centerX - 20, bottomY - 20 + leanOffset);
    legGrad.addColorStop(0, riderSpec.outfitBaseColor || '#ffffff');
    legGrad.addColorStop(1, riderSpec.sleevesShadow || '#d0d0d0');
    ctx.fillStyle = legGrad;
    ctx.beginPath();
    ctx.ellipse(centerX - 50, bottomY - 80 + leanOffset, 28, 56, Math.PI / 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 50, bottomY - 80 + leanOffset, 28, 56, -Math.PI / 8, 0, Math.PI * 2);
    ctx.fill();

    if (isGraspingCollar) {
      const handGrad = ctx.createRadialGradient(centerX - 85, bottomY - 135 + leanOffset, 5, centerX - 80, bottomY - 130 + leanOffset, 22);
      handGrad.addColorStop(0, riderSpec.handsSkinColor || '#3b2219');
      handGrad.addColorStop(1, riderSpec.handsSkinShadow || '#2a1811');
      ctx.fillStyle = handGrad;
      ctx.beginPath();
      ctx.arc(centerX - 80, bottomY - 130 + leanOffset, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + 80, bottomY - 130 + leanOffset, 21, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Petting stroke indicator
  if (isPetting) {
    const elapsed = Math.max(0, time - lastPetTime / 1000);
    const p = Math.min(elapsed / 0.7, 1);
    const strokeY = headY - 40 + p * 120;
    ctx.fillStyle = riderSpec.handsSkinColor || '#3b2219';
    ctx.beginPath();
    ctx.arc(centerX - 30, strokeY, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
