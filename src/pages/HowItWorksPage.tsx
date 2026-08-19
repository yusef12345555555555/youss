/**
 * HowItWorksPage — THE JOURNEY
 *
 * A cinematic journey through six stages of the نتعلم experience.
 * Each stage has its own visual concept and animation, building on the
 * previous one. The journey ends with a looping knowledge cycle that
 * transforms into a circular system.
 *
 * Visual concept: a vertical spatial timeline on mobile, horizontal on
 * desktop. Each stage is a distinct "scene" with its own micro-illustration.
 * The final loop is a living circular animation, not a static infographic.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField } from '@/components/particles/ParticleField';
import { useReveal } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (sky blue — "flow / current")
const HOW_PALETTE = [
  { r: 56, g: 189, b: 248 }, // sky-400
  { r: 125, g: 211, b: 252 }, // sky-300
  { r: 186, g: 230, b: 253 }, // sky-200
  { r: 147, g: 197, b: 253 }, // blue-300
];

interface HowItWorksPageProps {
  onNavigate: (id: ChapterId) => void;
}

interface Stage {
  num: string;
  title: string;
  body: string;
  visual: 'silhouette' | 'focus' | 'converge' | 'connect' | 'exchange' | 'new-skill';
}

const STAGES: Stage[] = [
  {
    num: '01',
    title: 'اعرف ما لديك',
    body: 'قبل أن تبحث عن شيء جديد، اكتشف ما تستطيع تقديمه. مهارة تعلمتها في الجامعة. خبرة اكتسبتها من مشروع. شيء تعلمته بنفسك. أو حتى معرفة بسيطة تعتقد أنها عادية، بينما قد تكون بالنسبة لشخص آخر نقطة البداية.',
    visual: 'silhouette',
  },
  {
    num: '02',
    title: 'حدد ما تريد',
    body: 'ليس المطلوب أن تعرف كل شيء. المهم أن تعرف ما الذي تريد أن تتعلمه الآن. مهارة واحدة قد تكون بداية لمسار كامل.',
    visual: 'focus',
  },
  {
    num: '03',
    title: 'اكتشف الشخص المناسب',
    body: 'هنا تبدأ نتعلم في البحث عن التقاطع. ليس فقط من يعرف المهارة التي تبحث عنها، بل من يمكن أن تستفيد منه ويستفيد منك في الوقت نفسه.',
    visual: 'converge',
  },
  {
    num: '04',
    title: 'تواصل',
    body: 'عندما تظهر فرصة مناسبة، يبدأ التواصل. تتعرف على الشخص. تفهم ما يحتاجه. وتتفقان على الطريقة التي يمكن أن تتبادلا بها المعرفة.',
    visual: 'connect',
  },
  {
    num: '05',
    title: 'تبادل المعرفة',
    body: 'هنا تتحول الفكرة إلى تجربة حقيقية. جلسة. مناقشة. تطبيق. سؤال. شرح. محاولة. وفي النهاية، كلا الطرفين يخرج بشيء جديد.',
    visual: 'exchange',
  },
  {
    num: '06',
    title: 'أصبح لديك شيء جديد',
    body: 'المهارة التي تعلمتها لا تتوقف عندك. ربما تستخدمها في مشروع. أو في تدريب. أو في عمل. أو تعلم بها شخصًا آخر. وهكذا تستمر دائرة المعرفة.',
    visual: 'new-skill',
  },
];

const LOOP_STEPS = ['أعرف', 'أشارك', 'أتعلم', 'أطوّر', 'أعلّم'];

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="theme-sky relative">
      {/* Background — subtle, journey-like */}
      <div className="fixed inset-0 z-0">
        <ParticleField count={60} connectDistance={85} speed={0.18} variant="flow" palette={HOW_PALETTE} ambient className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.04) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(5,6,10,0.9) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل الثالث — كيف تعمل</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            الرحلة من
            <br />
            <span className="text-gradient-teal">معرفة إلى مهارة.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            ست خطوات تفصل الطالب عن مهارة جديدة. ليست خطوات على صفحة، بل محطات في تجربة
            حقيقية تبدأ بما تعرفه وتنتهي بما لم تكن تعرفه.
          </p>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">ابدأ الرحلة</span>
          <div className="h-8 w-px bg-gradient-to-b from-blue-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== THE SIX STAGES ===== */}
      <section className="relative z-10 py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          {/* Timeline line */}
          <div className="absolute right-1/2 top-0 hidden h-full w-px translate-x-1/2 bg-gradient-to-b from-transparent via-teal-500/20 to-transparent md:block" />

          {STAGES.map((stage, i) => (
            <StageBlock key={stage.num} stage={stage} index={i} isLast={i === STAGES.length - 1} />
          ))}
        </div>
      </section>

      {/* ===== THE LOOP ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">الدورة المعرفية</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                المعرفة لا تتوقف.
                <br />
                <span className="text-gradient-teal">تدور.</span>
              </h2>
            </div>
          </RevealBlock>

          <RevealBlock delay={1}>
            <KnowledgeLoop />
          </RevealBlock>

          <RevealBlock delay={2}>
            <p className="mx-auto mt-16 max-w-2xl text-center font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              كل مهارة تتعلمها تصبح شيئًا تستطيع تعليمه لشخص آخر. وكل شخص تعلّمه يصبح قادرًا على
              تعليم شخص ثالث. وهكذا تنمو الشبكة، وتصبح المعرفة أكثر قوة مع كل تبادل.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <RevealBlock>
            <p className="mb-8 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              تخيّل آلاف الطلاب يتبادلون المعرفة في نفس الوقت.
            </p>
          </RevealBlock>
          <RevealBlock delay={1}>
            <button
              onClick={() => onNavigate('network')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                ادخل الشبكة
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

/* ===== Stage Block ===== */
const StageBlock: React.FC<{ stage: Stage; index: number; isLast: boolean }> = ({
  stage,
  index,
}) => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.2 });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative mb-20 flex flex-col gap-6 md:mb-12 md:flex-row md:items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Content */}
      <div className="flex-1 md:px-8">
        <div className="glass relative overflow-hidden rounded-2xl p-8 md:p-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-3xl font-bold text-teal-400/40 md:text-4xl">{stage.num}</span>
            <div className="h-px flex-1 bg-gradient-to-l from-teal-400/20 to-transparent" />
          </div>
          <h3 className="mb-4 font-display text-2xl font-extrabold text-slate-50 md:text-3xl">
            {stage.title}
          </h3>
          <p className="font-body text-base leading-relaxed text-slate-400 md:text-lg">{stage.body}</p>
        </div>
      </div>

      {/* Visual */}
      <div className="flex-1 md:px-8">
        <StageVisual visual={stage.visual} active={visible} />
      </div>
    </div>
  );
};

/* ===== Stage Visuals — each stage has a unique micro-illustration ===== */
const StageVisual: React.FC<{ visual: Stage['visual']; active: boolean }> = ({ visual, active }) => {
  const opacity = active ? 1 : 0;
  const transitionStyle = { transition: 'opacity 1s ease, transform 1s ease', opacity, transform: active ? 'translateY(0)' : 'translateY(20px)' };

  switch (visual) {
    case 'silhouette':
      // Student silhouette surrounded by skills
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <div className="relative">
            {/* Silhouette */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-teal-500/10 to-transparent ring-1 ring-teal-400/20">
              <div className="h-10 w-10 rounded-full bg-teal-400/20" />
              <div className="absolute bottom-0 h-12 w-16 rounded-t-full bg-teal-400/10" />
            </div>
            {/* Orbiting skills */}
            {['تصميم', 'برمجة', 'Excel'].map((s, i) => {
              const angle = (i * 120 * Math.PI) / 180;
              const radius = 70;
              return (
                <span
                  key={s}
                  className="glass absolute rounded-full px-2.5 py-1 font-mono text-[10px] text-teal-200"
                  style={{
                    left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                    top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                    transform: 'translate(-50%, -50%)',
                    animation: `float-soft ${5 + i}s ease-in-out infinite`,
                  }}
                >
                  {s}
                </span>
              );
            })}
          </div>
        </div>
      );

    case 'focus':
      // Skills fade away, one remains
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <div className="flex flex-col items-center gap-3">
            {['تصميم', 'برمجة', 'Excel', 'تسويق'].map((s, i) => (
              <span
                key={s}
                className="rounded-full px-4 py-2 font-mono text-xs transition-all duration-700"
                style={{
                  opacity: i === 2 ? 1 : 0.15,
                  transform: i === 2 ? 'scale(1.15)' : 'scale(0.9)',
                  background: i === 2 ? 'rgba(34,211,238,0.15)' : 'transparent',
                  color: i === 2 ? '#a5f3fc' : '#475569',
                  border: i === 2 ? '1px solid rgba(34,211,238,0.4)' : '1px solid transparent',
                  boxShadow: i === 2 ? '0 0 20px rgba(34,211,238,0.2)' : 'none',
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      );

    case 'converge':
      // Many nodes, most fade, few remain
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <svg viewBox="0 0 200 150" className="h-full w-full">
            {/* Faded nodes */}
            {[...Array(12)].map((_, i) => {
              const x = 20 + (i % 4) * 55;
              const y = 15 + Math.floor(i / 4) * 45;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#475569"
                  opacity={active ? 0.15 : 0}
                  style={{ transition: `opacity 1s ease ${i * 50}ms` }}
                />
              );
            })}
            {/* Remaining nodes */}
            <circle cx="70" cy="75" r="6" fill="#22d3ee" opacity={active ? 1 : 0} style={{ transition: 'opacity 1s ease 0.5s' }} />
            <circle cx="130" cy="75" r="6" fill="#22d3ee" opacity={active ? 1 : 0} style={{ transition: 'opacity 1s ease 0.7s' }} />
            <line x1="70" y1="75" x2="130" y2="75" stroke="#22d3ee" strokeWidth="1.5" opacity={active ? 0.6 : 0} style={{ transition: 'opacity 1s ease 0.9s' }} />
          </svg>
        </div>
      );

    case 'connect':
      // Two nodes moving toward each other
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <svg viewBox="0 0 200 100" className="h-full w-full">
            <circle cx="30" cy="50" r="10" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="30" cy="50" r="4" fill="#67e8f9" />
            <circle cx="170" cy="50" r="10" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="170" cy="50" r="4" fill="#67e8f9" />
            <line
              x1="40"
              y1="50"
              x2="160"
              y2="50"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              style={{ animation: active ? 'drift-line 2s linear infinite' : 'none' }}
              opacity={active ? 0.7 : 0}
            />
          </svg>
        </div>
      );

    case 'exchange':
      // Knowledge particles flowing between two nodes
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <svg viewBox="0 0 200 100" className="h-full w-full">
            <circle cx="30" cy="50" r="12" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="30" cy="50" r="5" fill="#67e8f9" />
            <circle cx="170" cy="50" r="12" fill="#0e1119" stroke="#fbbf24" strokeWidth="1.5" />
            <circle cx="170" cy="50" r="5" fill="#fcd34d" />
            {/* Flowing particles */}
            {[0, 1, 2].map((i) => (
              <circle
                key={`l2r-${i}`}
                cx="40"
                cy="50"
                r="2"
                fill="#67e8f9"
                style={{
                  animation: active ? `flow-right 2s linear ${i * 0.6}s infinite` : 'none',
                }}
              />
            ))}
            {[0, 1, 2].map((i) => (
              <circle
                key={`r2l-${i}`}
                cx="160"
                cy="50"
                r="2"
                fill="#fcd34d"
                style={{
                  animation: active ? `flow-left 2s linear ${i * 0.6}s infinite` : 'none',
                }}
              />
            ))}
            <defs>
              <style>{`
                @keyframes flow-right { 0% { cx: 40; opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { cx: 160; opacity: 0 } }
                @keyframes flow-left { 0% { cx: 160; opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { cx: 40; opacity: 0 } }
              `}</style>
            </defs>
          </svg>
        </div>
      );

    case 'new-skill':
      // New skill leaving and becoming a connection
      return (
        <div className="relative flex h-48 items-center justify-center" style={transitionStyle}>
          <svg viewBox="0 0 200 100" className="h-full w-full">
            {/* Source node with new skill */}
            <circle cx="50" cy="50" r="14" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="6" fill="#67e8f9" />
            {/* New skill particle */}
            <circle cx="70" cy="50" r="4" fill="#67e8f9" opacity={active ? 1 : 0} style={{ transition: 'opacity 1s ease 0.3s' }}>
              <animate attributeName="cx" from="70" to="170" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Target node */}
            <circle cx="170" cy="50" r="14" fill="#0e1119" stroke="#fbbf24" strokeWidth="1.5" opacity={active ? 1 : 0.3} style={{ transition: 'opacity 1s ease 0.5s' }} />
            <circle cx="170" cy="50" r="6" fill="#fcd34d" opacity={active ? 1 : 0.3} style={{ transition: 'opacity 1s ease 0.5s' }} />
            {/* Loop arrow back */}
            <path d="M170 36 Q 110 10 50 36" stroke="#22d3ee" strokeWidth="1" fill="none" strokeDasharray="3 3" opacity={active ? 0.4 : 0} style={{ transition: 'opacity 1s ease 0.8s' }} />
          </svg>
        </div>
      );

    default:
      return null;
  }
};

/* ===== Knowledge Loop — the circular cycle ===== */
const KnowledgeLoop: React.FC = () => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.3 });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % (LOOP_STEPS.length + 1));
    }, 1400);
    return () => clearInterval(interval);
  }, [visible]);

  const radius = 130;
  const center = 160;

  return (
    <div ref={ref} className="relative mx-auto flex max-w-md justify-center">
      <svg viewBox="0 0 320 320" className="h-full w-full">
        {/* Circle path */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(34,211,238,0.15)"
          strokeWidth="1"
          strokeDasharray="4 4"
          style={{
            animation: visible ? 'rotate-slow 20s linear infinite' : 'none',
            transformOrigin: 'center',
          }}
        />
        <defs>
          <style>{`@keyframes rotate-slow { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
        </defs>

        {/* Steps around the circle */}
        {LOOP_STEPS.map((step, i) => {
          const angle = (i / LOOP_STEPS.length) * Math.PI * 2 - Math.PI / 2;
          const x = center + Math.cos(angle) * radius;
          const y = center + Math.sin(angle) * radius;
          const isActive = activeStep % LOOP_STEPS.length === i;
          return (
            <g key={step} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.6s ease ${i * 100}ms` }}>
              {/* Glow */}
              {isActive && (
                <circle cx={x} cy={y} r="28" fill="rgba(34,211,238,0.1)" style={{ animation: 'pulse-glow 1.4s ease-in-out infinite' }} />
              )}
              {/* Node */}
              <circle
                cx={x}
                cy={y}
                r="22"
                fill={isActive ? '#0e7490' : '#0e1119'}
                stroke={isActive ? '#22d3ee' : 'rgba(34,211,238,0.3)'}
                strokeWidth={isActive ? '2' : '1'}
                style={{ transition: 'all 0.5s ease' }}
              />
              {/* Label */}
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                className="font-display"
                fontSize="13"
                fontWeight="700"
                fill={isActive ? '#ecfeff' : '#94a3b8'}
                style={{ transition: 'fill 0.5s ease' }}
              >
                {step}
              </text>
            </g>
          );
        })}

        {/* Arrows between steps */}
        {LOOP_STEPS.map((_, i) => {
          const angle1 = (i / LOOP_STEPS.length) * Math.PI * 2 - Math.PI / 2;
          const angle2 = ((i + 1) / LOOP_STEPS.length) * Math.PI * 2 - Math.PI / 2;
          const x1 = center + Math.cos(angle1) * radius;
          const y1 = center + Math.sin(angle1) * radius;
          const x2 = center + Math.cos(angle2) * radius;
          const y2 = center + Math.sin(angle2) * radius;
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          return (
            <path
              key={`arrow-${i}`}
              d={`M ${x1} ${y1} Q ${midX} ${midY - 8} ${x2} ${y2}`}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1"
              opacity={visible ? 0.3 : 0}
              style={{ transition: `opacity 0.6s ease ${i * 100 + 200}ms` }}
            />
          );
        })}

        {/* Center label */}
        <text x={center} y={center - 4} textAnchor="middle" fontSize="11" fill="#475569" className="font-mono">
          تبدأ
        </text>
        <text x={center} y={center + 12} textAnchor="middle" fontSize="11" fill="#475569" className="font-mono">
          دورة جديدة
        </text>
      </svg>
    </div>
  );
};

/* ===== Helpers ===== */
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
