/**
 * ExchangePage — THE EXCHANGE ROOM
 *
 * The camera zooms into one connection from the Knowledge Network.
 * We enter a digital meeting space with two students (يوسف and أحمد).
 * Skills float spatially around each student. The system discovers the
 * reciprocal relationship, then knowledge particles flow between them.
 *
 * Visual concept: a warm, intimate digital space — not the cold observatory
 * or the massive network. Two student entities face each other. Knowledge
 * transfers as subtle particle streams, not energy beams. Both students
 * grow brighter as they gain new skills.
 */

import { useEffect, useState } from 'react';
import { ParticleField } from '@/components/particles/ParticleField';
import { useReveal } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (warm orange — "the exchange")
const EXCHANGE_PALETTE = [
  { r: 251, g: 146, b: 60 }, // orange-400
  { r: 253, g: 186, b: 116 }, // orange-300
  { r: 254, g: 215, b: 170 }, // orange-200
  { r: 249, g: 115, b: 22 }, // orange-500
];

interface ExchangePageProps {
  onNavigate: (id: ChapterId) => void;
}

type ExchangePhase = 'intro' | 'discover' | 'transfer' | 'complete';

export const ExchangePage: React.FC<ExchangePageProps> = ({ onNavigate }) => {
  const [phase, setPhase] = useState<ExchangePhase>('intro');
  const [transferStarted, setTransferStarted] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    if (!sectionVisible) return;
    const t1 = setTimeout(() => setPhase('discover'), 800);
    const t2 = setTimeout(() => {
      setPhase('transfer');
      setTransferStarted(true);
    }, 2800);
    const t3 = setTimeout(() => setPhase('complete'), 5500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [sectionVisible]);

  return (
    <div className="theme-orange relative">
      {/* Background — warmer, more intimate */}
      <div className="fixed inset-0 z-0">
        <ParticleField count={80} connectDistance={65} speed={0.08} variant="bridge" palette={EXCHANGE_PALETTE} ambient className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(251,146,60,0.05) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 50% 50%, rgba(251,191,36,0.03) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل الخامس — الطالب × الطالب</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            كل اتصال
            <br />
            <span className="text-gradient-teal">يبدأ بشخصين.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <div className="max-w-2xl space-y-4">
            <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
              شخص لديه شيء يستطيع أن يقدمه.
            </p>
            <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              وشخص لديه شيء يبحث عنه.
            </p>
            <p className="font-body text-lg leading-relaxed text-teal-200 md:text-xl">
              وفي بعض الأحيان… يكون كل واحد منهما هو الشخص الذي يحتاجه الآخر.
            </p>
          </div>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">غرفة التبادل</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== THE EXCHANGE ROOM ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <SectionTrigger onVisible={setSectionVisible} />

        <div className="mx-auto max-w-6xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">غرفة التبادل</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                شخصان. مهارتان. تبادل واحد.
              </h2>
            </div>
          </RevealBlock>

          {/* The exchange visualization */}
          <RevealBlock delay={1}>
            <div className="relative">
              {/* Desktop layout: two students on opposite sides */}
              <div className="relative grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_auto_1fr] md:gap-4">
                {/* يوسف — right side (RTL) */}
                <ExchangeStudent
                  name="يوسف"
                  knows={['Excel', 'محاسبة', 'تحليل بيانات']}
                  wants={['UI/UX']}
                  accent="teal"
                  side="right"
                  phase={phase}
                  transferStarted={transferStarted}
                />

                {/* Center — the exchange */}
                <div className="relative flex h-64 items-center justify-center md:h-80 md:w-48">
                  <ExchangeCenter phase={phase} />
                </div>

                {/* أحمد — left side (RTL) */}
                <ExchangeStudent
                  name="أحمد"
                  knows={['UI/UX', 'Photoshop', 'Branding']}
                  wants={['Excel']}
                  accent="amber"
                  side="left"
                  phase={phase}
                  transferStarted={transferStarted}
                />
              </div>
            </div>
          </RevealBlock>

          {/* Discovery statements */}
          {phase === 'discover' && (
            <RevealBlock>
              <div className="mt-16 text-center">
                <h3 className="mb-4 font-display text-2xl font-extrabold text-slate-50 md:text-4xl">
                  هناك شيء مشترك.
                </h3>
                <p className="font-display text-lg font-bold text-teal-200 md:text-2xl">
                  كلاهما يملك ما يحتاجه الآخر.
                </p>
              </div>
            </RevealBlock>
          )}

          {phase === 'complete' && (
            <>
              <RevealBlock>
                <div className="mt-16 text-center">
                  <div className="mb-6 flex items-center justify-center gap-4">
                    <span className="font-display text-2xl font-extrabold text-gradient-teal md:text-4xl">
                      تبادل معرفة
                    </span>
                    <span className="font-mono text-sm text-teal-400 md:text-base">EXCHANGE</span>
                  </div>
                </div>
              </RevealBlock>
              <RevealBlock delay={1}>
                <div className="mt-8 flex flex-col items-center gap-3 text-center">
                  <p className="font-body text-base text-teal-200 md:text-lg">
                    يوسف تعلّم مهارة جديدة.
                  </p>
                  <p className="font-body text-base text-amber-200 md:text-lg">
                    أحمد تعلّم مهارة جديدة.
                  </p>
                </div>
              </RevealBlock>
              <RevealBlock delay={2}>
                <div className="mt-10 text-center">
                  <h3 className="font-display text-2xl font-extrabold text-slate-50 md:text-4xl">
                    لم يخرج أحدهما خاسرًا.
                  </h3>
                  <p className="mt-2 font-display text-2xl font-extrabold text-gradient-teal md:text-4xl">
                    كلاهما خرج بشيء جديد.
                  </p>
                </div>
              </RevealBlock>
            </>
          )}
        </div>
      </section>

      {/* ===== MAIN MESSAGE ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="text-center">
              <h2 className="mb-10 font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                التعليم لا يفقد قيمته
                <br />
                <span className="text-gradient-teal">عندما تشاركه.</span>
              </h2>
            </div>
          </RevealBlock>
          <RevealBlock delay={1}>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                على العكس. عندما تعلّم شخصًا شيئًا تعرفه، فأنت لا تفقد معرفتك.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                أنت تمنحها فرصة لأن تكبر.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                وعندما تتعلم من شخص آخر، فأنت لا تأخذ منه شيئًا.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                أنت تضيف إلى نفسك شيئًا جديدًا.
              </p>
            </div>
          </RevealBlock>
          <RevealBlock delay={2}>
            <h3 className="mt-12 text-center font-display text-3xl font-extrabold text-gradient-teal md:text-5xl">
              وهكذا تتحرك المعرفة.
            </h3>
          </RevealBlock>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <RevealBlock>
            <p className="mb-8 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              لكن ماذا يحدث بعد أن يكتسب الطالب مهارة جديدة؟
            </p>
          </RevealBlock>
          <RevealBlock delay={1}>
            <button
              onClick={() => onNavigate('impact')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                شاهد الأثر
              </span>
              <svg className="relative h-5 w-5 text-teal-300 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none">
                <path d="M16 10 L5 10 M10 5 L5 10 L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
};

/* ===== Exchange Student — spatial profile, not a card ===== */
const ExchangeStudent: React.FC<{
  name: string;
  knows: string[];
  wants: string[];
  accent: 'teal' | 'amber';
  side: 'left' | 'right';
  phase: ExchangePhase;
  transferStarted: boolean;
}> = ({ name, knows, wants, accent, side, phase, transferStarted }) => {
  const accentColor = accent === 'teal' ? '#22d3ee' : '#fbbf24';
  const accentText = accent === 'teal' ? 'text-teal-300' : 'text-amber-300';
  const accentBg = accent === 'teal' ? 'bg-teal-400/10' : 'bg-amber-400/10';
  const accentRing = accent === 'teal' ? 'ring-teal-400/40' : 'ring-amber-400/40';
  const isActive = phase === 'transfer' || phase === 'complete';

  return (
    <div className="relative flex flex-col items-center">
      {/* Student entity */}
      <div className="relative mb-6">
        {/* Ambient glow */}
        <div
          className="absolute -inset-8 rounded-full blur-2xl"
          style={{
            background: `${accentColor}15`,
            animation: 'breathe 4s ease-in-out infinite',
            opacity: isActive ? 0.8 : 0.4,
            transition: 'opacity 1s ease',
          }}
        />
        {/* Core entity */}
        <div
          className={`relative flex h-24 w-24 items-center justify-center rounded-full ${accentBg} ring-2 ${accentRing} transition-all duration-700 md:h-32 md:w-32`}
          style={{
            boxShadow: isActive ? `0 0 40px ${accentColor}30` : 'none',
            transform: isActive ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          {/* Inner node */}
          <div
            className="h-6 w-6 rounded-full transition-all duration-700 md:h-8 md:w-8"
            style={{
              background: accentColor,
              boxShadow: `0 0 20px ${accentColor}80`,
              opacity: isActive ? 1 : 0.6,
            }}
          />
          {/* Orbiting skill particles */}
          {knows.map((_, i) => {
            const angle = (i / knows.length) * Math.PI * 2;
            const r = 50;
            return (
              <span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{
                  background: accentColor,
                  left: `calc(50% + ${Math.cos(angle) * r}px)`,
                  top: `calc(50% + ${Math.sin(angle) * r}px)`,
                  transform: 'translate(-50%, -50%)',
                  opacity: isActive ? 0.8 : 0.3,
                  transition: 'opacity 1s ease',
                  animation: `float-soft ${5 + i}s ease-in-out infinite`,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Name */}
      <h3 className="mb-4 font-display text-2xl font-extrabold text-slate-50 md:text-3xl">{name}</h3>

      {/* Skills floating spatially */}
      <div className="space-y-3 text-center">
        <div>
          <span className={`mb-2 block font-mono text-xs ${accentText}`}>أستطيع تعليم</span>
          <div className="flex flex-wrap justify-center gap-2">
            {knows.map((skill, i) => {
              // The skill being transferred away
              const isTransferring =
                transferStarted &&
                ((accent === 'teal' && skill === 'Excel') ||
                  (accent === 'amber' && skill === 'UI/UX'));
              return (
                <span
                  key={skill}
                  className="glass rounded-full px-3 py-1.5 font-mono text-xs text-slate-300 transition-all duration-700"
                  style={{
                    opacity: isTransferring ? 0.4 : 1,
                    transform: isTransferring
                      ? `translateX(${side === 'right' ? '-' : ''}20px) scale(0.9)`
                      : 'translateX(0) scale(1)',
                    transitionDelay: `${i * 50}ms`,
                  }}
                >
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
        <div>
          <span className="mb-2 block font-mono text-xs text-slate-500">أريد تعلم</span>
          <div className="flex flex-wrap justify-center gap-2">
            {wants.map((skill) => {
              // The skill being received
              const isReceiving =
                phase === 'complete' &&
                ((accent === 'teal' && skill === 'UI/UX') ||
                  (accent === 'amber' && skill === 'Excel'));
              return (
                <span
                  key={skill}
                  className="rounded-full px-3 py-1.5 font-mono text-xs transition-all duration-700"
                  style={{
                    background: isReceiving ? `${accentColor}20` : 'rgba(255,255,255,0.03)',
                    color: isReceiving ? accentColor : '#94a3b8',
                    border: isReceiving ? `1px solid ${accentColor}50` : '1px solid rgba(255,255,255,0.06)',
                    boxShadow: isReceiving ? `0 0 16px ${accentColor}30` : 'none',
                    transform: isReceiving ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ===== Exchange Center — the transfer visualization ===== */
const ExchangeCenter: React.FC<{ phase: ExchangePhase }> = ({ phase }) => {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 300" className="h-full w-full" fill="none">
        {/* Connection line */}
        {phase !== 'intro' && (
          <line
            x1="200"
            y1="150"
            x2="0"
            y2="150"
            stroke="url(#exchange-line)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            style={{ animation: 'drift-line 2s linear infinite' }}
          />
        )}

        {/* Knowledge particles — Excel flowing right-to-left (يوسف → أحمد) */}
        {phase === 'transfer' || phase === 'complete' ? (
          <>
            {[0, 1, 2, 3].map((i) => (
              <circle key={`r2l-${i}`} r="3" fill="#22d3ee" opacity="0.8">
                <animate attributeName="cx" values="200;0" dur="2.5s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                <animate attributeName="cy" values="150;150" dur="2.5s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0;0.8;0.8;0" dur="2.5s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
              </circle>
            ))}
            {/* UI/UX flowing left-to-right (أحمد → يوسف) */}
            {[0, 1, 2, 3].map((i) => (
              <circle key={`l2r-${i}`} r="3" fill="#fbbf24" opacity="0.8">
                <animate attributeName="cx" values="0;200" dur="2.5s" begin={`${i * 0.5 + 0.3}s`} repeatCount="indefinite" />
                <animate attributeName="cy" values="150;150" dur="2.5s" begin={`${i * 0.5 + 0.3}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0;0.8;0.8;0" dur="2.5s" begin={`${i * 0.5 + 0.3}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </>
        ) : null}

        {/* Center pulse */}
        {phase === 'discover' && (
          <circle cx="100" cy="150" r="8" fill="#22d3ee" opacity="0.4">
            <animate attributeName="r" values="8;20;8" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite" />
          </circle>
        )}
        {phase === 'complete' && (
          <circle cx="100" cy="150" r="12" fill="#22d3ee" opacity="0.6" style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.5))' }} />
        )}

        <defs>
          <linearGradient id="exchange-line" x1="200" y1="150" x2="0" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

/* ===== Helpers ===== */
const SectionTrigger: React.FC<{ onVisible: (v: boolean) => void }> = ({ onVisible }) => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.25 });
  useEffect(() => {
    onVisible(visible);
  }, [visible, onVisible]);
  return <div ref={ref} className="absolute top-0 h-2 w-full" />;
};

const RevealBlock: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 }> = ({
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
