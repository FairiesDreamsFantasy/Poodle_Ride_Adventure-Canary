// Crafted Rainbow Sliding Doors Building Block
// Dimensions: Exactly 20 feet wide by 20 feet tall (2 bi-parting panels, 10ft x 20ft each)
// Aesthetics: 7-Color Rainbow Glass (globalAlpha = 0.6) with Magenta Frame (#ff00ff)
// Interaction: Proximity-based opening/closing (smooth glide into wall pockets)
// Sound: Real-world smooth sliding glide calibrated 25% higher than elegant bark

import { playSteelGlassDoorOpen, playSteelGlassDoorClose } from '../../../../Sound/SFX/Alphabetical/D/Door/Sliding_Door';

export const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export interface RainbowSlidingDoorProps {
  x: number;
  y: number;
  width: number;
  height: number;
  openProgress: number; // 0 = closed, 1 = fully open in wall
  frameColor?: string;
  glassColor?: string;
  alpha?: number;
}

export const renderRainbowSlidingDoors = (
  ctx: CanvasRenderingContext2D,
  props: RainbowSlidingDoorProps
) => {
  const { x, y, width, height, openProgress, frameColor = '#ff00ff', glassColor, alpha = 0.6 } = props;
  const panelWidth = width / 2;
  const leftOffset = -panelWidth * openProgress;
  const rightOffset = panelWidth * openProgress;
  const doorOpacity = Math.max(0, 1 - openProgress * 0.9);

  // 1. Surrounding Magenta Frame (Stationary Archway / Doorway Header and Jambs)
  ctx.save();
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = Math.max(4, width * 0.02);
  ctx.strokeRect(x, y, width, height);

  // 2. Open Tunnel / Passage backdrop behind glass
  ctx.fillStyle = '#000000';
  ctx.fillRect(x, y, width, height);

  if (doorOpacity > 0.02) {
    ctx.globalAlpha = alpha * doorOpacity;

    // LEFT PANEL (10 feet wide, slides left into wall)
    const leftPanelX = x + leftOffset;
    if (glassColor) {
      ctx.fillStyle = glassColor;
    } else {
      const leftGrad = ctx.createLinearGradient(leftPanelX, y, leftPanelX + panelWidth, y + height);
      RAINBOW_COLORS.forEach((c, idx) => {
        leftGrad.addColorStop(idx / (RAINBOW_COLORS.length - 1), c);
      });
      ctx.fillStyle = leftGrad;
    }
    ctx.fillRect(leftPanelX, y, panelWidth, height);

    // Left Panel Border & Handle
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(leftPanelX, y, panelWidth, height);
    // Vertical steel center grip
    ctx.fillStyle = frameColor;
    ctx.fillRect(leftPanelX + panelWidth - 6, y + height * 0.4, 4, height * 0.2);

    // RIGHT PANEL (10 feet wide, slides right into wall)
    const rightPanelX = x + panelWidth + rightOffset;
    if (glassColor) {
      ctx.fillStyle = glassColor;
    } else {
      const rightGrad = ctx.createLinearGradient(rightPanelX, y, rightPanelX + panelWidth, y + height);
      RAINBOW_COLORS.forEach((c, idx) => {
        rightGrad.addColorStop(idx / (RAINBOW_COLORS.length - 1), c);
      });
      ctx.fillStyle = rightGrad;
    }
    ctx.fillRect(rightPanelX, y, panelWidth, height);

    // Right Panel Border & Handle
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(rightPanelX, y, panelWidth, height);
    // Vertical steel center grip
    ctx.fillStyle = frameColor;
    ctx.fillRect(rightPanelX + 2, y + height * 0.4, 4, height * 0.2);
  }

  ctx.restore();
};

export const RainbowSlidingDoors = {
  totalWidthFeet: 20,
  heightFeet: 20,
  panelWidthFeet: 10,
  frameColor: '#ff00ff',
  glassColors: RAINBOW_COLORS,
  render: renderRainbowSlidingDoors,
  playOpenSound: playSteelGlassDoorOpen,
  playCloseSound: playSteelGlassDoorClose,
};

export default RainbowSlidingDoors;
