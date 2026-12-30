import React from 'react';
import { GameState } from '../../../Engine/Core/Types';
import { AREA_DIMENSIONS } from '../../../Engine/Core/Constants';
import { CourseGraphEngine } from '../../../Engine/Computer_Science/Course_Graph';

export interface Coin {
  id: string;
  x: number;
  y: number;
  area: string;
  collected: boolean;
  isCollected: boolean;
  value: number;
}

export const generateCoins = (area: string, height: number): Coin[] => {
  const coins: Coin[] = [];
  
  if (area === 'PinkHouseTeaRoom') {
    // Manually placed coins for the tea room as requested
    const trCoins = [
      { x: 50, y: 50 }, { x: 350, y: 50 },
      { x: 50, y: 350 }, { x: 350, y: 350 },
      { x: 200, y: 50 }, { x: 200, y: 350 }
    ];
    trCoins.forEach((pos, i) => {
      coins.push({
        id: `coin-tr-${i}`,
        x: pos.x,
        y: pos.y,
        area: area,
        collected: false,
        isCollected: false,
        value: 10
      });
    });
    return coins;
  }

  const dimsWidth = AREA_DIMENSIONS[area]?.width ?? 400;
  const isSpline = CourseGraphEngine.hasDistanceSpine(area);
  const trackLen = isSpline ? (CourseGraphEngine.getTrackLengthFeet(area) ?? height) : height;
  const count = 10; // 10 coins per course segment

  if (isSpline) {
    const laneOffsets = [-5, 0, 5];
    for (let i = 0; i < count; i++) {
      const s = Math.max(50, ((i + 0.5) / count) * Math.max(200, trackLen - 100));
      const laneIdx = laneOffsets[i % laneOffsets.length];
      const pose = CourseGraphEngine.evaluatePointAtArcLength(area, s, (laneIdx / 5) as -1 | 0 | 1);
      coins.push({
        id: `coin-${area}-${i}`,
        x: pose.x,
        y: pose.y,
        area,
        collected: false,
        isCollected: false,
        value: 1,
      });
    }
    return coins;
  }

  const marginX = dimsWidth < 100 ? Math.max(2, dimsWidth * 0.1) : 50;
  const spanX = Math.max(4, dimsWidth - marginX * 2);
  const marginY = trackLen < 100 ? Math.max(2, trackLen * 0.1) : 50;
  const spanY = Math.max(4, trackLen - marginY * 2);

  for (let i = 0; i < count; i++) {
    coins.push({
      id: `coin-${area}-${i}`,
      x: marginX + Math.random() * spanX,
      y: marginY + Math.random() * spanY,
      area: area,
      collected: false,
      isCollected: false,
      value: 1
    });
  }
  
  return coins;
};

export const checkCoinCollection = (state: GameState, coins: Coin[]): { collected: boolean, updatedCoins: Coin[], points: number } => {
  let points = 0;
  let collected = false;
  const currentArea = state.area;
  const updatedCoins = coins.map(coin => {
    if (!coin.isCollected && coin.area === currentArea) {
      const dx = state.gridX - coin.x;
      const dy = state.gridY - coin.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 15) { // Collection radius
        collected = true;
        points += coin.value;
        return { ...coin, isCollected: true, collected: true };
      }
    }
    return coin;
  });
  
  return { collected, updatedCoins, points };
};

export const renderCoins = (ctx: CanvasRenderingContext2D, coins: Coin[], scale: number, time: number) => {
  ctx.save();
  coins.forEach(coin => {
    if (!coin.isCollected) {
      const x = coin.x * scale;
      const y = coin.y * scale;
      
      // Spinning gold coin
      const spin = Math.sin(time / 200) * 0.5 + 0.5;
      ctx.fillStyle = '#ffd700'; // Gold
      ctx.strokeStyle = '#daa520'; // Goldenrod
      
      ctx.beginPath();
      ctx.ellipse(x, y, 5 * scale * spin, 5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Gleam
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x - 2 * scale * spin, y - 2 * scale, 1 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.restore();
};

export const GeneralCoins: React.FC<any> = (props) => {
  return (
    <div id="coins-general">
      {props.children}
    </div>
  );
};
