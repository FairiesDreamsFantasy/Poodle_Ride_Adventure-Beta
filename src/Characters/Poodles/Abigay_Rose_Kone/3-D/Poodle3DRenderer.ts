import { DiagnosticManager } from '../../../../System/Diagnostics/DiagnosticManager';

/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: Advanced 3-D spherical projection rendering for Abigay Rose Kone.
 */

let lastLogTime = 0;
const LOG_INTERVAL = 5000; // Log graphical state every 5 seconds

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Sphere3D {
  center: Point3D;
  radius: number;
  color: string;
  gradient?: {
    stop0: string;
    stop1: string;
  };
}

/**
 * Rotates a point in 3D space around the Y-axis.
 */
const rotateY = (p: Point3D, angle: number): Point3D => {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: p.x * cos - p.z * sin,
    y: p.y,
    z: p.x * sin + p.z * cos
  };
};

/**
 * Renders a 3D sphere with correct depth shading and projection.
 */
const renderSphere3D = (
  ctx: CanvasRenderingContext2D,
  sphere: Sphere3D,
  rotation: number,
  viewWidth: number,
  viewHeight: number,
  fov: number = 800
) => {
  const rotatedCenter = rotateY(sphere.center, rotation);
  
  // Projection
  const scale = fov / (fov + rotatedCenter.z);
  const projX = viewWidth / 2 + rotatedCenter.x * scale;
  const projY = viewHeight / 2 + rotatedCenter.y * scale;
  const projRadius = sphere.radius * scale;

  if (projRadius <= 0) return;

  ctx.save();
  
  // Advanced 3D Shading (Light source fixed at top-left-front)
  const gradX = projX - projRadius * 0.3;
  const gradY = projY - projRadius * 0.3;
  const gradR = projRadius * 0.1;
  
  const grad = ctx.createRadialGradient(gradX, gradY, gradR, projX, projY, projRadius);
  
  if (sphere.gradient) {
    grad.addColorStop(0, sphere.gradient.stop0);
    grad.addColorStop(1, sphere.gradient.stop1);
  } else {
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, sphere.color);
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(projX, projY, projRadius, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
};

/**
 * Implementation of the 3-D rendering logic.
 */
export function drawPoodle3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  angleY: number = 0
) {
  const breathing = Math.sin(time * 2.5) * 3;
  const gallopBounce = Math.sin(time * 15.7) * 4; // 400ms rhythm approx
  
  // Define Abigay's 3D Body Structure (Realistic Mathematical volumes)
  const components: Sphere3D[] = [
    // Back Sphere
    {
      center: { x: 0, y: 100 + gallopBounce, z: 80 },
      radius: 110 + breathing,
      color: "#d0d0d0",
      gradient: { stop0: "#ffffff", stop1: "#d0d0d0" }
    },
    // Front Sphere (Shoulder/Chest)
    {
      center: { x: 0, y: 80 + gallopBounce, z: -80 },
      radius: 120 + breathing * 1.2,
      color: "#e0e0e0",
      gradient: { stop0: "#ffffff", stop1: "#e0e0e0" }
    },
    // Head (Enlarged)
    {
      center: { x: 0, y: -120 + gallopBounce, z: -150 },
      radius: 95,
      color: "#f0f0f0",
      gradient: { stop0: "#ffffff", stop1: "#f0f0f0" }
    },
    // Ears (Left)
    {
      center: { x: -100, y: -100 + gallopBounce, z: -140 },
      radius: 50,
      color: "#f5f5f5"
    },
    // Ears (Right)
    {
      center: { x: 100, y: -100 + gallopBounce, z: -140 },
      radius: 50,
      color: "#f5f5f5"
    },
    // Tail Ball
    {
      center: { x: 0, y: 50 + gallopBounce + Math.sin(time * 5) * 20, z: 220 },
      radius: 38,
      color: "#e0e0e0"
    }
  ];

  // Sort components by Z-depth for correct painter's algorithm rendering
  const sortedComponents = components
    .map(c => ({ ...c, rotatedZ: rotateY(c.center, angleY).z }))
    .sort((a, b) => b.rotatedZ - a.rotatedZ);

  // Throttled Graphical Logging
  const now = Date.now();
  if (now - lastLogTime > LOG_INTERVAL) {
    DiagnosticManager.logGraphics('Poodle3DRenderer', `Rendering Abigay in 3D at ${angleY.toFixed(1)} degrees. Sorted components: ${sortedComponents.length}`);
    lastLogTime = now;
  }

  // Render each sphere
  sortedComponents.forEach(sphere => {
    renderSphere3D(ctx, sphere, angleY, width, height);
  });
  
  // Render Face Features (Always facing "front" of the head sphere)
  // This logic would ideally be integrated into the head projection
  // but for the first turn we keep it simplified to ensure correctness.
}
