export interface ClassicVisualPalette {
  id: string;
  bodyCore: string;
  bodyEdge: string;
  neckEdge: string;
  neckCenter: string;
  headCenter: string;
  headEdge: string;
  earCenter: string;
  earEdge: string;
  tiaraEdge: string;
  tiaraMid: string;
  gemCenter: string;
  gemEdge: string;
  noseInner: string;
  noseMid: string;
  noseOuter: string;
  collarEdge: string;
  collarMid: string;
  diamondAccent: string;
  charmCenter: string;
  charmEdge: string;
  shimmerRgb: string;
}

const CLASSIC_WHITE_PALETTE: ClassicVisualPalette = {
  id: 'Classic White Poodle',
  bodyCore: '#ffffff',
  bodyEdge: '#e0e0e0',
  neckEdge: '#e0e0e0',
  neckCenter: '#ffffff',
  headCenter: '#ffffff',
  headEdge: '#f0f0f0',
  earCenter: '#f5f5f5',
  earEdge: '#e6e6e6',
  tiaraEdge: '#c71585',
  tiaraMid: '#ff69b4',
  gemCenter: '#ff69b4',
  gemEdge: '#ff1493',
  noseInner: '#ffc0cb',
  noseMid: '#ffb6c1',
  noseOuter: '#ff69b4',
  collarEdge: '#c71585',
  collarMid: '#ff69b4',
  diamondAccent: '#ffffff',
  charmCenter: '#e0ffff',
  charmEdge: '#afeeee',
  shimmerRgb: '255, 255, 255',
};

const CLASSIC_BROWN_FEMALE_PALETTE: ClassicVisualPalette = {
  id: 'Classic Brown Female Poodle',
  bodyCore: '#a05a2c',
  bodyEdge: '#6d3511',
  neckEdge: '#6d3511',
  neckCenter: '#9c5223',
  headCenter: '#a45d30',
  headEdge: '#7b3c14',
  earCenter: '#72380e',
  earEdge: '#4d2207',
  tiaraEdge: '#d97706',
  tiaraMid: '#fbbf24',
  gemCenter: '#fde68a',
  gemEdge: '#f59e0b',
  noseInner: '#4e2715',
  noseMid: '#3b1e0e',
  noseOuter: '#251107',
  collarEdge: '#b45309',
  collarMid: '#f59e0b',
  diamondAccent: '#fef3c7',
  charmCenter: '#fef08a',
  charmEdge: '#eab308',
  shimmerRgb: '245, 200, 150',
};

const CLASSIC_BLUE_PALETTE: ClassicVisualPalette = {
  id: 'Classic Blue Poodle',
  bodyCore: '#bae6fd',
  bodyEdge: '#64b5d9',
  neckEdge: '#64b5d9',
  neckCenter: '#9ad8f4',
  headCenter: '#cceeff',
  headEdge: '#7cc2e6',
  earCenter: '#68b6dc',
  earEdge: '#4692b8',
  tiaraEdge: '#1d4ed8',
  tiaraMid: '#60a5fa',
  gemCenter: '#f0f9ff',
  gemEdge: '#38bdf8',
  noseInner: '#2a4d9e',
  noseMid: '#1e3a8a',
  noseOuter: '#172554',
  collarEdge: '#64748b',
  collarMid: '#cbd5e1',
  diamondAccent: '#e0f2fe',
  charmCenter: '#e0f2fe',
  charmEdge: '#7dd3fc',
  shimmerRgb: '224, 242, 254',
};

const CLASSIC_LAVENDER_PALETTE: ClassicVisualPalette = {
  id: 'Classic Lavender Poodle',
  bodyCore: '#f5f3ff',
  bodyEdge: '#c4b5fd',
  neckEdge: '#c4b5fd',
  neckCenter: '#ede9fe',
  headCenter: '#f5f3ff',
  headEdge: '#d8cef9',
  earCenter: '#c4b5fd',
  earEdge: '#a78bfa',
  tiaraEdge: '#7e22ce',
  tiaraMid: '#c084fc',
  gemCenter: '#f3e8ff',
  gemEdge: '#9333ea',
  noseInner: '#7e22ce',
  noseMid: '#6b21a8',
  noseOuter: '#4c1d95',
  collarEdge: '#6b21a8',
  collarMid: '#a855f7',
  diamondAccent: '#faf5ff',
  charmCenter: '#f3e8ff',
  charmEdge: '#d8b4fe',
  shimmerRgb: '243, 232, 255',
};

export const CLASSIC_POODLE_PALETTES: Record<string, ClassicVisualPalette> = {
  'Classic White Poodle': CLASSIC_WHITE_PALETTE,
  'White Poodle': CLASSIC_WHITE_PALETTE,
  'Classic Brown Female Poodle': CLASSIC_BROWN_FEMALE_PALETTE,
  'Brown Female Poodle': CLASSIC_BROWN_FEMALE_PALETTE,
  'Classic Blue Poodle': CLASSIC_BLUE_PALETTE,
  'Blue Poodle': CLASSIC_BLUE_PALETTE,
  'Classic Lavender Poodle': CLASSIC_LAVENDER_PALETTE,
  'Lavender Poodle': CLASSIC_LAVENDER_PALETTE,
};

export function getClassicVisualPalette(name: string): ClassicVisualPalette | null {
  return CLASSIC_POODLE_PALETTES[name] || null;
}
