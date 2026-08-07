import { getSegmentColor } from './colorUtils.js';

/**
 * Draws the spin wheel on a Canvas 2D Context.
 * 
 * @param {HTMLCanvasElement} canvas 
 * @param {Array} items 
 * @param {Object} theme 
 */
export function drawWheel(canvas, items, theme) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 25; // Leave margin for pointer and shadows

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  if (!items || items.length === 0) {
    // Draw empty state circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(200, 200, 200, 0.2)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#CCCCCC';
    ctx.stroke();

    ctx.fillStyle = '#888888';
    ctx.font = '16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('No Items Added', centerX, centerY);
    return;
  }

  const numItems = items.length;
  const sliceAngle = (2 * Math.PI) / numItems;

  // Outer shadow for wheel
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 2, 0, 2 * Math.PI);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = theme?.borderColor || '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Draw Segments
  for (let i = 0; i < numItems; i++) {
    const startAngle = i * sliceAngle - Math.PI / 2; // Start from top (12 o'clock)
    const endAngle = startAngle + sliceAngle;

    const color = getSegmentColor(items[i], i, numItems, theme?.colors);

    // Fill Arc
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    // Stroke Border
    if (theme?.borderWidth && theme.borderWidth > 0) {
      ctx.lineWidth = theme.borderWidth;
      ctx.strokeStyle = theme.borderColor || '#FFFFFF';
      ctx.stroke();
    }
  }

  // Draw Labels
  ctx.save();
  const fontFamily = theme?.fontFamily || 'Inter';
  const fontSize = theme?.fontSize || 14;
  ctx.font = `600 ${fontSize}px '${fontFamily}', sans-serif`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < numItems; i++) {
    const angle = i * sliceAngle + sliceAngle / 2 - Math.PI / 2;
    const item = items[i];

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);

    // Choose text color based on segment brightness or simple contrast
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 4;

    // Truncate long text
    let label = item.label || `Item ${i + 1}`;
    const maxTextWidth = radius - 45;
    if (ctx.measureText(label).width > maxTextWidth) {
      while (label.length > 3 && ctx.measureText(label + '...').width > maxTextWidth) {
        label = label.slice(0, -1);
      }
      label += '...';
    }

    ctx.fillText(label, radius - 20, 0);
    ctx.restore();
  }
  ctx.restore();

  // Draw Outer Ring Border
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.lineWidth = (theme?.borderWidth || 2) + 2;
  ctx.strokeStyle = theme?.borderColor || '#FFFFFF';
  ctx.stroke();

  // Draw Center Cap (Knob/Pin)
  const capRadius = Math.max(24, radius * 0.15);
  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, capRadius, 0, 2 * Math.PI);
  ctx.fillStyle = theme?.borderColor || '#FFFFFF';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(centerX, centerY, capRadius - 6, 0, 2 * Math.PI);
  ctx.fillStyle = theme?.colors?.[0] || 'oklch(0.8871 0.2122 128.5041)';
  ctx.fill();
  ctx.restore();
}

/**
 * Calculates the winning item index based on final rotation angle (in degrees).
 * Wheel zero angle starts at 12 o'clock (top pointer position).
 */
export function getWinningIndex(finalAngleDegrees, numItems) {
  if (numItems <= 0) return -1;
  const sliceAngle = 360 / numItems;
  // Normalize angle to [0, 360)
  const normalized = (360 - (finalAngleDegrees % 360)) % 360;
  const index = Math.floor(normalized / sliceAngle);
  return (index + numItems) % numItems;
}

/**
 * Calculates a precise target rotation angle (in degrees) to land on a specific winning index.
 */
export function getTargetRotationForWinner(startAngle, winningIndex, numItems) {
  if (numItems <= 0) return startAngle + 360 * 5;
  const sliceAngle = 360 / numItems;

  // Normalized angle at center of winning slice
  const targetNormalized = (360 - (winningIndex * sliceAngle + sliceAngle / 2)) % 360;

  // Add random offset inside slice (35% margin away from edges)
  const margin = sliceAngle * 0.35;
  const offset = (Math.random() - 0.5) * 2 * margin;

  const desiredAngleInTurn = (targetNormalized + offset + 360) % 360;
  const currentAngleInTurn = ((startAngle % 360) + 360) % 360;

  let delta = desiredAngleInTurn - currentAngleInTurn;
  if (delta <= 0) {
    delta += 360;
  }

  // Add 5 to 8 full rotations (1800° to 2880°)
  const extraSpins = (Math.floor(Math.random() * 4) + 5) * 360;

  return startAngle + delta + extraSpins;
}
