import { RIDEABLE_ANIMALS, Animal } from '../../Logic/Core/Types/Animals';

/**
 * Filter rideable animals based on the current area.
 */
export function getAvailableAnimals(area: string): Animal[] {
  return RIDEABLE_ANIMALS.filter(animal => {
    if (!animal.availableInAreas) return true;
    return animal.availableInAreas.includes(area);
  });
}

/**
 * Helper [Animal_or_Creature] algorithm to make the poodle selection menu modular.
 * Checks if other animals (non-poodles) exist or are detected in the current area.
 */
export function hasOtherAnimals(area: string): boolean {
  const available = getAvailableAnimals(area);
  return available.some(animal => !animal.isPoodle);
}

/**
 * Returns the modular screen-reader menu name.
 * - If poodles only exist, returns "Poodle Selection Menu"
 * - If other animals to ride are detected, returns "Animal Selection Menu"
 */
export function getSelectionMenuName(area: string): string {
  return hasOtherAnimals(area) ? "Animal Selection Menu" : "Poodle Selection Menu";
}

/**
 * Returns the singular or lowercase term for the selection type.
 * - "animal" if other animals are detected, or "poodle" if only poodles exist.
 */
export function getSelectionMenuTerm(area: string): string {
  return hasOtherAnimals(area) ? "animal" : "poodle";
}

/**
 * Formulates the screen-reader announcement for opening the menu.
 */
export function getMenuOpenAnnouncement(area: string): string {
  const menuName = getSelectionMenuName(area);
  const term = getSelectionMenuTerm(area);
  return `${menuName} opened. Use arrow keys to pick a ${term}.`;
}

/**
 * Formulates the screen-reader announcement for closing the menu.
 */
export function getMenuCloseAnnouncement(area: string): string {
  const menuName = getSelectionMenuName(area);
  return `${menuName} closed.`;
}
