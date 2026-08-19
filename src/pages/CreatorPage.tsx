/**
 * CreatorPage — IDENTITY REVEAL + FINAL CINEMATIC ENDING
 *
 * The climax of the entire experience. Everything goes dark. Particles from
 * the entire website return, reconstruct the project, then disappear.
 * The creator is revealed. Then the final transformation: the network
 * returns, forms "نتعلم", transforms into CONNECT • SHARE • LEARN, then
 * نتصل • نتبادل • نتعلم, then a single point, then "نبدأ." / "BEGIN."
 * A restart button lets the visitor replay the entire cinematic intro.
 *
 * This page is a self-contained cinematic sequence — not a scrollable page.
 * It runs on a timeline, like a film.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField, type ParticleFieldHandle } from '@/components/particles/ParticleField';
import { sampleTextPoints } from '@/lib/sampleText';

// Network palette for this page's theme (gold — the final, unifying chapter)
const CREATOR_PALETTE = [
  { r: 251, g: 191, b: 36 }, // amber-400
  { r: 252, g: 211, b: 77 }, // amber-300
  { r: 253, g: 230, b: 138 }, // amber-200
  { r: 255, g: 255, b: 255 }, // pure white highlight
];

interface CreatorPageProps {
  onRestart: () => void;
}

type EndingPhase =
  | 'dark'        // Everything disappears
  | 'reconstruct' // Particles return and reconstruct
  | 'collapse'    // Everything collapses and disappears again
  | 'silence'     // Brief silence
  | 'creator'     // Creator reveal
  | 'statement'   // Personal statement
  | 'finalNet'    // Network returns
  | 'netWord'     // نتعلم forms
  | 'connect'     // CONNECT
  | 'share'       // SHARE
  | 'learn'       // LEARN
  | 'merged'     // CONNECT • SHARE • LEARN
  | 'arabicMerged' // نتصل • نتبادل • نتعلم
  | 'disappear'   // Network disappears, one point remains
  | 'finalWord'   // نبدأ.
  | 'begin'       // BEGIN.
  | 'restart';    // Restart button

const TIMINGS: Record<EndingPhase, number> = {
  dark: 1500,
  reconstruct: 2500,
  collapse: 1800,
  silence: 1200,
  creator: 2800,
  statement: 4000,
  finalNet: 2000,
  netWord: 2500,
  connect: 1800,
  share: 1800,
  learn: 1800,
  merged: 2800,
  arabicMerged: 3000,
  disappear: 2000,
  finalWord: 2500,
  begin: 2000,
  restart: 500,
};

export const CreatorPage: React.FC<CreatorPageProps> = ({ onRestart }) => {
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const [phase, setPhase] = useState<EndingPhase>('dark');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const order: EndingPhase[] = [
      'dark', 'reconstruct', 'collapse', 'silence',
      'creator', 'statement',
      'finalNet', 'netWord',
      'connect', 'share', 'learn', 'merged', 'arabicMerged',
      'disappear', 'finalWord', 'begin', 'restart',
    ];

    let elapsed = 0;
    const timers: number[] = [];

    for (const p of order) {
      const t = window.setTimeout(() => {
        setPhase(p);

        if (p === 'reconstruct') {
          fieldRef.current?.setDensity(120);
        }
        if (p === 'collapse') {
          fieldRef.current?.morphTo(null);
          fieldRef.current?.setDensity(40);
        }
        if (p === 'finalNet') {
          fieldRef.current?.setDensity(100);
        }
        if (p === 'netWord') {
          const targets = sampleTextPoints('نتعلم', {
            width: 1200,
            height: 420,
            font: '900 280px Cairo, sans-serif',
            step: 4,
            maxPoints: 800,
            baseZ: 0.6,
          });
          fieldRef.current?.morphTo(targets);
          // No connecting lines while the word is held — they were what
          // turned the shape into an unreadable blob rather than the word.
          fieldRef.current?.setLinesEnabled(false);
        }
        if (p === 'disappear') {
          fieldRef.current?.morphTo(null);
          fieldRef.current?.setLinesEnabled(true);
          fieldRef.current?.burst();
        }
      }, elapsed);
      timers.push(t);
      elapsed += TIMINGS[p];
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      ref={containerRef}
      className="theme-amber fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-ink-0"
    >
      {/* Particle field — the living network */}
      <ParticleField
        handleRef={fieldRef}
        count={480}
        connectDistance={100}
        speed={0.15}
        palette={CREATOR_PALETTE}
        className="absolute inset-0"
      />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 20%, rgba(5,6,10,0.7) 70%, rgba(5,6,10,0.98) 100%)',
        }}
      />

      {/* Phase content */}
      <div className="pointer-events-none relative z-10 flex items-center justify-center px-6 text-center">
        {/* Dark phase — nothing */}
        {phase === 'dark' && null}

        {/* Reconstruct — particles gathering */}
        {phase === 'reconstruct' && (
          <div className="text-center">
            <p
              className="animate-fade-up font-body text-sm text-slate-500"
              style={{ animationDelay: '1s' }}
            >
              كل ما رأيته… يعود.
            </p>
          </div>
        )}

        {/* Collapse — everything disappears */}
        {phase === 'collapse' && (
          <div className="text-center">
            <p
              className="animate-fade-up font-body text-sm text-slate-600"
            >
              ثم يختفي.
            </p>
          </div>
        )}

        {/* Silence — nothing */}
        {phase === 'silence' && null}

        {/* Creator reveal */}
        {(phase === 'creator' || phase === 'statement') && (
          <div className="flex flex-col items-center gap-6">
            <span
              className="animate-fade-up eyebrow"
              style={{ animationDelay: '0.3s' }}
            >
              فكرة وتنفيذ
            </span>
            <h1
              className="animate-fade-up font-display text-4xl font-extrabold text-gradient-teal md:text-6xl"
              style={{ animationDelay: '0.8s' }}
            >
              الطالب يوسف عادل
            </h1>
            <p
              className="animate-fade-up font-body text-sm text-slate-400 md:text-base"
              style={{ animationDelay: '1.2s' }}
            >
              صاحب الفكرة والتصور والتنفيذ
            </p>

            {phase === 'statement' && (
              <div
                className="animate-fade-up mt-8 max-w-2xl space-y-4"
                style={{ animationDelay: '0.5s' }}
              >
                <p className="font-body text-base leading-relaxed text-slate-300 md:text-lg">
                  بدأت هذه الفكرة من إيماني بأن الطالب ليس مجرد شخص يتلقى المعرفة.
                </p>
                <p className="font-body text-base leading-relaxed text-slate-400 md:text-lg">
                  كل طالب لديه شيء يستحق أن يُسمع. شيء يستطيع أن يشرحه. خبرة يستطيع أن يشاركها.
                  ومهارة يمكن أن تكون بالنسبة لشخص آخر بداية جديدة.
                </p>
                <p className="font-display text-xl font-extrabold text-gradient-teal md:text-2xl">
                  نتعلم هي محاولة لتحويل هذا الاحتمال إلى واقع.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Final network — particles return */}
        {phase === 'finalNet' && (
          <p
            className="animate-fade-up font-body text-sm text-slate-500"
            style={{ animationDelay: '0.5s' }}
          >
            المعرفة لا تتوقف عند من يعرفها.
          </p>
        )}

        {/* نتعلم word formed by particles */}
        {phase === 'netWord' && (
          <div className="text-center">
            <p
              className="animate-fade-up mb-8 font-body text-base text-slate-400 md:text-lg"
              style={{ animationDelay: '1.5s' }}
            >
              تبدأ عندما يشاركها.
            </p>
          </div>
        )}

        {/* CONNECT / SHARE / LEARN sequence */}
        {(phase === 'connect' || phase === 'share' || phase === 'learn') && (
          <div className="flex flex-col items-center gap-6">
            <h2
              key={phase}
              className="animate-scale-in font-mono text-4xl font-bold tracking-widest text-gradient-teal md:text-6xl"
            >
              {phase === 'connect' && 'CONNECT'}
              {phase === 'share' && 'SHARE'}
              {phase === 'learn' && 'LEARN'}
            </h2>
          </div>
        )}

        {/* Merged — CONNECT • SHARE • LEARN */}
        {phase === 'merged' && (
          <div className="flex flex-col items-center gap-4">
            <h2 className="animate-fade-up font-mono text-2xl font-bold tracking-widest text-gradient-teal md:text-4xl">
              CONNECT <span className="text-teal-600">•</span> SHARE <span className="text-teal-600">•</span> LEARN
            </h2>
          </div>
        )}

        {/* Arabic merged — نتصل • نتبادل • نتعلم */}
        {phase === 'arabicMerged' && (
          <div className="flex flex-col items-center gap-6">
            <h2 className="animate-fade-up font-display text-3xl font-extrabold text-gradient-teal md:text-5xl">
              نتصل <span className="text-teal-600">•</span> نتبادل <span className="text-teal-600">•</span> نتعلم
            </h2>
          </div>
        )}

        {/* Disappear — single point */}
        {phase === 'disappear' && (
          <div className="flex flex-col items-center gap-6">
            <div
              className="h-2 w-2 rounded-full bg-teal-300"
              style={{ boxShadow: '0 0 20px 6px rgba(103,232,249,0.5)', animation: 'pulse-glow 2s ease-in-out infinite' }}
            />
          </div>
        )}

        {/* نبدأ. */}
        {phase === 'finalWord' && (
          <div className="flex flex-col items-center gap-4">
            <h2 className="animate-scale-in font-display text-5xl font-extrabold text-gradient-teal md:text-7xl">
              نبدأ.
            </h2>
          </div>
        )}

        {/* BEGIN. */}
        {phase === 'begin' && (
          <div className="flex flex-col items-center gap-4">
            <h2 className="animate-fade-up font-display text-5xl font-extrabold text-gradient-teal md:text-7xl">
              نبدأ.
            </h2>
            <p
              className="animate-fade-up font-mono text-sm tracking-widest text-slate-500"
              style={{ animationDelay: '0.5s' }}
            >
              BEGIN.
            </p>
          </div>
        )}
      </div>

      {/* Restart button */}
      {phase === 'restart' && (
        <div className="pointer-events-auto relative z-20 flex flex-col items-center gap-8">
          <h2 className="font-display text-5xl font-extrabold text-gradient-teal md:text-7xl">
            نبدأ.
          </h2>
          <p className="font-mono text-sm tracking-widest text-slate-500">BEGIN.</p>
          <button
            onClick={onRestart}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute inset-0 glass-strong rounded-full" />
            <span className="relative font-display text-lg font-bold text-teal-100">
              أعد التجربة
            </span>
            <svg
              className="relative h-5 w-5 text-teal-300 transition-transform duration-500 group-hover:rotate-180"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path d="M4 10 A6 6 0 1 1 10 16 M4 10 L1.5 7.5 M4 10 L6.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Minimal footer */}
          <div className="mt-16 text-center">
            <p className="mb-1 font-display text-sm text-slate-500">نتعلم</p>
            <p className="font-mono text-xs text-slate-600">فكرة وتنفيذ الطالب يوسف عادل</p>
            <p className="mt-2 font-body text-xs text-slate-700">المعرفة أقوى عندما نتبادلها.</p>
          </div>
        </div>
      )}
    </div>
  );
};
