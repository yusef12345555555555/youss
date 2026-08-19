/**
 * FuturePage — THE FUTURE KNOWLEDGE CITY
 *
 * The biggest visual chapter. The camera pulls backward from the small network
 * to reveal a futuristic city where buildings represent knowledge communities.
 * Different zones (Technology, Design, Business, etc.) contain thousands of
 * student connections. The city illuminates as the user scrolls, showing
 * the vision of a world connected by shared knowledge.
 *
 * Visual concept: a distant cityscape at night, with luminous zones that
 * gradually light up. Not buildings — knowledge communities. Connections
 * form bridges between areas. The final vision shows the entire city
 * illuminated.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField, type ParticleFieldHandle } from '@/components/particles/ParticleField';
import { useReveal, useScrollProgress } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (indigo — "the knowledge city")
const FUTURE_PALETTE = [
  { r: 129, g: 140, b: 248 }, // indigo-400
  { r: 165, g: 180, b: 252 }, // indigo-300
  { r: 199, g: 210, b: 254 }, // indigo-200
  { r: 251, g: 191, b: 36 }, // amber-400 (lit "windows" accent among the city grid)
];

interface FuturePageProps {
  onNavigate: (id: ChapterId) => void;
}

const CITY_ZONES = [
  { id: 'tech', name: 'Technology', x: 15, y: 35, color: '#22d3ee' },
  { id: 'design', name: 'Design', x: 38, y: 20, color: '#a5f3fc' },
  { id: 'business', name: 'Business', x: 62, y: 35, color: '#fbbf24' },
  { id: 'languages', name: 'Languages', x: 85, y: 25, color: '#93c5fd' },
  { id: 'ai', name: 'Artificial Intelligence', x: 25, y: 65, color: '#67e8f9' },
  { id: 'media', name: 'Media', x: 50, y: 55, color: '#fcd34d' },
  { id: 'science', name: 'Science', x: 75, y: 65, color: '#60a5fa' },
  { id: 'entrepreneurship', name: 'Entrepreneurship', x: 50, y: 80, color: '#f59e0b' },
];

export const FuturePage: React.FC<FuturePageProps> = ({ onNavigate }) => {
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const [cityLit, setCityLit] = useState(0);
  const { ref: cityRef, progress } = useScrollProgress<HTMLDivElement>();

  useEffect(() => {
    setCityLit(Math.min(Math.floor(progress * CITY_ZONES.length + 1), CITY_ZONES.length));
    if (progress > 0.3) fieldRef.current?.setDensity(150);
  }, [progress]);

  return (
    <div className="theme-indigo relative">
      {/* Background — vast, distant */}
      <div className="fixed inset-0 z-0">
        <ParticleField
          handleRef={fieldRef}
          count={120}
          connectDistance={95}
          speed={0.1}
          variant="grid"
          palette={FUTURE_PALETTE}
          ambient
          className="absolute inset-0"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(79,70,229,0.1) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 0%, rgba(129,140,248,0.05) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل السابع — المستقبل</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl lg:text-7xl">
            تخيل جامعة
            <br />
            <span className="text-gradient-teal">لا تعرف فيها فقط ما تستطيع أنت أن تتعلمه.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <h2 className="font-display text-2xl font-extrabold text-slate-300 md:text-4xl">
            بل تعرف <span className="text-gradient-teal">من يستطيع أن يعلمك.</span>
          </h2>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">المدينة المعرفية</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== THE CITY ===== */}
      <section ref={cityRef} className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">المدينة المعرفية</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                ثماني مناطق.
                <br />
                <span className="text-gradient-teal">مجتمع واحد.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-slate-400 md:text-lg">
                كل منطقة في المدينة تمثل مجتمعًا معرفيًا. الطلاب يتحركون بين المناطق. الاتصالات
                تُكوّن جسورًا بين التخصصات. المدينة تنمو مع كل تبادل.
              </p>
            </div>
          </RevealBlock>

          {/* City visualization */}
          <RevealBlock delay={1}>
            <div className="relative h-[500px] w-full overflow-hidden rounded-3xl border border-white/5 bg-ink-100/30 md:h-[600px]">
              {/* Horizon gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to bottom, transparent 60%, rgba(8,145,178,0.06) 85%, rgba(5,6,10,0.4) 100%)',
                }}
              />

              {/* Connection bridges between zones */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {CITY_ZONES.map((z1, i) =>
                  CITY_ZONES.slice(i + 1).map((z2, j) => {
                    const dist = Math.hypot(z1.x - z2.x, z1.y - z2.y);
                    if (dist > 40) return null;
                    return (
                      <line
                        key={`${i}-${j}`}
                        x1={z1.x}
                        y1={z1.y}
                        x2={z2.x}
                        y2={z2.y}
                        stroke="rgba(34,211,238,0.08)"
                        strokeWidth="0.15"
                        strokeDasharray="0.5 0.5"
                      />
                    );
                  }),
                )}
              </svg>

              {/* Zone nodes */}
              {CITY_ZONES.map((zone, i) => {
                const isLit = i < cityLit;
                return (
                  <div
                    key={zone.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                    style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  >
                    {/* Zone glow */}
                    <div
                      className="absolute -inset-12 rounded-full blur-2xl"
                      style={{
                        background: zone.color,
                        opacity: isLit ? 0.12 : 0.02,
                        transition: 'opacity 1s ease',
                      }}
                    />
                    {/* Zone core */}
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-700 md:h-16 md:w-16 ${
                          isLit ? 'glass-strong ring-2' : 'glass ring-1 ring-white/5'
                        }`}
                        style={{
                          boxShadow: isLit ? `0 0 24px ${zone.color}30` : 'none',
                          '--tw-ring-color': isLit ? `${zone.color}40` : 'rgba(255,255,255,0.05)',
                        } as React.CSSProperties}
                      >
                        <div
                          className="h-3 w-3 rounded-full transition-all duration-700 md:h-4 md:w-4"
                          style={{
                            background: isLit ? zone.color : '#2d3548',
                            boxShadow: isLit ? `0 0 12px ${zone.color}80` : 'none',
                          }}
                        />
                      </div>
                      {/* Zone label */}
                      <span
                        className="mt-2 font-mono text-[10px] transition-all duration-700 md:text-xs"
                        style={{
                          color: isLit ? zone.color : '#475569',
                          opacity: isLit ? 0.9 : 0.3,
                        }}
                      >
                        {zone.name}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Floating student particles between zones */}
              {[...Array(25)].map((_, i) => {
                const x = 5 + (i * 3.7) % 90;
                const y = 10 + (i * 6.1) % 80;
                return (
                  <div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-teal-400/40"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animation: `float-soft ${5 + (i % 4)}s ease-in-out ${i * 0.2}s infinite`,
                      opacity: cityLit > 3 ? 0.6 : 0.2,
                      transition: 'opacity 1s ease',
                    }}
                  />
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== FUTURE COPY ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                اليوم قد تكون المعرفة موزعة بين آلاف الطلاب.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                غدًا يمكن أن تصبح هذه المعرفة شبكة واحدة.
              </p>
              <div className="space-y-2 pt-4">
                <p className="font-body text-base leading-relaxed text-slate-500 md:text-lg">
                  طالب من قسم مختلف.
                </p>
                <p className="font-body text-base leading-relaxed text-slate-500 md:text-lg">
                  جامعة مختلفة.
                </p>
                <p className="font-body text-base leading-relaxed text-slate-500 md:text-lg">
                  تخصص مختلف.
                </p>
                <p className="font-body text-base leading-relaxed text-slate-500 md:text-lg">
                  خبرة مختلفة.
                </p>
              </div>
              <p className="pt-4 font-body text-lg leading-relaxed text-teal-200 md:text-xl">
                لكن يجمعهم شيء واحد: الرغبة في أن يتعلموا وأن يشاركوا ما يعرفونه.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={1}>
            <div className="mt-16 text-center">
              <h3 className="mb-4 font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                هذه ليست مجرد منصة.
              </h3>
              <h3 className="font-display text-3xl font-extrabold text-gradient-teal md:text-5xl">
                إنها طريقة مختلفة لرؤية المعرفة.
              </h3>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== VISION — illumination ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <div className="mb-16">
            <span className="eyebrow mb-4 block">الرؤية</span>
          </div>
        </RevealBlock>

        {/* Illumination visualization */}
        <RevealBlock delay={1}>
          <div className="relative mb-16 h-64 w-full max-w-2xl">
            <VisionIllumination progress={progress} />
          </div>
        </RevealBlock>

        <RevealBlock delay={2}>
          <h3 className="mb-8 font-display text-2xl font-extrabold leading-tight text-slate-50 md:text-4xl">
            كلما شارك شخص معرفته…
            <br />
            <span className="text-gradient-teal">أضاء طريقًا لشخص آخر.</span>
          </h3>
        </RevealBlock>

        <RevealBlock delay={3}>
          <h3 className="font-display text-2xl font-extrabold text-gradient-teal md:text-4xl">
            وهكذا يمكن أن تبدأ شبكة معرفة حقيقية.
          </h3>
        </RevealBlock>

        {/* CTA */}
        <RevealBlock delay={4}>
          <div className="mt-16">
            <button
              onClick={() => onNavigate('story')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                القصة وراء الفكرة
              </span>
              <svg className="relative h-5 w-5 text-teal-300 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none">
                <path d="M16 10 L5 10 M10 5 L5 10 L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
};

/* ===== Vision Illumination ===== */
const VisionIllumination: React.FC<{ progress: number }> = ({ progress }) => {
  const lightsOn = Math.min(Math.floor(progress * 50), 50);
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 400 200" className="h-full w-full">
        {/* Distant city silhouette */}
        {[...Array(12)].map((_, i) => {
          const x = 20 + i * 32;
          const h = 30 + (i % 4) * 20;
          const isLit = i < lightsOn / 4;
          return (
            <g key={i}>
              <rect
                x={x}
                y={200 - h}
                width="24"
                height={h}
                fill="#0e1119"
                stroke="rgba(34,211,238,0.1)"
                strokeWidth="0.5"
              />
              {/* Windows */}
              {[...Array(Math.floor(h / 15))].map((_, j) => (
                <rect
                  key={j}
                  x={x + 4}
                  y={200 - h + 4 + j * 12}
                  width="4"
                  height="4"
                  fill={isLit ? '#22d3ee' : '#1e2433'}
                  opacity={isLit ? 0.8 : 0.2}
                  style={{ transition: 'opacity 0.5s ease' }}
                />
              ))}
            </g>
          );
        })}
        {/* Ground glow */}
        <rect x="0" y="195" width="400" height="5" fill="url(#ground-glow)" opacity={progress > 0.5 ? 0.3 : 0.1} style={{ transition: 'opacity 1s ease' }} />
        <defs>
          <linearGradient id="ground-glow" x1="0" y1="0" x2="400" y2="0">
            <stop stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.4" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

/* ===== Helpers ===== */
const RevealBlock: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 | 3 | 4 }> = ({
  children,
  delay = 0,
}) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : '';
  return (
    <div ref={ref} className={`reveal ${delayClass} ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
};
