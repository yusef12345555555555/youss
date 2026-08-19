import { useEffect, useRef } from 'react';

/**
 * ParticleField — a performant canvas 2D particle network with pseudo-3D depth.
 * Particles drift, form luminous connections when near each other, and can be
 * driven by an external "phase" to morph into target positions (text morphing).
 *
 * Design goals:
 *  - GPU-friendly: single canvas, simple math, capped particle counts.
 *  - Respects prefers-reduced-motion (renders a static sparse field).
 *  - DPR-aware for crisp rendering on retina displays.
 *  - Mouse/touch parallax for subtle interactivity.
 */

export interface ParticleFieldHandle {
  /** Smoothly migrate particles toward target positions (normalized 0..1 coords). */
  morphTo: (targets: { x: number; y: number; z: number }[] | null) => void;
  /** Set the connection-distance / density feel. */
  setDensity: (d: number) => void;
  /**
   * Turn the connecting lines between particles on/off. Used to keep a
   * morphed shape (like the word "نتعلم") crisp and legible — connection
   * lines between particles that belong to different letters (or different
   * strokes of the same letter) turn the word into a blurry blob, so we
   * disable lines entirely while a shape is held and rely on the particle
   * dots alone to read as the word.
   */
  setLinesEnabled: (enabled: boolean) => void;
  /** Burst particles outward from center (explosion effect). */
  burst: () => void;
}

interface Particle {
  x: number; y: number; z: number; // current position (z: 0..1 depth)
  tx: number; ty: number; tz: number; // target position (for morphing)
  vx: number; vy: number; vz: number; // velocity
  morph: number; // 0 = free drift, 1 = locked to target
  size: number;
  hue: number; // slight color variation
  baseAlpha: number;
  // Optional, variant-specific fields (see FieldVariant below)
  homeX?: number; homeY?: number; // resting position for fragmented/grid
  angle?: number; ringRadius?: number; // ripple variant
  phase?: number; // oscillation offset
  group?: number; // cluster id for bridge variant
}

/**
 * FieldVariant — each value gives the background network a distinct visual
 * identity so different pages don't all look like the same scattered dots,
 * while reusing the same rendering/connection code:
 *  - 'organic'    default free-drifting network (Home)
 *  - 'fragmented' isolated clusters with empty space between them (Problem)
 *  - 'flow'       particles drift as directional streams, like a river (How It Works)
 *  - 'ripple'     concentric rings breathing outward from the center (Impact)
 *  - 'grid'       particles settle onto a soft city-block lattice (Future)
 *  - 'bridge'     two clusters with a few particles crossing between them (Idea / Exchange)
 */
type FieldVariant = 'organic' | 'fragmented' | 'flow' | 'ripple' | 'grid' | 'bridge';

interface FieldProps {
  className?: string;
  count?: number;
  connectDistance?: number;
  speed?: number;
  onReady?: () => void;
  /** If true, renders a sparser, calmer field (for backgrounds). */
  ambient?: boolean;
  /** Visual/motion pattern of the network. Defaults to 'organic'. */
  variant?: FieldVariant;
  /**
   * Custom particle color palette (RGB triplets), so each page's network
   * carries its own color identity instead of the default teal. Falls back
   * to the default teal/blue palette when omitted.
   */
  palette?: { r: number; g: number; b: number }[];
}

const DEFAULT_PARTICLE_COLORS = [
  { r: 34, g: 211, b: 238 }, // teal-400
  { r: 103, g: 232, b: 249 }, // teal-300
  { r: 165, g: 243, b: 252 }, // teal-200
  { r: 147, g: 197, b: 253 }, // blue-300 (subtle)
];

export function useParticleField() {
  const ref = useRef<ParticleFieldHandle | null>(null);
  return ref;
}

export const ParticleField: React.FC<FieldProps & { handleRef?: React.MutableRefObject<ParticleFieldHandle | null> }> = ({
  className,
  count = 140,
  connectDistance = 130,
  speed = 0.25,
  onReady,
  ambient = false,
  variant = 'organic',
  palette,
  handleRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const morphTargetsRef = useRef<{ x: number; y: number; z: number }[] | null>(null);
  const densityRef = useRef(connectDistance);
  const linesEnabledRef = useRef(true);
  const burstRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const rafRef = useRef<number>(0);
  const reducedMotionRef = useRef(false);
  const activeColors = palette && palette.length > 0 ? palette : DEFAULT_PARTICLE_COLORS;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Initialize particles — layout depends on `variant` so each page's
    // network reads as visually distinct (see FieldVariant above).
    const actualCount = ambient ? Math.floor(count * 0.5) : count;
    const makeBase = (z: number) => ({
      z,
      tx: 0, ty: 0, tz: 0,
      morph: 0,
      size: 0.6 + z * 1.8,
      hue: Math.floor(Math.random() * activeColors.length),
      baseAlpha: 0.3 + z * 0.5,
    });

    let initial: Particle[];

    if (variant === 'fragmented') {
      // Several small, isolated clusters with large empty gaps between them —
      // "knowledge exists, but the connections are missing."
      const clusterCount = 6 + Math.floor(Math.random() * 3);
      const clusters = Array.from({ length: clusterCount }, () => ({
        cx: width * (0.12 + Math.random() * 0.76),
        cy: height * (0.12 + Math.random() * 0.76),
      }));
      initial = Array.from({ length: actualCount }, () => {
        const cl = clusters[Math.floor(Math.random() * clusters.length)];
        const ox = (Math.random() - 0.5) * Math.min(width, height) * 0.07;
        const oy = (Math.random() - 0.5) * Math.min(width, height) * 0.07;
        const z = Math.random();
        return {
          x: cl.cx + ox, y: cl.cy + oy,
          homeX: cl.cx + ox, homeY: cl.cy + oy,
          vx: 0, vy: 0, vz: (Math.random() - 0.5) * speed * 0.5,
          ...makeBase(z),
        };
      });
    } else if (variant === 'flow') {
      // Directional streams moving steadily across the screen, like knowledge
      // flowing through stages rather than wandering randomly.
      initial = Array.from({ length: actualCount }, () => {
        const z = Math.random();
        const y = Math.random() * height;
        return {
          x: Math.random() * width, y,
          homeY: y,
          vx: speed * (0.7 + Math.random() * 0.9),
          vy: 0, vz: (Math.random() - 0.5) * speed * 0.5,
          ...makeBase(z),
        };
      });
    } else if (variant === 'ripple') {
      // Concentric rings that breathe outward from the center.
      const rings = 6;
      initial = Array.from({ length: actualCount }, (_, i) => {
        const ring = i % rings;
        const z = 0.4 + (ring / rings) * 0.5;
        const angle = Math.random() * Math.PI * 2;
        const ringRadius = Math.min(width, height) * 0.09 * (ring + 1);
        return {
          x: width / 2 + Math.cos(angle) * ringRadius,
          y: height / 2 + Math.sin(angle) * ringRadius * 0.6,
          angle, ringRadius,
          vx: 0, vy: 0, vz: 0,
          ...makeBase(z),
        };
      });
    } else if (variant === 'grid') {
      // A soft, breathing city-block lattice.
      const cols = Math.max(6, Math.round(Math.sqrt((actualCount * width) / Math.max(height, 1))));
      const rows = Math.max(4, Math.ceil(actualCount / cols));
      initial = [];
      let idx = 0;
      for (let r = 0; r < rows && idx < actualCount; r++) {
        for (let c = 0; c < cols && idx < actualCount; c++) {
          const gx = width * ((c + 0.5) / cols);
          const gy = height * ((r + 0.5) / rows);
          const z = 0.3 + Math.random() * 0.6;
          initial.push({
            x: gx, y: gy, homeX: gx, homeY: gy,
            phase: Math.random() * Math.PI * 2,
            vx: 0, vy: 0, vz: 0,
            ...makeBase(z),
          });
          idx++;
        }
      }
    } else if (variant === 'bridge') {
      // Two clusters with a few particles slowly crossing between them —
      // "every connection starts with two people."
      initial = Array.from({ length: actualCount }, () => {
        const z = Math.random();
        const roll = Math.random();
        if (roll < 0.14) {
          return {
            x: width / 2, y: height / 2,
            group: 2,
            phase: Math.random() * Math.PI * 2,
            vx: 0, vy: 0, vz: (Math.random() - 0.5) * speed * 0.5,
            ...makeBase(z),
          };
        }
        const left = roll < 0.57;
        const cx = left ? width * 0.28 : width * 0.72;
        const cy = height / 2;
        const ox = (Math.random() - 0.5) * Math.min(width, height) * 0.16;
        const oy = (Math.random() - 0.5) * Math.min(width, height) * 0.24;
        return {
          x: cx + ox, y: cy + oy,
          homeX: cx + ox, homeY: cy + oy,
          group: left ? 0 : 1,
          vx: 0, vy: 0, vz: (Math.random() - 0.5) * speed * 0.5,
          ...makeBase(z),
        };
      });
    } else {
      // 'organic' — the original free-drifting living network.
      initial = Array.from({ length: actualCount }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width, y: Math.random() * height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          vz: (Math.random() - 0.5) * speed * 0.5,
          ...makeBase(z),
        };
      });
    }

    particlesRef.current = initial;

    // Expose handle
    const handle: ParticleFieldHandle = {
      morphTo: (targets) => {
        morphTargetsRef.current = targets;
        if (targets && targets.length > 0) {
          // Spread particles evenly across the FULL target set using an index
          // stride, instead of a naive round-robin. Round-robin (i % targets.length)
          // only cycles back once i reaches targets.length — if there are fewer
          // particles than target points (very common, since a legible glyph shape
          // needs hundreds of points), every particle just gets assigned one of the
          // first N targets in scan order (top-left of the shape), so only a
          // fragment of the word ever gets covered and it reads as a random blob
          // instead of the word. Striding by (i / particleCount) * targetCount
          // guarantees the whole shape is represented regardless of how the two
          // counts compare.
          const ps = particlesRef.current;
          const n = ps.length;
          const m = targets.length;
          for (let i = 0; i < n; i++) {
            const t = targets[Math.floor((i / n) * m) % m];
            ps[i].tx = t.x * width;
            ps[i].ty = t.y * height;
            ps[i].tz = t.z;
          }
        }
        // Animate morph factor
        const targetMorph = targets ? 1 : 0;
        const start = performance.now();
        const animateMorph = () => {
          const elapsed = performance.now() - start;
          const t = Math.min(elapsed / 1400, 1);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          for (const p of particlesRef.current) {
            p.morph = targets ? eased : 1 - eased;
          }
          if (t < 1) requestAnimationFrame(animateMorph);
        };
        animateMorph();
      },
      setDensity: (d) => {
        densityRef.current = d;
      },
      setLinesEnabled: (enabled) => {
        linesEnabledRef.current = enabled;
      },
      burst: () => {
        burstRef.current = 1;
        for (const p of particlesRef.current) {
          const dx = p.x - width / 2;
          const dy = p.y - height / 2;
          const len = Math.hypot(dx, dy) || 1;
          p.vx += (dx / len) * 3;
          p.vy += (dy / len) * 3;
        }
      },
    };
    if (handleRef) handleRef.current = handle;
    onReady?.();

    // Mouse / touch parallax
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };
    const onLeave = () => { mouseRef.current.active = false; };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    // Render loop
    const render = () => {
      rafRef.current = requestAnimationFrame(render);
      const ps = particlesRef.current;
      const cd = densityRef.current;
      const mx = mouseRef.current.active ? (mouseRef.current.x - width / 2) / width : 0;
      const my = mouseRef.current.active ? (mouseRef.current.y - height / 2) / height : 0;

      // Fade trail for cinematic feel
      ctx.fillStyle = 'rgba(5, 6, 10, 0.18)';
      ctx.fillRect(0, 0, width, height);

      // Update + draw connections first (behind particles) — skipped
      // entirely while linesEnabledRef is false (used to keep a formed
      // word/shape crisp instead of cluttered with cross-letter lines).
      if (linesEnabledRef.current) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          for (let j = i + 1; j < ps.length; j++) {
            const q = ps[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cd) {
              const alpha = (1 - dist / cd) * 0.22 * Math.min(p.z, q.z) * 1.4;
              if (alpha > 0.01) {
                const c = activeColors[p.hue % activeColors.length];
                ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${alpha})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Update + draw particles
      for (const p of ps) {
        // Morph interpolation
        if (p.morph > 0.001 && morphTargetsRef.current) {
          p.x += (p.tx - p.x) * 0.06 * (0.5 + p.morph);
          p.y += (p.ty - p.y) * 0.06 * (0.5 + p.morph);
          p.z += (p.tz - p.z) * 0.04;
        } else {
          // Depth drift is shared across every variant.
          p.z += p.vz * 0.01;
          if (p.z < 0) p.z = 0; else if (p.z > 1) p.z = 1;

          switch (variant) {
            case 'fragmented':
            case 'bridge': {
              // Only bridge particles (group 2) cross between clusters;
              // everything else jitters gently in place around its cluster
              // "home" so distinct groups stay visually separated.
              if (variant === 'bridge' && p.group === 2) {
                const t = performance.now() * 0.00025 + (p.phase ?? 0);
                const s = (Math.sin(t) + 1) / 2;
                const leftX = width * 0.28;
                const rightX = width * 0.72;
                p.x = leftX + (rightX - leftX) * s;
                p.y = height / 2 + Math.sin(t * 3) * 12;
              } else {
                p.vx += (Math.random() - 0.5) * 0.02;
                p.vy += (Math.random() - 0.5) * 0.02;
                p.vx *= 0.96;
                p.vy *= 0.96;
                p.x += p.vx;
                p.y += p.vy;
                const hx = p.homeX ?? p.x;
                const hy = p.homeY ?? p.y;
                p.x += (hx - p.x) * 0.012;
                p.y += (hy - p.y) * 0.012;
              }
              break;
            }
            case 'flow': {
              const t = performance.now() * 0.00005;
              p.x += p.vx;
              p.y = (p.homeY ?? p.y) + Math.sin(t * 6 + (p.homeY ?? 0) * 0.05) * 10;
              if (p.x > width + 20) p.x = -20;
              if (p.x < -20) p.x = width + 20;
              break;
            }
            case 'ripple': {
              const t = performance.now() * 0.0006;
              const angle = p.angle ?? 0;
              const baseR = p.ringRadius ?? 50;
              const r = baseR + Math.sin(t - baseR * 0.02) * 14;
              p.x = width / 2 + Math.cos(angle) * r;
              p.y = height / 2 + Math.sin(angle) * r * 0.6;
              break;
            }
            case 'grid': {
              const t = performance.now() * 0.0009;
              const hx = p.homeX ?? p.x;
              const hy = p.homeY ?? p.y;
              p.x = hx + Math.sin(t + (p.phase ?? 0)) * 3;
              p.y = hy + Math.cos(t * 0.8 + (p.phase ?? 0)) * 3;
              break;
            }
            default: {
              // 'organic' — original free drift with edge wrapping.
              p.x += p.vx;
              p.y += p.vy;

              if (p.x < -20) p.x = width + 20;
              if (p.x > width + 20) p.x = -20;
              if (p.y < -20) p.y = height + 20;
              if (p.y > height + 20) p.y = -20;

              // Damping for burst velocity
              p.vx *= 0.992;
              p.vy *= 0.992;
            }
          }
        }

        // Mouse parallax (subtle)
        const px = p.x + mx * 18 * p.z;
        const py = p.y + my * 18 * p.z;

        const c = activeColors[p.hue % activeColors.length];
        const alpha = p.baseAlpha * (0.6 + p.morph * 0.4);
        const r = p.size * (0.7 + p.z * 0.6);

        // When particles are locked into a shape (word morph), points sit
        // close together to form letter strokes. A wide glow halo (r*4)
        // bleeds between neighboring points and merges the letters into a
        // blurry blob, so we shrink the halo — and give the solid core a
        // small boost — as morph approaches 1, keeping the shape crisp and
        // legible while free-floating particles keep their soft cinematic glow.
        const haloMult = 4 - p.morph * 2.2; // 4 → 1.8 as morph goes 0 → 1
        const coreR = r * (1 + p.morph * 0.35);

        // Glow halo
        const grad = ctx.createRadialGradient(px, py, 0, px, py, r * haloMult);
        grad.addColorStop(0, `rgba(${c.r},${c.g},${c.b},${alpha})`);
        grad.addColorStop(0.4, `rgba(${c.r},${c.g},${c.b},${alpha * 0.3})`);
        grad.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r * haloMult, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},${Math.min(alpha + 0.3, 1)})`;
        ctx.beginPath();
        ctx.arc(px, py, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Decay burst
      if (burstRef.current > 0) burstRef.current *= 0.96;
    };

    if (reducedMotionRef.current) {
      // Render a single static frame
      render();
      cancelAnimationFrame(rafRef.current);
    } else {
      render();
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [count, connectDistance, speed, ambient, variant, onReady, handleRef]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
};
