/**
 * Poodle.tsx
 * Core component for Abigay Rose Kone.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */
import React from 'react';
import { drawPoodleRiderView } from './Animations/PoodleRenderer';
import { drawPoodlePOV } from '../../Riders/Fairy-Rider/Animations/RiderRenderer';

export { drawPoodleRiderView, drawPoodlePOV };

export const POODLE_DESCRIPTION = "Abigay, a massive white poodle standing 6 feet tall at the shoulder (with a total height of 10 feet including her enlarged tiara perched on top of her iconic larger head). She has a cartoon pink button round nose (no nostrils), shiny blue eyes, and a girl-like head form with hair thickened significantly to ensure her iconic look. Her skin is a refined peach color with a hint of shine. She wears a pink collar with horizontal white diamonds and a large diamond charm, and an enlarged pink tiara with a heart-shaped gem (both scaling with her size). Her body is 50 inches wide and 8 feet long, appearing as two spheres connected by thick fur. Her legs are thickened and the rider's legs are molded into her fur, creating a fused appearance. Her paws have rounded toes and pink pads underneath. Her tail is 3 feet long, standing diagonally at an acute angle, wagging like a spring with an enlarged furry ball tip (10% larger).";

export const PoodleAsset = {
  name: "Poodle",
  description: POODLE_DESCRIPTION,
  color: "#ffffff",
  accessories: ["pink collar", "pink tiara", "diamond charm"],
};

export function PoodleOverlay({ isLeaning, isGraspingCollar }: { isLeaning: boolean, isGraspingCollar: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-20">
      {isLeaning && (
        <div className="text-white/40 text-sm font-medium mb-4 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
          Leaning forward towards the poodle's warm furry head...
        </div>
      )}
      {isGraspingCollar && (
        <div className="text-white/40 text-sm font-medium bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
          Grasping the pink collar...
        </div>
      )}
    </div>
  );
}
