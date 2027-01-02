// Flooring Building Block — Canonical Flat Module

export interface Carpet {
  id: string;
  name: string;
  color: string;
  pile: 'Low' | 'Medium' | 'High';
}

export const CARPETS: Carpet[] = [
  {
    id: 'plush_carpet_cream',
    name: 'Plush Carpet (Cream)',
    color: '#FFF9C4',
    pile: 'Medium',
  },
];

export interface Hardwood {
  id: string;
  name: string;
  woodType: 'Oak' | 'Maple' | 'Cherry' | 'Walnut';
  finish: 'Polished' | 'Matte';
  color: string;
}

export const HARDWOOD_FLOORS: Hardwood[] = [
  {
    id: 'polished_hardwood_oak',
    name: 'Polished Hardwood (Oak)',
    woodType: 'Oak',
    finish: 'Polished',
    color: '#A1887F',
  },
];

export interface Rug {
  id: string;
  name: string;
  shape: 'Rectangle' | 'Round' | 'Oval';
  color: string;
  pattern?: string;
}

export const RUGS: Rug[] = [
  {
    id: 'garden_rug_pink',
    name: 'Garden Rug (Pink)',
    shape: 'Round',
    color: '#F8BBD0',
    pattern: 'White Roses',
  },
  {
    id: 'central_rug_green',
    name: 'Central Rug (Forest Green)',
    shape: 'Round',
    color: '#228B22',
    pattern: 'Daisy Border',
  },
];

export interface FlooringTile {
  id: string;
  name: string;
  color: string;
  size: number; // inches
  material: 'Ceramic' | 'Porcelain' | 'Marble';
}

export type Tile = FlooringTile;

export const CERAMIC_TILES: FlooringTile[] = [
  {
    id: 'ceramic_tile_pink',
    name: 'Ceramic Tile (Pink)',
    color: '#FCE4EC',
    size: 24,
    material: 'Ceramic',
  },
  {
    id: 'ceramic_tile_white',
    name: 'Ceramic Tile (White)',
    color: '#FFFFFF',
    size: 24,
    material: 'Ceramic',
  },
  {
    id: 'ceramic_tile_gold_line',
    name: 'Ceramic Tile (Gold Line)',
    color: '#FFFDE7',
    size: 24,
    material: 'Ceramic',
  },
];

export const TILES: FlooringTile[] = [...CERAMIC_TILES];

export const CRAFTED_FLOORING_METRICS = {
  tileSpacing: 0.2,
  materialDensity: 2400, // kg/m3 for marble
  finishes: ['Polished', 'Matte', 'Textured'],
};

export const CraftedFlooring = {
  getMetrics: () => CRAFTED_FLOORING_METRICS,
  getFinish: (index: number = 0) => {
    return CRAFTED_FLOORING_METRICS.finishes[index] || CRAFTED_FLOORING_METRICS.finishes[0];
  },
};

export const FLOORING_REGISTRY = {
  tiles: TILES,
  carpets: CARPETS,
  hardwood: HARDWOOD_FLOORS,
  rugs: RUGS,
  craftedMetrics: CRAFTED_FLOORING_METRICS,
};

export default FLOORING_REGISTRY;
