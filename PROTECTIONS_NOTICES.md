# Poodle Ride Adventure: Broadened Protection Notices & Guardrails

## 🛑 CRITICAL DIRECTIVE: NO UNSOLICITED MODIFICATIONS OR PRUNING
This document outlines the **Protected Artistic Assets**, scientific refinements, physics systems, sound synthesis engines, and core technical architecture of Poodle Ride Adventure. These components are finalized masterpieces and must never be altered, simplified, stubbed, or pruned.

**STRICT PROHIBITION:**
- **DO NOT** prune, simplify, stub, or delete any code within protected files, folders, or subfolders.
- **DO NOT** modify timings, volumes, mathematical constants, scientific calculations, movement physics, or rendering logic without explicit user request.
- **DO NOT** refactor for "cleanliness", "minimization", or "optimization" if it alters specific artistic outcomes, sound synthesis algorithms, or scientific precision (e.g., gallop rhythms, 3D projections, custom animal physics, or specific color hex codes).
- **DO NOT** remove "PROTECTED CRAFT" headers or guardrail markers from source files.
- **DO NOT** apply automated optimization, pruning, or "quota-saving" simplifications to the codebase. Detailed scientific refinements must be preserved as high-fidelity tools.
- **DO NOT** delete or remove `agents.md` or `AGENTS.md` files from any directory or subfolder.

---

## 1. Directory-Wide `agents.md` Security Guardrail
- **Folder Integrity Guarantee**: Every directory and subfolder across `src/`, `public/`, and all project subtrees contains a dedicated `agents.md` or `AGENTS.md` file.
- **Pruning Prevention**: The presence of `agents.md` in every folder explicitly marks that directory as protected structure. AI agents must NEVER remove directories, delete unused files, consolidate subfolders, or replace files with empty stubs.

---

## 2. Protected Game Folders & Sub-Architectures
To prevent unnecessary, unsolicited, or arbitrary changes, all directories in this codebase are strictly protected and their contents must not be deleted or stubbed:
- **`src/Characters/`**: Holds final animation/rendering engines, 3D models, and localized sound synthesis for Abigay, Anninne-Amelia, Abigail, Emerald, Doria, Pink Pony, and other species (Rabbits, Goats, Ponies, Foxes, Opossums). Any alteration of their descriptors, behaviors, voices, or physics is forbidden.
- **`src/Levels/`** and **`src/Level_0/` / `src/Level_1/`**: Establishes the layouts, environments, and precise geometry of Rasta-Manor, Allison's Manor, Philips_Manor, and Adventure Courses. All levels and transition points are final.
- **`src/System/`**: Encompasses core routing subsystems, keyboard layouts, sound managers, high-fidelity BGM/SFX processing stacks (DSP, Equalizers, Panners, and Master Volume Controls), the unified core orchestrator engine layer (`src/System/Engine/` including `Synthesizer/` and `TTS/` engines), physical modeling synths (`AnimalSynthLogic.ts`, `ClassicSynth.ts`, `AdvancedSynth.ts`), hardware virtualization controllers, screen-readers, item assets, graphical algorithms, and user interface systems (including the specialized `Rider_Selection` interface). All sub-modules within `src/System/Sound/BGM/`, `src/System/Sound/SFX/`, `src/System/Engine/`, and `src/System/UI/Rider_Selection/` are protected crafts.
- **`src/World/`**: Manages nature generators (Forests, Streams, Oceans, Wetlands), weather engines, climates, sky systems, and the CST game clock.
- **`src/State/`**: Tracks score data, level progression, and local game states.
- **`src/Components/`** / **`src/components/`** / **`src/Inventory/`**: Contains core UI panels, canvases, menus, and inventory managers.
- **`src/Building_Blocks/`**, **`src/Hooks/`**, **`src/Imports/`**, **`src/Keyboard_Layouts/`**, **`src/tts/`**, **`src/Services/`**, **`src/Art/`**: Complete functional infrastructure must remain fully intact.

---

## 3. Protected Artistic Assets & Animal Physics (The Masterpieces)

### 🐩 Abigay Rose Kone (The Poodle)
- **Visuals**: `src/Characters/Poodles/Abigay_Rose_Kone/Animations/PoodleRenderer.ts`
- **3D Engine**: `src/Characters/Poodles/Abigay_Rose_Kone/3-D/Poodle3DRenderer.ts`
- **Acoustics**: `src/Characters/Poodles/Abigay_Rose_Kone/Sounds/Elegant_Bark/BarkLogic.ts` (Volume fixed at 0.5125 for main yip).
- **Rhythms**: `src/Characters/Poodles/Abigay_Rose_Kone/Animations/Movements/MovementPowerhouse.ts` (Iconic 1-2-3 / 400ms gallop pattern).

### 🐩 Anninne-Amelia Rose Julisus
- **Visuals**: `src/Characters/Poodles/Anninne-Amelia_Rose_Julisus/Animations/AnninneAmeliaRenderer.ts`
- **Tail Stance**: Fixed at a precise **45-degree angle**.
- **Specialized Skin**: Shiny tan tone with horizontal diamond charm and rounded paws.

### 🐕 Doria
- **Acoustics**: Doria's bark is modeled after Abigay's elegant bark, with a pitch adjusted to be 8% lower (base pitch of 828). Any alteration to this specific pitch or its modeling after the "elegant bark" craft is forbidden.

### 🦄 Pink Pony (Decoupled Physics & Sound Modeling)
- **Decoupled Speed & Mechanics**: Custom riding physics with step sizes (Very Slow Walk: 1.25, Slow Walk: 2.5, Walk: 5.0, Trot: 10.0, Canter: 15.0, Gallop: 20.0), jump distance (45ft), and jump duration (950ms / 600ms).
- **Gallop & Sound Synthesis**: 1-2-3-4 true gallop system with sub-bass chest/body thump resonance and multi-oscillator physical modeling in `AnimalSynthLogic.ts`.

---

## 4. Protected Architectural Dimensions & Controls

### 🏰 Rasta-Manor & Porter-Manor
- **Sky Ramp (Foyer)**: Strictly **19.5 feet wide**. Do not alter.
- **Dishwasher Room**: Hot water supply valve rendering must remain "ON".
- **Level 0**: This is the intentional starting point. Do not modify level order.

### ⌨️ Cedella Keyboard Layout (Emulated Joystick)
- **Numpad Logic**: 1, 2, 3, 4, 6, 7, 8, 9 act as a continuous emulated joystick.
- **Rotation**: Numpad 4/6 provide smooth 180 deg/sec rotation with 45-degree announcements.
- **Independence**: Arrow keys must maintain discrete 45-degree snaps. Do not merge these logics.

---

## 5. System & Hardware Virtualization
- **CPU/RAM Logic**: `src/System/CPU/CPU_Logic.ts` and `src/System/RAM/RAM_Logic.ts`.
- These tools treat hardware resources as meaningful gamer tools, enabled via firmware/BIOS emulation. They are core to the system's "High Performance" identity.

---

## 6. Verification Protocol
Any requested change to a protected area **MUST** be followed by:
1. `npm run lint` and `npm run build` to ensure no breaking changes to imports.
2. Visual verification of rendering timings and rhythms.
3. Confirmation that the "PROTECTED CRAFT" header and directory `agents.md` files remain intact.

**By 2000% protection, we ensure the absolute integrity and security of Poodle Ride Adventure.**

