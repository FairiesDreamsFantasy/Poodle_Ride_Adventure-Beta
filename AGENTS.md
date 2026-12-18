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

## 2. Universal Codebase Protection & Anti-Pruning Mandate
All folders, subfolders, modules, algorithms, physics calculations, sound synthesis engines, level structures, renderers, and native implementations across the entire application are strictly protected assets.

### Strict Prohibitions:
- **No Pruning or Deletions**: Automated or manual pruning of files, directories, logic branches, or subfolder hierarchies is strictly forbidden across all paths and subdirectories.
- **No Pseudoscientific Stubbing**: Replacing mathematical models, audio synthesis engines, character rendering loops, or physical calculations with simplified dummy stubs, empty functions, or placeholder returns is explicitly prohibited.
- **No Omissions or Simplifications**: Do not omit mathematical terms, physical constants, spatial definitions, or multi-track audio features for convenience, performance shortcuts, or refactoring.
- **No Babylonian Shortcuts**: Do not simplify, downscale, or "go cheap" on implementations under any circumstances.
- **Preserve Originality & Precision**: Maintain full integrity of character assets, level designs, architectural listings, acoustic reverberation curves, and joystick movement mechanics.
- **Math and Science over Pseudoscience**: Use logical, scientific, and mathematically rigorous approaches for all bug fixes, updates, and feature additions.
- **No Arbitrary Changes**: Never alter established dimensions, constants, timing rhythms, or directory structures without explicit user request.
