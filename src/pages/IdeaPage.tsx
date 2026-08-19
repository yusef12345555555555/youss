/**
 * IdeaPage — THE MATCH ENGINE
 *
 * The user enters the engine behind نتعلم. Two students (يوسف and أحمد)
 * are shown with their skills. Skills float as elements, then move toward
 * the center as the system discovers the reciprocal relationship.
 *
 * Interactive demo: the user can select skills for two students and watch
 * the system recognize a valid exchange.
 *
 * Visual concept: a spatial interface with two student panels on opposite
 * sides, skills as floating glass pills, and a central MATCH reveal with
 * a luminous connection forming between them.
 */

import { useEffect, useState } from 'react';
import { ParticleField } from '@/components/particles/ParticleField';
import { useReveal } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (violet — "discovery / match")
const IDEA_PALETTE = [
  { r: 167, g: 139, b: 250 }, // violet-400
  { r: 196, g: 181, b: 253 }, // violet-300
  { r: 221, g: 214, b: 254 }, // violet-200
  { r: 147, g: 197, b: 253 }, // blue-300
];

interface IdeaPageProps {
  onNavigate: (id: ChapterId) => void;
}

// The predefined match story
const YOUSEF_KNOWS = ['Excel', 'محاسبة', 'تحليل بيانات'];
const YOUSEF_WANTS = ['UI/UX'];
const AHMED_KNOWS = ['UI/UX', 'Photoshop', 'Branding'];
const AHMED_WANTS = ['Excel'];

// Interactive demo skill pool
const SKILL_POOL = [
  'تصميم', 'تسويق', 'برمجة', 'محاسبة', 'Excel', 'UI/UX',
  'تسويق', 'تصميم', 'برمجة', 'لغات', 'ذكاء اصطناعي', 'تحليل بيانات',
];

type MatchPhase = 'separated' | 'floating' | 'converging' | 'found' | 'match';

export const IdeaPage: React.FC<IdeaPageProps> = ({ onNavigate }) => {
  const [phase, setPhase] = useState<MatchPhase>('separated');
  const [sectionVisible, setSectionVisible] = useState(false);

  // Auto-advance the match animation when section is visible
  useEffect(() => {
    if (!sectionVisible) return;
    const sequence: { phase: MatchPhase; delay: number }[] = [
      { phase: 'floating', delay: 600 },
      { phase: 'converging', delay: 2000 },
      { phase: 'found', delay: 3500 },
      { phase: 'match', delay: 5000 },
    ];
    const timers = sequence.map(({ phase: p, delay }) =>
      window.setTimeout(() => setPhase(p), delay),
    );
    return () => timers.forEach(clearTimeout);
  }, [sectionVisible]);

  return (
    <div className="theme-violet relative">
      {/* Background — calmer, more focused than problem page */}
      <div className="fixed inset-0 z-0">
        <ParticleField count={70} connectDistance={75} speed={0.1} variant="bridge" palette={IDEA_PALETTE} ambient className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34,211,238,0.05) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل الثاني — الفكرة</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            ماذا لو وجدنا
            <br />
            <span className="text-gradient-teal">نقطة الالتقاء؟</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            نتعلم لا تبحث فقط عن شخص يعرف ما تريد تعلمه. هي تبحث عن العلاقة التي يستطيع فيها
            الطرفان أن يضيف كل منهما شيئًا إلى الآخر.
          </p>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">المحرك</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== THE MATCH ENGINE — يوسف × أحمد ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <SectionVisibilityTrigger onVisible={setSectionVisible} />

        <div className="mx-auto max-w-6xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">المحرك</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                نقطة الالتقاء
              </h2>
            </div>
          </RevealBlock>

          {/* The match visualization */}
          <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-4">
            {/* يوسف */}
            <StudentPanel
              name="يوسف"
              knows={YOUSEF_KNOWS}
              wants={YOUSEF_WANTS}
              side="right"
              phase={phase}
              accent="teal"
            />

            {/* Center — the match reveal */}
            <div className="relative flex h-48 items-center justify-center md:h-64 md:w-48">
              {/* Connection line */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 200" fill="none">
                {phase === 'converging' || phase === 'found' || phase === 'match' ? (
                  <line
                    x1="200"
                    y1="100"
                    x2="0"
                    y2="100"
                    stroke="url(#match-line)"
                    strokeWidth="2"
                    strokeDasharray="200"
                    style={{
                      animation: 'drift-line 1.5s ease-out forwards',
                      filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.5))',
                    }}
                  />
                ) : null}
                <defs>
                  <linearGradient id="match-line" x1="200" y1="100" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#22d3ee" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* MATCH label */}
              {phase === 'match' && (
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div
                    className="absolute -inset-8 rounded-full bg-teal-400/10 blur-2xl"
                    style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
                  />
                  <span className="relative font-mono text-3xl font-bold tracking-widest text-gradient-teal md:text-5xl">
                    MATCH
                  </span>
                  <span className="relative font-display text-sm font-medium text-teal-200 md:text-base">
                    تبادل معرفة حقيقي
                  </span>
                </div>
              )}

              {/* Phase labels before match */}
              {phase === 'found' && (
                <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                  <p className="font-display text-sm font-bold text-teal-200 md:text-base">
                    يوسف يستطيع تعليم أحمد.
                  </p>
                  <p className="font-display text-sm font-bold text-teal-200 md:text-base">
                    وأحمد يستطيع تعليم يوسف.
                  </p>
                </div>
              )}

              {phase === 'separated' && (
                <div className="flex flex-col items-center gap-2 text-center">
                  <span className="font-mono text-xs text-slate-600">بانتظار الالتقاء…</span>
                </div>
              )}
            </div>

            {/* أحمد */}
            <StudentPanel
              name="أحمد"
              knows={AHMED_KNOWS}
              wants={AHMED_WANTS}
              side="left"
              phase={phase}
              accent="amber"
            />
          </div>

          {/* The discovery statement */}
          {(phase === 'found' || phase === 'match') && (
            <RevealBlock>
              <div className="mt-16 text-center">
                <h3 className="font-display text-2xl font-extrabold text-slate-50 md:text-4xl">
                  <span className="text-gradient-teal">وجدنا نقطة الالتقاء.</span>
                </h3>
              </div>
            </RevealBlock>
          )}
        </div>
      </section>

      {/* ===== MAIN EXPLANATION ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="text-center">
              <h2 className="mb-10 font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                نتعلم لا تبحث فقط عن شخص
                <br />
                <span className="text-gradient-teal">يعرف ما تريد تعلمه.</span>
              </h2>
            </div>
          </RevealBlock>
          <RevealBlock delay={1}>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                هي تبحث عن العلاقة التي يستطيع فيها الطرفان أن يضيف كل منهما شيئًا إلى الآخر.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                لأن أفضل تجربة تعليمية ليست دائمًا أن تجلس أمام شخص يملك الإجابة.
              </p>
              <p className="font-body text-lg leading-relaxed text-teal-200 md:text-xl">
                أحيانًا تكون أفضل تجربة هي أن تكتشف أن ما تبحث عنه موجود لدى شخص يبحث في نفس
                اللحظة عن شيء تستطيع أنت تقديمه.
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== INTERACTIVE MATCHING DEMO ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <InteractiveMatchDemo />
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <RevealBlock>
            <p className="mb-8 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              عندما يحدث التبادل، تبدأ الرحلة.
            </p>
          </RevealBlock>
          <RevealBlock delay={1}>
            <button
              onClick={() => onNavigate('how')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                كيف تبدأ الرحلة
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

/* ===== Student Panel ===== */
const StudentPanel: React.FC<{
  name: string;
  knows: string[];
  wants: string[];
  side: 'left' | 'right';
  phase: MatchPhase;
  accent: 'teal' | 'amber';
}> = ({ name, knows, wants, side, phase, accent }) => {
  const accentColor = accent === 'teal' ? 'teal' : 'amber';
  const isActive = phase !== 'separated';

  return (
    <div
      className={`relative transition-all duration-700 ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-60'
      }`}
    >
      <div className={`glass-strong rounded-2xl p-6 md:p-8 ${isActive ? 'glow-ring' : ''}`}>
        <div className="mb-6 text-center">
          {/* Student node visualization */}
          <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full ${
                accentColor === 'teal' ? 'bg-teal-400/10' : 'bg-amber-400/10'
              } blur-md`}
              style={{ animation: 'breathe 3s ease-in-out infinite' }}
            />
            <div
              className={`relative flex h-16 w-16 items-center justify-center rounded-full ${
                accentColor === 'teal'
                  ? 'bg-teal-500/10 ring-2 ring-teal-400/40'
                  : 'bg-amber-500/10 ring-2 ring-amber-400/40'
              }`}
            >
              <span
                className={`font-display text-lg font-bold ${
                  accentColor === 'teal' ? 'text-teal-200' : 'text-amber-200'
                }`}
              >
                {name.charAt(0)}
              </span>
            </div>
          </div>
          <h3 className="font-display text-2xl font-extrabold text-slate-50">{name}</h3>
        </div>

        {/* Knows */}
        <div className="mb-5">
          <span className={`mb-2 block font-mono text-xs ${accentColor === 'teal' ? 'text-teal-300' : 'text-amber-300'}`}>
            ما أستطيع تعليمه
          </span>
          <div className="flex flex-wrap gap-2">
            {knows.map((skill, i) => (
              <span
                key={skill}
                className={`glass rounded-full px-3 py-1.5 font-mono text-xs transition-all duration-500 ${
                  accentColor === 'teal' ? 'text-teal-200' : 'text-amber-200'
                }`}
                style={{
                  transitionDelay: `${i * 100}ms`,
                  opacity: phase === 'separated' ? 0.5 : 1,
                  transform: phase === 'converging' || phase === 'found' || phase === 'match'
                    ? 'scale(1.05)'
                    : 'scale(1)',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Wants */}
        <div>
          <span className="mb-2 block font-mono text-xs text-slate-500">ما أريد تعلمه</span>
          <div className="flex flex-wrap gap-2">
            {wants.map((skill) => {
              // Highlight the matching skill during convergence
              const isMatchSkill =
                (accentColor === 'teal' && skill === 'UI/UX') ||
                (accentColor === 'amber' && skill === 'Excel');
              return (
                <span
                  key={skill}
                  className={`rounded-full px-3 py-1.5 font-mono text-xs transition-all duration-700 ${
                    isMatchSkill && (phase === 'converging' || phase === 'found' || phase === 'match')
                      ? 'bg-teal-400/20 text-teal-100 ring-1 ring-teal-400/50'
                      : 'glass text-slate-400'
                  }`}
                  style={{
                    transform: isMatchSkill && phase === 'converging'
                      ? `translateX(${side === 'right' ? '-' : ''}12px) scale(1.1)`
                      : 'translateX(0) scale(1)',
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

/* ===== Interactive Matching Demo ===== */
const InteractiveMatchDemo: React.FC = () => {
  const [studentAKnows, setStudentAKnows] = useState('تصميم');
  const [studentAWants, setStudentAWants] = useState('تسويق');
  const [studentBKnows, setStudentBKnows] = useState('تسويق');
  const [studentBWants, setStudentBWants] = useState('تصميم');
  const [exchangeState, setExchangeState] = useState<'idle' | 'checking' | 'valid'>('idle');

  const uniqueSkills = Array.from(new Set(SKILL_POOL));

  const checkExchange = () => {
    setExchangeState('checking');
    const aOffersBWants = studentAKnows === studentBWants;
    const bOffersAWants = studentBKnows === studentAWants;
    setTimeout(() => {
      setExchangeState(aOffersBWants && bOffersAWants ? 'valid' : 'idle');
    }, 800);
  };

  // Auto-check whenever skills change
  useEffect(() => {
    checkExchange();
  }, [studentAKnows, studentAWants, studentBKnows, studentBWants]);

  return (
    <div className="mx-auto max-w-5xl px-6">
      <RevealBlock>
        <div className="mb-12 text-center">
          <span className="eyebrow mb-4 block">جرّب بنفسك</span>
          <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
            اكتشف التبادل
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-slate-400 md:text-lg">
            اختر مهارة لكل طالب — ما يعرفه وما يريد تعلمه. عندما يكمل كل طرف ما يحتاجه الآخر،
            يكتشف النظام التبادل المحتمل.
          </p>
        </div>
      </RevealBlock>

      <RevealBlock delay={1}>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Student A */}
          <DemoStudentCard
            label="الطالب أ"
            accent="teal"
            knows={studentAKnows}
            wants={studentAWants}
            onKnowsChange={setStudentAKnows}
            onWantsChange={setStudentAWants}
            skills={uniqueSkills}
          />
          {/* Student B */}
          <DemoStudentCard
            label="الطالب ب"
            accent="amber"
            knows={studentBKnows}
            wants={studentBWants}
            onKnowsChange={setStudentBKnows}
            onWantsChange={setStudentBWants}
            skills={uniqueSkills}
          />
        </div>
      </RevealBlock>

      {/* Result */}
      <RevealBlock delay={2}>
        <div className="mt-8 flex flex-col items-center gap-4">
          {exchangeState === 'checking' && (
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
              <span className="font-mono text-sm text-slate-400">جاري التحليل…</span>
            </div>
          )}
          {exchangeState === 'valid' && (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div
                  className="absolute -inset-6 rounded-full bg-teal-400/10 blur-xl"
                  style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
                />
                <div className="relative flex items-center gap-3">
                  <svg width="80" height="2" className="overflow-visible">
                    <line x1="0" y1="1" x2="80" y2="1" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 3" style={{ animation: 'drift-line 1.5s linear infinite' }} />
                  </svg>
                  <span className="font-display text-lg font-bold text-teal-300">تبادل محتمل</span>
                  <svg width="80" height="2" className="overflow-visible">
                    <line x1="0" y1="1" x2="80" y2="1" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 3" style={{ animation: 'drift-line 1.5s linear infinite reverse' }} />
                  </svg>
                </div>
              </div>
              <p className="font-body text-sm text-slate-400">
                كل طرف يملك بالضبط ما يحتاجه الآخر. اتصال معرفي ممكن.
              </p>
            </div>
          )}
          {exchangeState === 'idle' && (
            <p className="font-body text-sm text-slate-500">
              لا يوجد تقاطع مباشر بعد. عدّل المهارات لاكتشاف تبادل محتمل.
            </p>
          )}
        </div>
      </RevealBlock>
    </div>
  );
};

const DemoStudentCard: React.FC<{
  label: string;
  accent: 'teal' | 'amber';
  knows: string;
  wants: string;
  onKnowsChange: (v: string) => void;
  onWantsChange: (v: string) => void;
  skills: string[];
}> = ({ label, accent, knows, wants, onKnowsChange, onWantsChange, skills }) => {
  const accentText = accent === 'teal' ? 'text-teal-300' : 'text-amber-300';
  const accentBorder = accent === 'teal' ? 'border-teal-400/30' : 'border-amber-400/30';
  return (
    <div className={`glass rounded-2xl border ${accentBorder} p-6`}>
      <div className="mb-5 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${accent === 'teal' ? 'bg-teal-400' : 'bg-amber-400'}`} />
        <span className={`font-mono text-xs ${accentText}`}>{label}</span>
      </div>
      <div className="space-y-4">
        <div>
          <label className="mb-2 block font-body text-xs text-slate-500">أعرف</label>
          <select
            value={knows}
            onChange={(e) => onKnowsChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-ink-200/80 px-4 py-3 font-mono text-sm text-slate-200 outline-none transition-colors focus:border-teal-400/40"
          >
            {skills.map((s) => (
              <option key={s} value={s} className="bg-ink-100">{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block font-body text-xs text-slate-500">أريد أن أتعلم</label>
          <select
            value={wants}
            onChange={(e) => onWantsChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-ink-200/80 px-4 py-3 font-mono text-sm text-slate-200 outline-none transition-colors focus:border-amber-400/40"
          >
            {skills.map((s) => (
              <option key={s} value={s} className="bg-ink-100">{s}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

/* ===== Helpers ===== */
const SectionVisibilityTrigger: React.FC<{ onVisible: (v: boolean) => void }> = ({ onVisible }) => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.3 });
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
