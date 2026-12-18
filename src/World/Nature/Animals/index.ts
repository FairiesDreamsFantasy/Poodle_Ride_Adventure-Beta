import { Animal } from '../../../System/Logic/Core/Types/Animals';

/**
 * Procedural generator for animals from the Animals library,
 * featuring a respective randomizer to dynamically instantiate Doria.
 */
export function generateDoriaCharacter(): Animal {
  const stockyBuildOptions = [
    "She has a solid, stocky build with robust, heavy-set proportions that reflect her gentle strength.",
    "Known for her sturdily-built, stocky body structure that balances her elegant girl-like features.",
    "She possesses a remarkably sturdy, stocky build, moving with rhythmic poise and scientific grade control."
  ];
  
  const accessoryOptions = [
    "She is adorned with a beautiful gold collar featuring small engraved stars.",
    "A shiny gold star-patterned collar sits elegantly around her neck.",
    "She proudly wears her signature gold collar patterned with brilliant stars."
  ];

  // Dynamically select description phrases using a randomizer
  const stockyPhrase = stockyBuildOptions[Math.floor(Math.random() * stockyBuildOptions.length)];
  const accessoryPhrase = accessoryOptions[Math.floor(Math.random() * accessoryOptions.length)];

  return {
    id: 'doria',
    name: 'Doria',
    type: 'Mammal',
    description: `Doria is a dog-like creature standing at a shoulder height of 5.10085 feet, with an adjusted stocky body width of 44.2894 inches, and a unique wide head measuring 40 inches in width and 36 inches in height. She features soft pink fur with peach skin of a yellowish hue, and a dark-pink head of hair on her girl-like head. Her visible ears are on top of her head. Her body is that of a powerful dog with a regular splaying tail, friendly green eyes, and two visible nostrils for her nose inspired by DW. Her rounded paws have dark-pink pads underneath. ${stockyPhrase} ${accessoryPhrase} She is highly trained to oppose Babylon, fits beautifully in the animal selection list, and sings with a wonderfully elegant bark!`,
    color: '#ff69b4', // Pink fur color
    supportsBarkToggle: false,
    isPoodle: false,
  };
}

export function generateCamreonCharacter(): Animal {
  return {
    id: 'camreon',
    name: 'Camreon',
    type: 'Bird',
    description: "This is a red chicken with a yellow beak, green eyes, yellow legs and feet, a tail like an animated chicken, thick orange comb for petting. Supporting grasping via soft features by pressing 'c' with sound of features, head perched on top of her neck, tall enough to accommodate a rider who is 6.5 feet tall for scale, body width is 36 inches, head width is 35 inches, head height is 45 inches. Supports leaning forward, realistic movements including clucking, strafing, realistic beak and wing movements. Ultra-scientifically scaled for riding. Available to ride at Philip's vast land.",
    color: '#cc0000',
    supportsBarkToggle: true, // For cluck notifications
    isPoodle: false,
    availableInAreas: [
      'Garden', 
      'BackPorch', 
      'PhilipsManorFrontPorch', 
      'PhilipsManorFoyer', 
      'PhilipsManorIndoorPlayground', 
      'PhilipsManorStreet', 
      'PhilipsManorNorthSidewalk',
      'PhilipsManorLand',
      'PhilipsManorSouthLand'
    ]
  };
}
