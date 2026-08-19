/**
 * ImpactPage — THE SKILL EVOLUTION
 *
 * The user leaves the exchange room. A single student stands in the center.
 * As they acquire skills, the student evolves: متعلم → متمكن → مشارك → معلّم.
 * Then a ripple effect visualization shows how one student creates an
 * expanding network. Finally, an achievement world displays milestones
 * as illuminated artifacts.
 *
 * Visual concept: minimal, evolving. The student node grows brighter and
 * the environment richer with each skill. The ripple effect uses concentric
 * expanding rings. Achievements are elegant luminous symbols, not game badges.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField } from '@/components/particles/ParticleField';
import { useReveal, useScrollProgress } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (emerald green — "growth / ripple")
const IMPACT_PALETTE = [
  { r: 52, g: 211, b: 153 }, // emerald-400
  { r: 110, g: 231, b: 183 }, // emerald-300
  { r: 167, g: 243, b: 208 }, // emerald-200
  { r: 16, g: 185, b: 129 }, // emerald-500
];

interface ImpactPageProps {
  onNavigate: (id: ChapterId) => void;
}

const EVOLUTION_STATES = [
  { label: 'طالب', skills: 0 },
  { label: 'متعلم', skills: 1 },
  { label: 'متمكن', skills: 3 },
  { label: 'مشارك', skills: 5 },
  { label: 'معلّم', skills: 7 },
];

const ACHIEVEMENTS = [
  { icon: 'sparkle', title: 'أول مهارة تم تبادلها', desc: 'البداية' },
  { icon: 'user', title: 'أول طالب تم تعليمه', desc: 'المشاركة' },
  { icon: 'plus', title: 'أول مهارة جديدة', desc: 'النمو' },
  { icon: 'repeat', title: '5 تجارب تبادل', desc: 'الاستمرارية' },
  { icon: 'users', title: '10 طلاب تم مساعدتهم', desc: 'الأثر' },
  { icon: 'crown', title: 'أصبحت معلّمًا', desc: 'التتويج' },
];

export const ImpactPage: React.FC<ImpactPageProps> = ({ onNavigate }) => {
  const [evolutionStep, setEvolutionStep] = useState(0);
  const [rippleCount, setRippleCount] = useState(0);
  const { ref: rippleRef, progress } = useScrollProgress<HTMLDivElement>();

  // Evolve the student as user scrolls
  useEffect(() => {
    const step = Math.min(Math.floor(progress * EVOLUTION_STATES.length), EVOLUTION_STATES.length - 1);
    setEvolutionStep(step);
    setRippleCount(Math.min(Math.floor(progress * 100), 100));
  }, [progress]);

  return (
    <div className="theme-emerald relative">
      {/* Background — emptier, more focused */}
      <div className="fixed inset-0 z-0">
        <ParticleField count={54} connectDistance={62} speed={0.08} variant="ripple" palette={IMPACT_PALETTE} ambient className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(52,211,153,0.06) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل السادس — الأثر</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            ماذا يحدث
            <br />
            <span className="text-gradient-teal">بعد التبادل؟</span>
          </h1>
        </RevealBlock>

        {/* Single student in center */}
        <RevealBlock delay={2}>
          <div className="relative mt-8 flex items-center justify-center">
            <StudentEvolution step={evolutionStep} />
          </div>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">راقب التطور</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== SKILL EVOLUTION ===== */}
      <section ref={rippleRef} className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">تطور الطالب</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                من طالب… إلى معلّم.
              </h2>
            </div>
          </RevealBlock>

          {/* Evolution path */}
          <RevealBlock delay={1}>
            <div className="relative">
              {/* Evolution stages */}
              <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-2">
                {EVOLUTION_STATES.map((state, i) => {
                  const isReached = i <= evolutionStep;
                  const isCurrent = i === evolutionStep;
                  return (
                    <div key={state.label} className="relative flex flex-1 flex-col items-center">
                      {/* Node */}
                      <div className="relative">
                        <div
                          className={`flex h-16 w-16 items-center justify-center rounded-full transition-all duration-700 md:h-20 md:w-20 ${
                            isReached
                              ? 'glass-strong ring-2 ring-teal-400/40'
                              : 'glass ring-1 ring-white/5'
                          }`}
                          style={{
                            boxShadow: isCurrent ? '0 0 30px rgba(34,211,238,0.3)' : 'none',
                            transform: isCurrent ? 'scale(1.15)' : 'scale(1)',
                          }}
                        >
                          <span
                            className={`font-display text-lg font-bold transition-colors duration-500 md:text-xl ${
                              isReached ? 'text-teal-200' : 'text-slate-600'
                            }`}
                          >
                            {state.skills}
                          </span>
                        </div>
                        {isCurrent && (
                          <div
                            className="absolute -inset-2 rounded-full bg-teal-400/10 blur-lg"
                            style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
                          />
                        )}
                      </div>
                      {/* Label */}
                      <span
                        className={`mt-3 font-display text-base font-bold transition-colors duration-500 md:text-lg ${
                          isReached ? 'text-slate-100' : 'text-slate-600'
                        }`}
                      >
                        {state.label}
                      </span>
                      {/* Connecting line */}
                      {i < EVOLUTION_STATES.length - 1 && (
                        <div className="absolute right-1/2 top-8 hidden h-px w-full translate-x-1/2 md:block">
                          <div
                            className="h-full transition-all duration-700"
                            style={{
                              background: i < evolutionStep
                                ? 'linear-gradient(to left, rgba(34,211,238,0.4), rgba(34,211,238,0.1))'
                                : 'rgba(255,255,255,0.05)',
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>

          {/* Arabic copy */}
          <RevealBlock delay={2}>
            <div className="mx-auto mt-20 max-w-3xl space-y-4 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                قد تبدأ الجلسة بسؤال بسيط. لكن ما تحصل عليه منها قد يتجاوز الجلسة نفسها.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                مهارة جديدة قد تساعدك في مشروع. مشروع قد يتحول إلى Portfolio. Portfolio قد يفتح
                لك فرصة. وفرصة واحدة قد تغير طريقك بالكامل.
              </p>
              <h3 className="mt-8 font-display text-2xl font-extrabold text-gradient-teal md:text-3xl">
                المهارة لا تنتهي عند لحظة تعلمها.
              </h3>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== THE RIPPLE EFFECT ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">تأثير الموجة</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                شخص واحد.
                <br />
                <span className="text-gradient-teal">شبكة كاملة.</span>
              </h2>
            </div>
          </RevealBlock>

          {/* Ripple visualization */}
          <RevealBlock delay={1}>
            <div className="relative mx-auto h-80 max-w-2xl">
              <RippleEffect count={rippleCount} />
            </div>
          </RevealBlock>

          {/* Ripple stats */}
          <RevealBlock delay={2}>
            <div className="mt-12 flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-8">
              {[
                { label: '1', desc: 'اتصال' },
                { label: '5', desc: 'اتصالات' },
                { label: '20', desc: 'اتصال' },
                { label: '100+', desc: 'تفاعل' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <span
                    className="font-display text-3xl font-extrabold text-teal-300 md:text-4xl"
                    style={{
                      opacity: rippleCount > i * 20 ? 1 : 0.2,
                      transition: 'opacity 0.5s ease',
                    }}
                  >
                    {stat.label}
                  </span>
                  <p className="font-body text-xs text-slate-500">{stat.desc}</p>
                </div>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock delay={3}>
            <h3 className="mt-16 text-center font-display text-2xl font-extrabold text-slate-50 md:text-4xl">
              شخص واحد قد يكون
              <br />
              <span className="text-gradient-teal">بداية شبكة كاملة.</span>
            </h3>
          </RevealBlock>
        </div>
      </section>

      {/* ===== ACHIEVEMENT WORLD ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">عالم الإنجازات</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                محطات في رحلة شخصية.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-slate-400 md:text-lg">
                ليست نقاطًا أو شارات. بل لحظات تضيء مسار الطالب، وتحوّله من متلقٍ إلى جزء حيوي
                من مجتمع المعرفة.
              </p>
            </div>
          </RevealBlock>

          {/* Achievement artifacts */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((ach, i) => (
              <RevealBlock key={ach.title} delay={(i % 3) as 0 | 1 | 2}>
                <AchievementArtifact icon={ach.icon} title={ach.title} desc={ach.desc} index={i} />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <RevealBlock>
            <p className="mb-8 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              تخيّل هذا الأثر يتكرر في كل جامعة. ماذا يتشكّل؟
            </p>
          </RevealBlock>
          <RevealBlock delay={1}>
            <button
              onClick={() => onNavigate('future')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                ادخل المستقبل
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

/* ===== Student Evolution — single node that grows ===== */
const StudentEvolution: React.FC<{ step: number }> = ({ step }) => {
  const state = EVOLUTION_STATES[step];
  return (
    <div className="relative">
      {/* Ambient glow grows with evolution */}
      <div
        className="absolute -inset-12 rounded-full bg-teal-400/5 blur-3xl"
        style={{
          opacity: 0.3 + step * 0.15,
          transition: 'opacity 1s ease',
        }}
      />
      {/* Skill nodes around the student */}
      {[...Array(7)].map((_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        const r = 60 + i * 5;
        const isActive = i < state.skills;
        return (
          <span
            key={i}
            className="absolute h-2 w-2 rounded-full transition-all duration-700"
            style={{
              background: isActive ? '#22d3ee' : '#1e2433',
              left: `calc(50% + ${Math.cos(angle) * r}px)`,
              top: `calc(50% + ${Math.sin(angle) * r}px)`,
              transform: 'translate(-50%, -50%)',
              boxShadow: isActive ? '0 0 10px rgba(34,211,238,0.6)' : 'none',
              opacity: isActive ? 1 : 0.3,
            }}
          />
        );
      })}
      {/* Core student node */}
      <div
        className="relative flex h-20 w-20 items-center justify-center rounded-full bg-teal-500/10 ring-2 ring-teal-400/30 transition-all duration-700"
        style={{
          boxShadow: `0 0 ${20 + step * 10}px rgba(34,211,238,0.2)`,
        }}
      >
        <div
          className="h-6 w-6 rounded-full bg-teal-300 transition-all duration-700"
          style={{
            boxShadow: `0 0 ${10 + step * 5}px rgba(103,232,249,0.6)`,
            transform: `scale(${1 + step * 0.05})`,
          }}
        />
      </div>
      {/* Current state label */}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="font-display text-lg font-bold text-teal-200">{state.label}</span>
      </div>
    </div>
  );
};

/* ===== Ripple Effect ===== */
const RippleEffect: React.FC<{ count: number }> = ({ count }) => {
  const rings = Math.min(Math.floor(count / 10), 5);
  return (
    <div className="relative flex h-full items-center justify-center">
      <svg viewBox="0 0 400 300" className="h-full w-full">
        {/* Concentric ripple rings */}
        {[...Array(6)].map((_, i) => {
          const isVisible = i < rings + 1;
          return (
            <circle
              key={i}
              cx="200"
              cy="150"
              r={30 + i * 35}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1"
              opacity={isVisible ? Math.max(0.5 - i * 0.08, 0.1) : 0.05}
              style={{
                transition: 'opacity 0.7s ease',
                animation: isVisible ? `breathe ${3 + i * 0.5}s ease-in-out infinite` : 'none',
              }}
            />
          );
        })}
        {/* Center node */}
        <circle cx="200" cy="150" r="8" fill="#67e8f9" style={{ filter: 'drop-shadow(0 0 6px rgba(103,232,249,0.6))' }} />
        {/* Nodes on rings */}
        {[...Array(rings + 1)].map((_, ring) =>
          [...Array(Math.min((ring + 1) * 3, 12))].map((_, node) => {
            const angle = (node / Math.min((ring + 1) * 3, 12)) * Math.PI * 2;
            const r = 30 + ring * 35;
            const x = 200 + Math.cos(angle) * r;
            const y = 150 + Math.sin(angle) * r;
            return (
              <circle
                key={`${ring}-${node}`}
                cx={x}
                cy={y}
                r="2.5"
                fill="#22d3ee"
                opacity="0.7"
                style={{ animation: `pulse-glow ${2 + (node % 3)}s ease-in-out infinite` }}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
};

/* ===== Achievement Artifact ===== */
const AchievementArtifact: React.FC<{
  icon: string;
  title: string;
  desc: string;
  index: number;
}> = ({ icon, title, desc, index }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative overflow-hidden rounded-2xl`}
    >
      <div className="glass relative rounded-2xl p-6 text-center transition-all duration-500 hover:border-teal-400/20">
        {/* Artifact symbol */}
        <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center">
          <div
            className="absolute inset-0 rounded-full bg-teal-400/10 blur-md"
            style={{ animation: `breathe ${4 + index}s ease-in-out infinite` }}
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full glass-strong ring-1 ring-teal-400/20">
            <AchievementIcon name={icon} />
          </div>
        </div>
        <h3 className="mb-1 font-display text-base font-bold text-slate-100">{title}</h3>
        <p className="font-mono text-xs text-teal-400/70">{desc}</p>
      </div>
    </div>
  );
};

const AchievementIcon: React.FC<{ name: string }> = ({ name }) => {
  const icons: Record<string, React.ReactNode> = {
    sparkle: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="#22d3ee" opacity="0.8" />
      </svg>
    ),
    user: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="#22d3ee" strokeWidth="1.5" opacity="0.8" />
        <path d="M4 22 C4 17 8 15 12 15 C16 15 20 17 20 22" stroke="#22d3ee" strokeWidth="1.5" opacity="0.8" />
      </svg>
    ),
    plus: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 4 L12 20 M4 12 L20 12" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      </svg>
    ),
    repeat: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 8 L20 8 L16 4 M20 16 L4 16 L8 20" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      </svg>
    ),
    users: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="8" r="3" stroke="#22d3ee" strokeWidth="1.5" opacity="0.8" />
        <circle cx="17" cy="8" r="3" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
        <path d="M3 20 C3 16 6 14 9 14 C12 14 15 16 15 20" stroke="#22d3ee" strokeWidth="1.5" opacity="0.8" />
      </svg>
    ),
    crown: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 18 L20 18 M3 8 L7 14 L12 6 L17 14 L21 8 L20 18 L4 18 Z" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round" opacity="0.8" />
      </svg>
    ),
  };
  return <>{icons[name] ?? icons.sparkle}</>;
};

/* ===== Helpers ===== */
const RevealBlock: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 | 3 }> = ({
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
