import { ANNINNE_AMELIA_DESCRIPTION } from '../../../Characters/Primary_Characters/Anninne-Amelia_Rose_Julisus/Poodle';
import { POODLE_DESCRIPTION } from '../../../Characters/Primary_Characters/Abigay_Rose_Kone/Poodle';

export interface Animal {
  id: string;
  name: string;
  type: 'Poodle' | 'Mammal' | 'Bird' | 'Equine' | 'Fox';
  description: string;
  color: string;
  supportsBarkToggle?: boolean;
  barkTypes?: string[];
  isPoodle: boolean;
  availableInAreas?: string[]; // If undefined, available everywhere
}

export const RIDEABLE_ANIMALS: Animal[] = [
  {
    id: 'abigay',
    name: 'Abigay Rose Kone',
    type: 'Poodle',
    description: POODLE_DESCRIPTION,
    color: '#ffffff',
    supportsBarkToggle: false,
    isPoodle: true
  },
  {
    id: 'anninne',
    name: 'Anninne-Amelia Rose Julisus',
    type: 'Poodle',
    description: ANNINNE_AMELIA_DESCRIPTION,
    color: '#ff4500',
    supportsBarkToggle: true,
    barkTypes: ['Generic', 'BOW'],
    isPoodle: true
  },
  {
    id: 'opossum',
    name: 'Female Opossum',
    type: 'Mammal',
    description: "This is a female opossum, the same one the girl rides. She has soft grey fur and a long, pointed face. She is gentle and sturdy for riding.",
    color: '#888888',
    isPoodle: false,
    availableInAreas: ['Garden', 'BackPorch']
  },
  {
    id: 'rabbit',
    name: 'White Rabbit',
    type: 'Mammal',
    description: "A female white rabbit with a pink nose, functional tail, upright ears, and blue eyes. She has soft pink pads beneath her paws with rounded toes.",
    color: '#ffffff',
    isPoodle: false,
    availableInAreas: ['Garden', 'BackPorch']
  },
  {
    id: 'goose',
    name: 'White Goose',
    type: 'Bird',
    description: "Inspired by Goosy Loosey from 'Henny Penny'. A large, regal white goose with a bright orange beak and matching webbed feet.",
    color: '#ffffff',
    isPoodle: false,
    availableInAreas: ['Garden', 'BackPorch']
  },
  {
    id: 'pony',
    name: 'Pink Pony',
    type: 'Equine',
    description: "An arbitrary pink pony with a white mane and matching tail. She has green eyes and can be ridden either with a saddle or bareback. She is strong and moves with grace through her typical gates.",
    color: '#ffc0cb',
    isPoodle: false,
    availableInAreas: ['Garden', 'BackPorch']
  },
  {
    id: 'fox',
    name: 'White Fox',
    type: 'Fox',
    description: "A white fox with a pinkish white tail and a girl-like head perched on her neck. She has a shiny pink warm nose without nostrils, blue eyes with circular pupils, and pinkish red hair in 24-inch side puffs. She features peach skin with a slight shine and pink pads beneath her paws. Most uniquely, she has large butterfly wings starting at her spine, allowing a rider to sit between them. She specially eats flowers.",
    color: '#fdf5e6',
    isPoodle: false,
    availableInAreas: ['Garden', 'BackPorch']
  }
];
