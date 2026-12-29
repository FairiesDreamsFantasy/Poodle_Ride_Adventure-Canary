/**
 * POODLE CORE FEATURES & DESIGN - Dymond Daisy Qin-Reynolds
 * Centralized repository for the Poodle's identity, design, and core capabilities.
 */

export const POODLE_CORE = {
  identity: {
    name: "Dymond Daisy Qin-Reynolds",
    audioName: "Dymond",
    description: "Dymond Daisy Qin-Reynolds is a special course poodle. She is a light-yellow poodle standing 5 feet 5 inches at the shoulder and 7 feet long. She is a specialized masterpiece for the Story Book courses.",
  },
  design: {
    appearance: "Dymond is a light-yellow poodle standing 5 feet 5 inches at the shoulder and 7 feet long. Her girl-like head (excluding ears) is 45 inches wide and 40 inches tall, perched slightly on top of her neck. She has green eyes, warm dark-pink pads under her paws, and a warm dry nose with a mirror shine and no nostrils. Her skin is a peach color with a 10% slight yellowish undertone. Her collar is dynamic in color with a horizontally oriented diamond-shaped charm. She wears a tiara with a heart at its center that glows. Her body is made of two fused spheres. Her legs are thickened and your legs are molded into her fur, creating a fused appearance. Her tail is 38 inches long with a 24-inch diameter ball tip.",
    dimensions: {
      shoulderHeightFeet: 5.416, // 5'5"
      lengthFeet: 7,
      tailLengthInches: 38,
      tailBallDiameterInches: 24,
      headWidthInches: 45, // Excludes ears (precision update)
      headHeightInches: 40 // Excludes ears (precision update)
    }
  },
  mechanics: {
    elegantBark: "Standardized Elegant Bark (Warm tone).",
    headStability: "Head rendering uses poodleYOffset only, ensuring stable and majestic head position.",
  }
};

export const DYMOND_DESCRIPTION = POODLE_CORE.identity.description + " " + POODLE_CORE.design.appearance;
