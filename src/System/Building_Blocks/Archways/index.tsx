// Crafted Archways Building Block — Canonical Flat Module

export interface GreenAndGoldArchwayProps {
  x: number;
  y: number;
  width: number;
  height: number;
  archHeight?: number;
}

export const renderGreenAndGoldArchway = (
  ctx: CanvasRenderingContext2D,
  props: GreenAndGoldArchwayProps
) => {
  const { x, y, width, height, archHeight = 40 } = props;
  ctx.save();

  // Green Base Posts
  ctx.fillStyle = '#0f5132';
  const postW = Math.max(8, width * 0.08);
  ctx.fillRect(x, y + archHeight, postW, height - archHeight);
  ctx.fillRect(x + width - postW, y + archHeight, postW, height - archHeight);

  // Gold Arch Curve
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = postW;
  ctx.beginPath();
  ctx.arc(x + width / 2, y + archHeight, width / 2 - postW / 2, Math.PI, 0);
  ctx.stroke();

  // Ornate Gold Trim on Posts
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(x - 2, y + archHeight - 4, postW + 4, 8);
  ctx.fillRect(x + width - postW - 2, y + archHeight - 4, postW + 4, 8);

  ctx.restore();
};

export const GreenAndGoldArchway = {
  name: 'Green and Gold Archway',
  primaryColor: '#0f5132',
  accentColor: '#ffd700',
  render: renderGreenAndGoldArchway,
};

export interface PinkAndWhiteArchwayProps {
  x: number;
  y: number;
  width: number;
  height: number;
  stripeCount?: number;
}

export const renderPinkAndWhiteArchway = (
  ctx: CanvasRenderingContext2D,
  props: PinkAndWhiteArchwayProps
) => {
  const { x, y, width, height, stripeCount = 10 } = props;
  ctx.save();

  const postW = Math.max(10, width * 0.08);
  const stripeH = height / stripeCount;

  // Left & Right Striped Posts
  for (let i = 0; i < stripeCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#ff69b4' : '#ffffff';
    ctx.fillRect(x, y + i * stripeH, postW, stripeH);
    ctx.fillRect(x + width - postW, y + i * stripeH, postW, stripeH);
  }

  // Header Arch with Concentric Rings
  const centerX = x + width / 2;
  const radius = width / 2 - postW / 2;
  for (let r = 0; r < 5; r++) {
    ctx.strokeStyle = r % 2 === 0 ? '#ff69b4' : '#ffffff';
    ctx.lineWidth = postW / 5;
    ctx.beginPath();
    ctx.arc(centerX, y, radius + r * (postW / 5), Math.PI, 0);
    ctx.stroke();
  }

  ctx.restore();
};

export const PinkAndWhiteArchway = {
  name: 'Pink and White Archway',
  primaryColor: '#ff69b4',
  secondaryColor: '#ffffff',
  render: renderPinkAndWhiteArchway,
};

export const CraftedArchways = {
  GreenAndGoldArchway,
  PinkAndWhiteArchway,
};

export default CraftedArchways;
