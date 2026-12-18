/**
 * Poodle.tsx
 * Core component for Anninne-Amelia Rose Julisus.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */
import React from 'react';
import { drawAnninneAmeliaRiderView } from './Animations/AnninneAmeliaRenderer';
import { drawPoodlePOV } from '../../Riders/Fairy-Rider/Animations/RiderRenderer';

export { drawAnninneAmeliaRiderView, drawPoodlePOV };

export const ANNINNE_AMELIA_DESCRIPTION = "Anninne-Amelia Rose Julisus is a massive 9.5-foot tall red-orange poodle (10.5 feet including her 12-inch tall golden tiara). She has a red-orange rounded nose, blue eyes, and wavy red-orange hair. Her head is 46 inches wide and 43 inches tall, perched on an upright neck that can lean forward. Her body is 56 inches wide and 8 feet long, consisting of two fused spheres. She wears a gold collar with green and red horizontal diamonds with rainbow borders and a diamond-shaped charm. Her golden tiara features a large vertical diamond-shaped gem at its center. Her tail is 3 feet long with an enlarged ball tip (diameter 18-19 inches). Her ears are hidden by her thick wavy hair.";

export const AnninneAmeliaAsset = {
  name: "Anninne-Amelia Rose Julisus",
  description: ANNINNE_AMELIA_DESCRIPTION,
  color: "#ff4500", // Red-orange
  accessories: ["gold collar", "gold tiara", "diamond charm"],
};

export function AnninneAmeliaOverlay({ isLeaning, isGraspingCollar }: { isLeaning: boolean, isGraspingCollar: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-20">
      {isLeaning && (
        <div className="text-white/40 text-sm font-medium mb-4 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
          Leaning forward towards Anninne-Amelia's warm red-orange head...
        </div>
      )}
      {isGraspingCollar && (
        <div className="text-white/40 text-sm font-medium bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
          Grasping the gold collar...
        </div>
      )}
    </div>
  );
}
