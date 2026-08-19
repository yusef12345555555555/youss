/**
 * Samples pixel positions from text rendered on an offscreen canvas.
 * Returns normalized coordinates (0..1) for use as particle morph targets.
 *
 * Used to "build" the word نتعلم from particles — the particles migrate
 * toward the sampled glyph pixels, so the word appears to be physically
 * constructed by the network rather than typed onto the screen.
 */

export interface SampledPoint {
  x: number;
  y: number;
  z: number;
}

export function sampleTextPoints(
  text: string,
  options: {
    /** Width of the sampling canvas (px). */
    width?: number;
    /** Height of the sampling canvas (px). */
    height?: number;
    /** Font CSS string. */
    font?: string;
    /** Sampling step (lower = denser points). */
    step?: number;
    /** Max number of points to return (subsampled if exceeded). */
    maxPoints?: number;
    /** Base depth for sampled points. */
    baseZ?: number;
    /**
     * Shifts the final normalized y of every point (in the 0..1 output
     * space, not the offscreen canvas space). Negative values move the
     * word up the screen, leaving room below it for other content (e.g.
     * a name/quote reveal) so nothing overlaps the formed word.
     */
    yShift?: number;
  } = {},
): SampledPoint[] {
  const {
    width = 1000,
    height = 400,
    font = '900 240px Cairo, sans-serif',
    step = 4,
    maxPoints = 900,
    baseZ = 0.5,
    yShift = 0,
  } = options;

  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Auto-fit the font size so the word always fits inside the sampling
  // canvas with a margin, regardless of the requested font-size in `font`.
  // Without this, a fixed large size (e.g. 280px) can render Arabic glyphs
  // wider than the canvas, silently clipping letters off both edges — the
  // remaining sampled pixels then look like a broken/unrecognizable shape
  // instead of the full word.
  const fontMatch = font.match(/^(.*?)(\d+)px(.*)$/);
  const margin = 0.86; // use ~86% of canvas width/height as safe area
  let finalFont = font;
  if (fontMatch) {
    const [, prefix, sizeStr, suffix] = fontMatch;
    let size = parseInt(sizeStr, 10);
    ctx.font = `${prefix}${size}px${suffix}`;
    let metrics = ctx.measureText(text);
    const maxWidth = width * margin;
    const maxHeight = height * margin;
    const textHeight =
      (metrics.actualBoundingBoxAscent ?? size * 0.8) + (metrics.actualBoundingBoxDescent ?? size * 0.2);
    const scale = Math.min(maxWidth / Math.max(metrics.width, 1), maxHeight / Math.max(textHeight, 1), 1);
    if (scale < 1) {
      size = Math.max(Math.floor(size * scale), 12);
      finalFont = `${prefix}${size}px${suffix}`;
      ctx.font = finalFont;
      metrics = ctx.measureText(text);
    }
  } else {
    ctx.font = font;
  }

  ctx.fillText(text, width / 2, height / 2);

  const data = ctx.getImageData(0, 0, width, height).data;
  const points: SampledPoint[] = [];

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const idx = (y * width + x) * 4 + 3; // alpha channel
      if (data[idx] > 128) {
        points.push({
          x: x / width,
          y: y / height + yShift,
          z: baseZ + (Math.random() - 0.5) * 0.15,
        });
      }
    }
  }

  // Subsample if too many points
  if (points.length > maxPoints) {
    const stride = points.length / maxPoints;
    const sampled: SampledPoint[] = [];
    for (let i = 0; i < points.length; i += stride) {
      sampled.push(points[Math.floor(i)]);
    }
    return sampled;
  }

  return points;
}
