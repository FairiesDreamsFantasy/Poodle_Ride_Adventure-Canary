# Poodle Ride Adventure — Canary Edition (v1.0) Logic Backup

## Core Characters & Mounts
- **Riders (7 Canonical Characters)**: Fairy-Rider (`src/Characters/Riders/Fairy-Rider`), Foxes, and companion riders selectable via `RiderSelectionScreen`.
- **Crafted Poodles**: Abigay Rose Kone (400ms 1-2-3 gallop, warm dry nose, locked head stability), Anninne-Amelia Rose Julisus (400ms gallop, 45° tail stance), Dymond Daisy Qin-Reynolds (peach skin w/ 10% yellow undertone, warm bark), Abigail Marigold Kenyatta (300ms 1-2-3 gallop).
- **Classic Poodles**: 3 restored classic poodle mounts selectable via `InitialMountSelectionScreen` and `PoodleSelectionMenu` using authentic `'Classic_A'` / `'Classic'` bark routing.
- **Isolated Non-Standardized**: Olga-Olivia & Priscilla remain strictly separated from crafted/classic gallop, bark, and jump architectures.

## Navigation, World 1 & Selector House Routing
- **Level 0 Start**: Rasta-Manor (`Foyer`, 19.5ft Sky Ramp, Lobby Elevator, Dishwasher Room, Rugged Play Field) leads to exterior Manor Paths, Adventure House, Adventure Garden, and `SelectorHouse`.
- **SelectorHouse Gates**:
  - **East Gate** (`resolveSelectorHouseExit('East')`) -> World 1, Level 1 (`Rainbow_Crystal_Pathway`, 9,000ft 3-lane spline).
  - **North Gate** (`resolveSelectorHouseExit('North')`) -> `PortalTunnel` -> Story Book / Wanda's Warp House.
  - **West Gate 1** -> Return to `Foyer` (`Rasta-Manor`).
  - **West Gate 2** -> `AIGeneratedLevel` (when AI key configured).
- **World 1 Progression (Levels 1–24)**:
  - Fantasy Arenas: Level 1 `Rainbow_Crystal_Pathway` (path-based), Level 2 `Fairy_Blossom_Castle_Courtyard` (exploratory), Level 3 `Starlight_Ribbon_Causeway` (path-based), Level 4 `Emerald_Lantern_Garden` (exploratory), Level 5 `Do_You_Remember_This` (15,000ft 8-cardinal spline), Levels 6–24 alternating exploratory and path-based courses.
  - **Zero Pseudoscientific Walls**: Distance-spine & track segments (`CourseGraphEngine.hasDistanceSpine` / `isTrackSegment`) bypass rectangular boundary clamping and `WALL_CLEARANCE_FEET`, triggering seamless Goal/Start gate transitions via `pathDistanceFeet` and portal gates.

## Controls & Unified Cruise Control
- **Keyboard Layouts**: `Standard`, `Cedella` (Numpad emulated joystick + non-snapping rotation), and `Arden Denis` (WASD + arrows).
- **Cruise Control (`-100%` to `+100%` in 5% increments)**:
  - `Standard` & `Cedella`: `[` decreases speed by 5%, `]` increases speed by 5%, `\` stops (`0%`).
  - `Arden Denis`: `I` increases speed by 5%, `K` decreases speed by 5%, `\` stops (`0%`).
  - Works in both Standard cooldown-stepped movement (`InputHandler` + layout movement handlers) and Precise continuous movement (`Movement.ts` + `Play_Area`).
