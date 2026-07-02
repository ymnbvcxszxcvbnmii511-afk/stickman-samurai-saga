import { Graphics } from 'pixi.js';

export interface StickmanState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: number; // 1 for right, -1 for left
  animationFrame: number;
  action: 'idle' | 'run' | 'jump' | 'attack';
}

export const drawStickman = (g: Graphics, state: StickmanState) => {
  g.clear();
  
  const { x, y, facing, animationFrame, action } = state;
  const color = 0xFFFFFF;
  const stroke = 3;
  const headRadius = 8;
  const bodyHeight = 25;
  const armLength = 18;
  const legLength = 22;

  // Animation logic
  let legAngle = 0;
  let armAngle = 0;
  
  if (action === 'run') {
    legAngle = Math.sin(animationFrame * 0.2) * 0.8;
    armAngle = Math.cos(animationFrame * 0.2) * 0.8;
  } else if (action === 'jump') {
    legAngle = 0.5;
    armAngle = -0.5;
  }

  // Action-specific effects
  if (Math.abs(state.vx) > 4) {
    g.lineStyle(1, color, 0.2);
    g.moveTo(x - state.vx * 2, y - bodyHeight);
    g.lineTo(x - state.vx * 2, y);
  }

  g.lineStyle(stroke, color, 1);

  // Head
  g.drawCircle(x, y - bodyHeight - headRadius, headRadius);

  // Body
  g.moveTo(x, y - bodyHeight);
  g.lineTo(x, y);

  // Arms
  const shoulderY = y - bodyHeight + 5;
  // Back Arm
  g.moveTo(x, shoulderY);
  g.lineTo(x + Math.sin(armAngle + 0.2) * armLength * facing, shoulderY + Math.cos(armAngle + 0.2) * armLength);
  
  // Legs
  // Back Leg
  g.moveTo(x, y);
  g.lineTo(x + Math.sin(legAngle) * legLength * facing, y + Math.cos(legAngle) * legLength);
  
  // Front Leg
  g.moveTo(x, y);
  g.lineTo(x + Math.sin(-legAngle) * legLength * facing, y + Math.cos(-legAngle) * legLength);

  // Front Arm (Holding Sword)
  g.moveTo(x, shoulderY);
  const handX = x + Math.sin(-armAngle + 0.5) * armLength * facing;
  const handY = shoulderY + Math.cos(-armAngle + 0.5) * armLength;
  g.lineTo(handX, handY);

  // Katana
  const swordLength = 35;
  const swordAngle = action === 'attack' ? -1.5 : -0.8;
  g.lineStyle(2, 0xEB0028, 1); // Blade Glow
  g.moveTo(handX, handY);
  g.lineTo(handX + Math.cos(swordAngle) * swordLength * facing, handY + Math.sin(swordAngle) * swordLength);
};
