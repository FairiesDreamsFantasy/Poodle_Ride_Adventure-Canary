export interface RegisteredPoodle {
  id: string;
  name: string;
  description: string;
  category: 'Crafted' | 'Classic';
  color: string;
  supportsBarkToggle?: boolean;
  barkTypes?: string[];
  isSpecial?: boolean;
  requiredArea?: string[];
}

export const POODLES: RegisteredPoodle[] = [
  {
    id: 'abigay_rose_kone',
    name: 'Abigay Rose Kone',
    description: 'The majestic massive white poodle with a warm and dry nose. Sized at 6 feet tall at the shoulder, reaching a total height of 10 feet. Opposes Babylon and runs on the rhythmic 400ms gallop powerhouse.',
    category: 'Crafted',
    color: '#FFD1DC', // Pastel Pink / White
    supportsBarkToggle: true,
    barkTypes: ['Classic', 'Generic', 'BOW'],
  },
  {
    id: 'anninne_amelia_rose_julisus',
    name: 'Anninne-Amelia Rose Julisus',
    description: 'Specialized shiny tan skin tone, horizontal diamond charm, rounded paws with dark red-orange pads, and long thick wavy hair. Stands with majestic head stability and 45-degree tail stance.',
    category: 'Crafted',
    color: '#D2B48C', // Tan
    supportsBarkToggle: true,
    barkTypes: ['Classic', 'Generic', 'BOW'],
  },
  {
    id: 'dymond_daisy_qin_reynolds',
    name: 'Dymond Daisy Qin-Reynolds',
    description: 'Elegant poodle with a warm tone bark and standard head stability. Perfect for the Poodle Story Book course environments.',
    category: 'Crafted',
    color: '#E0B0FF', // Mauve/Lavender
    supportsBarkToggle: true,
    barkTypes: ['Classic', 'Generic', 'BOW'],
  },
  {
    id: 'abigail_marigold_kenyatta',
    name: 'Abigail Marigold Kenyatta',
    description: 'Beautiful shaded cream and marigold coat with a slender head form and warm, dry nose. Powered by a standardized 300ms gallop rhythm.',
    category: 'Crafted',
    color: '#F5DEB3', // Wheat/Marigold
    supportsBarkToggle: true,
    barkTypes: ['Classic', 'Generic', 'BOW'],
  },
  {
    id: 'white_poodle',
    name: 'Classic White Poodle',
    description: 'The default classic companion poodle. Sized conventionally with standard elegant white coat and pink tiara.',
    category: 'Classic',
    color: '#F8F8FF', // Ghost White
    supportsBarkToggle: false,
    barkTypes: ['Classic_A'],
  },
  {
    id: 'brown_female_poodle',
    name: 'Brown Female Poodle',
    description: 'Warm chocolate coat classic poodle with golden-amber tiara, matching collar, and rich resonant classic timbre.',
    category: 'Classic',
    color: '#8B4513', // Chocolate Brown
    supportsBarkToggle: false,
    barkTypes: ['Classic_A'],
  },
  {
    id: 'blue_poodle',
    name: 'Blue Poodle',
    description: 'Frost sapphire-blue classic poodle with silver-icy diamond collar, cool crystal tiara, and crisp classic resonance.',
    category: 'Classic',
    color: '#64B5D9', // Frost Blue
    supportsBarkToggle: false,
    barkTypes: ['Classic_A'],
  },
  {
    id: 'lavender_poodle',
    name: 'Lavender Poodle',
    description: 'Pastel amethyst-lavender classic poodle with pearl-violet collar, crystal tiara, and melodic harmonic bark.',
    category: 'Classic',
    color: '#C4B5FD', // Lavender
    supportsBarkToggle: false,
    barkTypes: ['Classic_A'],
  },
  {
    id: 'olga_olivia',
    name: 'Olga-Olivia',
    description: 'A Babylonian companion with chaotic, jerky 2-D movements and unique petting sounds. Expressive and vanity-focused.',
    category: 'Classic',
    color: '#708090', // Slate Grey
    supportsBarkToggle: false,
    barkTypes: ['Classic'],
  }
];
