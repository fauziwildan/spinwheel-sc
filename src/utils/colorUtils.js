/**
  * Generates an array of distinct HSL colors for wheel segments.
  * @param {number} count
  * @returns {string[]}
  */
export function generateRainbowColors(count) {
  if (count <= 0) return [];
  const colors = [];
  for (let i = 0; i < count; i++) {
    const hue = (i * 360) / count;
    colors.push(`hsl(${Math.round(hue)}, 75%, 60%)`);
  }
  return colors;
}

/**
 * Returns a contrasting text color (white or black/dark) based on background color hex/hsl/oklch.
 */
export function getContrastingTextColor(bgColor) {
  if (!bgColor) return '#FFFFFF';
  // Standard fallback
  if (bgColor.startsWith('oklch(0.9') || bgColor.includes('100%') || bgColor === '#FFFFFF' || bgColor === 'white') {
    return '#1A1A1A';
  }
  return '#FFFFFF';
}

/**
 * Convert color array or pick sequence
 */
export function getSegmentColor(item, index, totalItems, themeColors) {
  if (item.color) return item.color;
  if (themeColors && themeColors.length > 0) {
    return themeColors[index % themeColors.length];
  }
  const hue = (index * 360) / Math.max(1, totalItems);
  return `hsl(${Math.round(hue)}, 75%, 60%)`;
}
