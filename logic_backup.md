# Logic Backup - Poodle Ride Adventure (Canary Edition)

## Core Architecture & Game Logic
1. **Game State Machine**:
   - States: `MENU`, `CUSTOMIZE`, `PLAYING`, `PAUSED`, `GAMEOVER`, `VICTORY`, `SANDBOX`
   - Tracks: Score, Bones Collected, Stars, Health/Shield, Current World, Active Poodle, Active Ride Vehicle.
2. **Physics & Gameplay**:
   - Side-scrolling obstacle avoidance & collection runner.
   - Jump, Double Jump, Hover, Shield Booster mechanics.
   - Dynamic obstacle generation with varying speeds and patterns based on selected World and Canary experimental multipliers.
3. **Canary Experimental Features**:
   - Gravity Modifier (`0.5x` to `2.5x`)
   - Speed Multiplier (`1x` to `4x`)
   - Invincibility Toggle
   - Infinite Booster Toggle
   - Procedural Obstacle Density Slider
4. **Customization**:
   - Poodle Breeds: Poodle Classic, Teacup Fluff, Cyber Poodle, Royal Poodle, Golden Star Poodle.
   - Accessories: Tiara, Pilot Goggles, Bowtie, Magic Wand, Superhero Cape.
   - Vehicles: Cloud Scooter, Star Balloon, Rainbow Skateboard, Rocket Poodle Kart.
5. **Audio & Visuals**:
   - Tailwind CSS styled UI with whimsical pastel and neon dark themes.
   - Web Audio API procedural chime & sound effects generator (no external audio assets needed).
