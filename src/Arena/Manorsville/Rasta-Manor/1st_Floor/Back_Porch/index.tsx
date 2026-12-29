/**
 * Rasta-Manor (1st_Floor): Back_Porch
 * Flattened single-file room module (Canary Edition).
 */

// ============================================================================
// Flattened Module: Wall/East/Animations/index.tsx
// ============================================================================

export const EastWallAnimations = {
  transition: 'fade-in',
  effects: ['Climbing vines swaying subtly'],
  duration: 400,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/East/Description/index.tsx
// ============================================================================

export const EastWallDescription = {
  text: 'The East wall includes climbing red roses weaving through the wrought iron trellis.',
  ceilingDetails: 'Tied into the edge of the brick column supports.',
  information: {
    roseVibrancy: 'Flourishing',
    columnWear: 'None',
  },
};

// ============================================================================
// Flattened Module: Wall/East/General/index.tsx
// ============================================================================

export const EastWallGeneral = {
  material: 'Rustic brick column and arches',
  solid: true,
  height: 12,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/East/index.tsx
// ============================================================================

export const EastWall = {
  id: 'Back_Porch_East_Wall',
  name: 'East Wall',
  general: EastWallGeneral,
  description: EastWallDescription,
  animations: EastWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/General/index.tsx
// ============================================================================

export const BackPorchWallGeneral = {
  type: 'Outdoor Porch Walls',
  count: 4,
  railingMaterial: 'Wrought iron and carved mahogany',
};

// ============================================================================
// Flattened Module: Wall/North/Animations/index.tsx
// ============================================================================

export const NorthWallAnimations = {
  transition: 'fade-in',
  effects: ['Wind chimes movement simulation'],
  duration: 400,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/North/Description/index.tsx
// ============================================================================

export const NorthWallDescription = {
  text: 'The North wall of the Back Porch connects directly to the Grand Ballroom through wide glass-paneled double doors.',
  ceilingDetails: 'Rises to support the heavy wooden ceiling beams that overhang the porch.',
  information: {
    doorState: 'open',
    latchSecurity: 'Secure',
  },
};

// ============================================================================
// Flattened Module: Wall/North/General/index.tsx
// ============================================================================

export const NorthWallGeneral = {
  material: 'Polished mahogany doors with solid brass frames',
  solid: true,
  height: 12,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/North/index.tsx
// ============================================================================

export const NorthWall = {
  id: 'Back_Porch_North_Wall',
  name: 'North Wall',
  general: NorthWallGeneral,
  description: NorthWallDescription,
  animations: NorthWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/South/Animations/index.tsx
// ============================================================================

export const SouthWallAnimations = {
  transition: 'fade-in',
  effects: ['Shifting sunlight overlay'],
  duration: 400,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/South/Description/index.tsx
// ============================================================================

export const SouthWallDescription = {
  text: 'The South wall features an elegant protective balustrade overlooking the sprawling rear lawns.',
  ceilingDetails: 'Connected to the outer edge of the overhanging wooden awning.',
  information: {
    railingVarnish: 'Freshly Applied',
    lawnVisibility: 'Clear',
  },
};

// ============================================================================
// Flattened Module: Wall/South/General/index.tsx
// ============================================================================

export const SouthWallGeneral = {
  material: 'Ornate wooden railings',
  solid: false,
  height: 4,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/South/index.tsx
// ============================================================================

export const SouthWall = {
  id: 'Back_Porch_South_Wall',
  name: 'South Wall',
  general: SouthWallGeneral,
  description: SouthWallDescription,
  animations: SouthWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/West/Animations/index.tsx
// ============================================================================

export const WestWallAnimations = {
  transition: 'fade-in',
  effects: ['Flickering stone fire glows'],
  duration: 400,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/West/Description/index.tsx
// ============================================================================

export const WestWallDescription = {
  text: 'The West wall supports a grand stone fireplace with wood storage compartments.',
  ceilingDetails: 'Connected to the outer edge of the overhanging wooden awning.',
  information: {
    fireplaceStatus: 'Warm Ash',
    woodStock: 'Plenty',
  },
};

// ============================================================================
// Flattened Module: Wall/West/General/index.tsx
// ============================================================================

export const WestWallGeneral = {
  material: 'Plaster with embedded stone tiles',
  solid: true,
  height: 12,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/West/index.tsx
// ============================================================================

export const WestWall = {
  id: 'Back_Porch_West_Wall',
  name: 'West Wall',
  general: WestWallGeneral,
  description: WestWallDescription,
  animations: WestWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/index.tsx
// ============================================================================

export const BackPorchWallRegistry = {
  North: NorthWall,
  South: SouthWall,
  East: EastWall,
  West: WestWall,
};

// ============================================================================
// Flattened Module: index.tsx
// ============================================================================

export const BACK_PORCH_CONFIG = {
  name: 'Back Porch',
  description: 'The scenic outdoor relaxation area.',
};

export const BackPorch = {
  ...BACK_PORCH_CONFIG,
  walls: BackPorchWallRegistry
};
