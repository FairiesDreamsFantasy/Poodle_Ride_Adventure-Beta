/**
 * DORIA ANIMATIONS
 */
export function drawDoria(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  totalYOffset: number,
  time: number,
  isLeaning: boolean = false
) {
  // Doria: Dog-like creature with sturdily built stocky build
  // Fur color is pink.
  
  const leanOffset = isLeaning ? 40 : 0;
  const bounceOffset = totalYOffset - leanOffset;
  const headYOffset = bounceOffset + (isLeaning ? 10 : 0);
  
  const bodyY = bottomY - 100 + totalYOffset;
  const bodyWidth = 110.7235; 
  const bodyHeight = 95; 
  const bodyGrad = ctx.createRadialGradient(centerX, bodyY, 20, centerX, bodyY, bodyWidth);
  bodyGrad.addColorStop(0, "#ffe4e1"); // delicate blossom pink fur center
  bodyGrad.addColorStop(1, "#ff69b4"); // vibrant pink fur shadow
  
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bodyY, bodyWidth, bodyHeight, 0, 0, Math.PI * 2);
  ctx.fill();

  // Regular tail (dog-like pink tail)
  ctx.strokeStyle = "#ff69b4";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  const tailSway = Math.sin(time * 5) * 12;
  ctx.moveTo(centerX + 80, bodyY + 20);
  ctx.quadraticCurveTo(centerX + 115, bodyY - 15 + tailSway, centerX + 145, bodyY + 5 + tailSway);
  ctx.stroke();

  // Draw thick stocky legs & rounded paws
  const legOffset = [
    { x: -65, i: 0 },
    { x: -25, i: 1 },
    { x: 25, i: 2 },
    { x: 65, i: 3 }
  ];
  
  legOffset.forEach((leg) => {
    const legX = centerX + leg.x;
    const legY = bottomY - 25 + totalYOffset;
    const lBounce = Math.sin(time * 5 + leg.i * Math.PI / 2) * 6;
    
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(legX - 15, legY - 35, 30, 45 + lBounce);
    
    ctx.fillStyle = "#ffe4e1";
    ctx.beginPath();
    ctx.arc(legX, legY + 10 + lBounce, 18, Math.PI, 0);
    ctx.fill();
    
    ctx.fillStyle = "#ff1493";
    ctx.beginPath();
    ctx.arc(legX, legY + 11 + lBounce, 11, Math.PI, 0); 
    ctx.fill();
  });

  // Girl-like head
  const headX = centerX;
  const headY = bottomY - 225 + headYOffset;
  const headRadiusX = 50;
  const headRadiusY = 45;
  
  // Gold collar
  const collarY = bottomY - 170 + bounceOffset + (isLeaning ? 15 : 0);
  ctx.strokeStyle = "#ffd700"; 
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.ellipse(centerX, collarY, 36, 9, 0, 0, Math.PI);
  ctx.stroke();
  
  // Peach skin
  const skinGrad = ctx.createRadialGradient(headX - 10, headY, 5, headX, headY, headRadiusX);
  skinGrad.addColorStop(0, "#ffe4b5"); 
  skinGrad.addColorStop(1, "#ffe4b5"); 
  ctx.fillStyle = skinGrad;
  ctx.beginPath();
  ctx.ellipse(headX, headY, headRadiusX, headRadiusY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark-pink hair
  ctx.fillStyle = "#c71585"; 
  ctx.beginPath();
  ctx.ellipse(headX, headY - 10, headRadiusX + 2, headRadiusY - 20, 0, Math.PI, 0); 
  ctx.fill();
  
  // Side pigtails
  ctx.beginPath();
  ctx.ellipse(headX - headRadiusX, headY + 10, 14, 30, Math.PI / 12, 0, Math.PI * 2);
  ctx.ellipse(headX + headRadiusX, headY + 10, 14, 30, -Math.PI / 12, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  const eyeY = headY - 8;
  const eyeSpacing = 24;
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.ellipse(headX - eyeSpacing, eyeY, 11, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(headX + eyeSpacing, eyeY, 11, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = "#2e8b57"; 
  ctx.beginPath();
  ctx.ellipse(headX - eyeSpacing, eyeY, 5.5, 4.5, 0, 0, Math.PI * 2);
  ctx.ellipse(headX + eyeSpacing, eyeY, 5.5, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
}
