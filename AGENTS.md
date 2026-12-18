# Poodle Ride Adventure: AI Agent Guidelines

## 1. Protected Artistic Assets (Craftsmanship)
The following assets are finalized works of art and craftsmanship. Do NOT modify their core logic, timings, or artistic properties without explicit user request. These are considered "successful masterpieces."

### Abigay Rose Kone (The Poodle)
- **Visual Rendering**: Located in `src/Characters/Primary_Characters/Abigay_Rose_Kone/Animations/PoodleRenderer.ts`. It uses specific 3D-shaded canvas techniques. Features a **warm and dry nose** with a meaningful mirror shine.
- **Active 3D (Masterpiece)**: Located in `src/Characters/Primary_Characters/Abigay_Rose_Kone/3-D/Poodle3DRenderer.ts`. Advanced 3D spherical projection for realistic perspective.
- **Elegant Bark**: Located in `src/Characters/Primary_Characters/Abigay_Rose_Kone/Sounds/Elegant_Bark/BarkLogic.ts`. Volume is set to 2.5% above baseline (0.5125 for main yip).
- **Gallop Rhythm**: Located in `src/Characters/Primary_Characters/Abigay_Rose_Kone/Animations/Movements/MovementPowerhouse.ts` and `src/Characters/Primary_Characters/Abigay_Rose_Kone/Sounds/Empress_Abigays_Gallop/EmpressAbigaysGallop.ts`. Uses the iconic 1-2-3 (400ms) pattern.
- **Walking Rhythms**: Nyhabinghi rhythms for slow and very slow walks.

### Anninne-Amelia Rose Julisus (The Poodle)
- **Visual Rendering**: Located in `src/Characters/Primary_Characters/Anninne-Amelia_Rose_Julisus/Animations/AnninneAmeliaRenderer.ts`. Features a specialized shiny tan skin tone, horizontal diamond charm, rounded paws with dark red-orange pads, and long thick wavy hair. Features a **warm and dry nose** with a meaningful mirror shine.
- **Tail Stance**: Tail stands at a precise 45-degree angle.

### Doria
- **Acoustics**: Doria's bark is modeling after Abigay's elegant bark (BarkLogic.ts), with a pitch adjusted to be 8% lower (828). This specific pitch is a protected scientific refinement.

### Rasta-Manor: Specialized Structures
- **Sky Ramp (Foyer)**: The Tarcist teleportation zone is strictly **19.5 feet** wide. DO NOT arbitrarily change this dimension. 
- **Dishwasher Room**: Features insulated pipes connected to each dishwasher on the North wall, with a red valve labeled "Hot water supply On/Off" (rendering "ON").
- **Porter-Manor (Level 0)**: All established structures (Foyer, Rugged Play Field, Simulated Garden Area, etc.) are protected crafts.
- **Rasta-Manor Lobby Elevator**: Located at the Northeast corner. Features interactive steel doors and floor beep/hum sounds.
- **Level 0 (Starting Point)**: Level 0 (Rasta-Manor) is the official starting point of the game and MUST be preserved as the intentional beginning. Do NOT modify the level order or structure without permission.

### System Tools (Virtualization)
- **Hardware Virtualization Support**: Located in `src/System/CPU/CPU_Logic.ts` and `src/System/RAM/RAM_Logic.ts`. These are tools for gamers, enabled automatically via firmware/BIOS. They treat resources (1 CPU, Browser RAM) as meaningful tools, not burdens.

### Cedella Keyboard Layout (Emulated Joystick)
- **Emulated Joystick**: Numeric keypad (1, 2, 3, 4, 6, 7, 8, 9) acts as an emulated joystick.
- **Smooth Rotation**: Numpad 4 and 6 provide smooth, continuous rotation (180 deg/sec) with directional announcements at 45-degree intervals.
- **Non-Snapping Movement**: All numeric keypad movement bypasses discrete grid snapping, allowing for precise directional travel based on current rotation.
- **Arrow Keys Independence**: Standard arrow keys maintain their discrete movement and discrete turn logic (45-degree snaps with announcements), ensuring both control styles are preserved.

### Protected Game Folders (Strict Directories)
To prevent unnecessary, unsolicited, or arbitrary changes, the following directories in this codebase are strictly protected:
- **`src/Characters/`**: Holds final animation/rendering engines and localized sounds for Abigay, Anninne-Amelia, Abigail, Emerald, Doria, and other species (Rabbits, Goats, Ponies, Foxes, Opossums). Any alteration of their descriptors, behaviors, or voices is forbidden.
- **`src/Levels/`** and **`src/Level_0/` / `src/Level_1/`**: Establishes the layouts, environments, and precise geometry of Rasta-Manor, Allison's Manor, Philips_Manor, and Adventure Courses. All levels and transition points are final.
- **`src/System/`**: Encompasses the core routing subsystems, keyboard layouts, audio/sound managers, hardware virtualization controllers, screen-readers, item assets, and graphical algorithms. 
- **`src/World/`**: Manages nature generators (Forests, Streams, Oceans, Wetlands), weather engines, climates, sky systems, and the CST game clock.
- **`src/State/`**: Tracks score data, level progression, and local game states.
- **`src/Components/`** / **`src/components/`** / **`src/Inventory/`**: Contains core UI panels, canvases, and menus.

## 2. General Principles
- **No Babylonian Shortcuts**: Do not simplify or "go cheap" on implementations.
- **Preserve Originality**: Maintain the integrity of characters and artistic themes.
- **Math and Science over Pseudoscience**: Use logical, scientific approaches for bugs and refinements.
- **No Arbitrary Changes**: Always ask before adding refinements or altering established dimensions.
