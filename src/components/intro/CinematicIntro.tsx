import { useEffect, useRef, useState } from 'react';
import { ParticleField, type ParticleFieldHandle } from '@/components/particles/ParticleField';
import { sampleTextPoints } from '@/lib/sampleText';

/**
 * CinematicIntro — the opening scene of نتعلم.
 *
 * Sequence:
 *  1. Black screen, brief silence.
 *  2. A single point of light appears at center, splits into particles.
 *  3. Particles multiply, thin luminous connections form.
 *  4. Network grows dense, 3D depth, camera travels through.
 *  5. Particles reorganize to form the word "نتعلم" (shifted toward the
 *     upper half of the screen, leaving room below it).
 *  6. While the word is held, the creator reveal — "فكرة وتنفيذ" →
 *     "الطالب يوسف عادل" → quote — fades in directly BELOW the word, in
 *     the space reserved for it, never overlapping the word itself.
 *  7. Word + text dissolve back into the network together.
 *  8. Transition into the website (camera passes through the network).
 */
interface CinematicIntroProps {
  onComplete: () => void;
}

type Phase = 'black' | 'ignite' | 'grow' | 'morph' | 'hold' | 'dissolve' | 'exit';

const PHASE_TIMINGS: Record<Phase, number> = {
  black: 900,
  ignite: 1600,
  grow: 3200,
  morph: 1800,
  hold: 4600,
  dissolve: 1400,
  exit: 1600,
};

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const [phase, setPhase] = useState<Phase>('black');
  const [skipVisible, setSkipVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Phase machine
  useEffect(() => {
    const order: Phase[] = ['black', 'ignite', 'grow', 'morph', 'hold', 'dissolve', 'exit'];
    let elapsed = 0;
    const timers: number[] = [];

    for (const p of order) {
      const t = window.setTimeout(() => {
        setPhase(p);
        if (p === 'morph') {
          // Sample the word نتعلم and morph particles toward it. We wait for
          // webfonts to finish loading first — sampling before the "Cairo"
          // font is ready silently falls back to the default system font,
          // which changes the glyph outlines being sampled and can make the
          // formed shape read incorrectly.
          const buildWord = () => {
            const targets = sampleTextPoints('نتعلم', {
              width: 1200,
              height: 420,
              font: '900 260px Cairo, sans-serif',
              step: 4,
              maxPoints: 700,
              baseZ: 0.55,
              // Push the word up toward the top third of the screen so the
              // creator name + quote have clear, non-overlapping space below.
              yShift: -0.16,
            });
            fieldRef.current?.morphTo(targets);
            // No connecting lines while the word is held — lines between
            // particles that belong to different letters is what was
            // turning the word into an unreadable blob.
            fieldRef.current?.setLinesEnabled(false);
          };
          if (document.fonts && document.fonts.status !== 'loaded') {
            document.fonts.ready.then(buildWord).catch(buildWord);
          } else {
            buildWord();
          }
        }
        if (p === 'dissolve') {
          fieldRef.current?.morphTo(null);
          fieldRef.current?.setLinesEnabled(true);
          fieldRef.current?.setDensity(140);
        }
        if (p === 'exit') {
          fieldRef.current?.burst();
          // Fade out
          if (containerRef.current) {
            containerRef.current.style.transition = 'opacity 1.4s ease-out';
            containerRef.current.style.opacity = '0';
          }
        }
      }, elapsed);
      timers.push(t);
      elapsed += PHASE_TIMINGS[p];
    }

    const done = window.setTimeout(onComplete, elapsed + 200);
    timers.push(done);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const skip = () => {
    onComplete();
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-ink-0 overflow-hidden"
      style={{ opacity: 1 }}
    >
      {/* Particle field */}
      <ParticleField
        handleRef={fieldRef}
        count={420}
        connectDistance={90}
        speed={0.18}
        ambient={false}
        className="absolute inset-0"
      />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(5,6,10,0.6) 75%, rgba(5,6,10,0.95) 100%)',
        }}
      />

      {/* Ignite: tiny hint, stays centered since nothing else is on screen yet */}
      {phase === 'ignite' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="h-1 w-1 rounded-full bg-teal-300"
            style={{ boxShadow: '0 0 20px 6px rgba(103,232,249,0.6)', animation: 'pulse-glow 1.2s ease-in-out infinite' }}
          />
        </div>
      )}

      {/* Hold: the word "نتعلم" is formed by particles in the upper third of
          the screen (see yShift above). The creator reveal fades in in a
          SEPARATE, LOWER region — never the same centered spot as the word —
          so the name and quote always sit clearly below it, not on top of it. */}
      {phase === 'hold' && (
        <>
          {/* Subtle glow behind the word for legibility */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 38%, rgba(34,211,238,0.08) 0%, transparent 45%)',
            }}
          />

          {/* Creator reveal — anchored to the lower half, below the word */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[14%] flex flex-col items-center gap-4 px-6 text-center sm:bottom-[16%]">
            <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <span className="eyebrow">فكرة وتنفيذ</span>
            </div>
            <h1
              className="animate-fade-up font-display text-2xl font-extrabold text-gradient-teal sm:text-3xl md:text-4xl"
              style={{ animationDelay: '0.8s' }}
            >
              الطالب يوسف عادل
            </h1>
            <p
              className="animate-fade-up max-w-xl font-body text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg"
              style={{ animationDelay: '1.4s' }}
            >
              &ldquo;لأن كل طالب يعرف شيئًا… قد يكون ما يحتاجه طالب آخر.&rdquo;
            </p>
          </div>
        </>
      )}

      {/* Skip button */}
      {skipVisible && phase !== 'exit' && (
        <button
          onClick={skip}
          className="absolute bottom-6 left-6 z-10 flex items-center gap-2 text-xs text-slate-500 transition-colors hover:text-teal-300"
        >
          <span>تخطّي المقدمة</span>
          <span className="h-3 w-px bg-current" />
          <span className="font-mono">SKIP</span>
        </button>
      )}

      {/* Progress bar at bottom */}
      <div className="absolute bottom-0 right-0 left-0 h-px bg-white/5">
        <div
          className="h-full bg-gradient-to-l from-teal-400 to-teal-600 transition-all duration-300"
          style={{
            width: `${getPhaseProgress(phase)}%`,
          }}
        />
      </div>
    </div>
  );
};

function getPhaseProgress(phase: Phase): number {
  const order: Phase[] = ['black', 'ignite', 'grow', 'morph', 'hold', 'dissolve', 'exit'];
  const idx = order.indexOf(phase);
  return ((idx + 1) / order.length) * 100;
}
