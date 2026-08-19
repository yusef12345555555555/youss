/**
 * StoryPage — THE ORIGIN
 *
 * The visual language becomes more human. Particles slow down. The page
 * tells the first-person story of how نتعلم began — from a question to a
 * vision. A visual timeline shows the idea evolving: سؤال → فكرة → تجربة →
 * شبكة → مجتمع → رؤية. Each stage reuses visual elements from earlier
 * pages, creating the feeling that the entire website was one story.
 *
 * Visual concept: cinematic dark space with subtle ambient light. Minimal
 * particles. Personal, intimate tone. The timeline fragments are small
 * visual callbacks to earlier chapters.
 */

import { useReveal } from '@/hooks/useReveal';
import { ParticleField } from '@/components/particles/ParticleField';

// Network palette for this page's theme (calm blue — "the origin story")
const STORY_PALETTE = [
  { r: 96, g: 165, b: 250 }, // blue-400
  { r: 147, g: 197, b: 253 }, // blue-300
  { r: 191, g: 219, b: 254 }, // blue-200
  { r: 226, g: 232, b: 240 }, // slate-200 (soft starlight)
];
import type { ChapterId } from '@/lib/chapters';

interface StoryPageProps {
  onNavigate: (id: ChapterId) => void;
}

const TIMELINE = [
  { label: 'سؤال', desc: 'كل شيء بدأ بسؤال واحد', callback: 'intro' },
  { label: 'فكرة', desc: 'تحويل السؤال إلى احتمال', callback: 'problem' },
  { label: 'تجربة', desc: 'أول محاولة لربط طالبين', callback: 'idea' },
  { label: 'شبكة', desc: 'من طالبين إلى شبكة صغيرة', callback: 'network' },
  { label: 'مجتمع', desc: 'من شبكة إلى مجتمع معرفي', callback: 'exchange' },
  { label: 'رؤية', desc: 'من مجتمع إلى طريقة جديدة لرؤية المعرفة', callback: 'future' },
];

export const StoryPage: React.FC<StoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="theme-blue relative">
      {/* Background — calmer, more intimate */}
      <div className="fixed inset-0 z-0">
        <ParticleField count={40} connectDistance={50} speed={0.06} palette={STORY_PALETTE} ambient className="absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ===== OPENING ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل الثامن — القصة</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            لكن كل هذا بدأ
            <br />
            <span className="text-gradient-teal">بفكرة بسيطة.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <div className="max-w-2xl space-y-4">
            <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
              لم تبدأ نتعلم من شبكة ضخمة.
            </p>
            <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              ولا من آلاف المستخدمين.
            </p>
            <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
              بدأت من سؤال.
            </p>
          </div>
        </RevealBlock>
        <RevealBlock delay={3}>
          <h2 className="mt-12 font-display text-2xl font-extrabold text-gradient-teal md:text-4xl">
            ماذا لو كان الطالب قادرًا على تعليم طالب آخر؟
          </h2>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 3s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">القصة</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/30 to-transparent" />
        </div>
      </section>

      {/* ===== THE STORY ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <RevealBlock>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                في الجامعة، نلتقي بأشخاص كثيرين. نشاركهم المحاضرات. الممرات. المشاريع. والأيام
                نفسها.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                لكننا غالبًا لا نعرف ماذا يستطيع كل شخص أن يقدم.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                قد يكون بجوارك شخص أتقن مهارة تبحث عنها منذ فترة. وقد تكون أنت نفسك تملك معرفة
                يحتاجها شخص آخر.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                ومن هنا بدأت الفكرة.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                لماذا لا نحاول أن نربط هؤلاء الأشخاص؟
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                لماذا لا يصبح الطالب جزءًا من دائرة المعرفة بدل أن يكون مجرد مستقبل لها؟
              </p>
              <p className="font-body text-xl font-medium leading-relaxed text-teal-200 md:text-2xl">
                ومن هنا ظهرت «نتعلم».
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== THE EVOLUTION OF THE IDEA ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">تطور الفكرة</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                من سؤال…
                <br />
                <span className="text-gradient-teal">إلى رؤية.</span>
              </h2>
            </div>
          </RevealBlock>

          {/* Timeline — vertical with visual callbacks */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute right-1/2 top-0 h-full w-px translate-x-1/2 bg-gradient-to-b from-transparent via-teal-500/15 to-transparent" />

            <div className="space-y-16">
              {TIMELINE.map((item, i) => (
                <TimelineFragment key={item.label} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <RevealBlock>
            <p className="mb-8 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
              وراء كل هذا… شخص واحد.
            </p>
          </RevealBlock>
          <RevealBlock delay={1}>
            <button
              onClick={() => onNavigate('creator')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                النهاية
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

/* ===== Timeline Fragment — reuses visual elements from earlier pages ===== */
const TimelineFragment: React.FC<{
  item: { label: string; desc: string; callback: string };
  index: number;
}> = ({ item, index }) => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.2 });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative flex flex-col items-center gap-6 md:flex-row ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Content */}
      <div className="flex-1 md:px-12">
        <div className="glass relative overflow-hidden rounded-2xl p-6 text-center md:p-8">
          <h3 className="mb-2 font-display text-2xl font-extrabold text-gradient-teal md:text-3xl">
            {item.label}
          </h3>
          <p className="font-body text-sm leading-relaxed text-slate-400 md:text-base">{item.desc}</p>
        </div>
      </div>

      {/* Visual callback */}
      <div className="flex-1 md:px-12">
        <div className="relative flex h-32 items-center justify-center">
          <CallbackVisual callback={item.callback} active={visible} />
        </div>
      </div>

      {/* Center dot */}
      <div className="absolute right-1/2 top-1/2 hidden -translate-y-1/2 translate-x-1/2 md:block">
        <div
          className={`h-3 w-3 rounded-full transition-all duration-500 ${
            visible ? 'bg-teal-400' : 'bg-slate-700'
          }`}
          style={{
            boxShadow: visible ? '0 0 12px rgba(34,211,238,0.5)' : 'none',
          }}
        />
      </div>
    </div>
  );
};

/* ===== Callback Visual — small visual echoes from earlier chapters ===== */
const CallbackVisual: React.FC<{ callback: string; active: boolean }> = ({ callback, active }) => {
  const opacity = active ? 1 : 0;
  const style = { transition: 'opacity 1s ease', opacity };

  switch (callback) {
    case 'intro':
      // Single particle point — from the Intro
      return (
        <div className="relative" style={style}>
          <div
            className="h-3 w-3 rounded-full bg-teal-300"
            style={{ boxShadow: '0 0 20px 6px rgba(103,232,249,0.5)', animation: 'pulse-glow 2s ease-in-out infinite' }}
          />
        </div>
      );
    case 'problem':
      // Broken connections — from the Problem page
      return (
        <svg width="120" height="60" style={style} fill="none">
          <circle cx="20" cy="30" r="4" fill="#fbbf24" opacity="0.6" />
          <circle cx="100" cy="30" r="4" fill="#fbbf24" opacity="0.6" />
          <line x1="24" y1="30" x2="45" y2="30" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          <line x1="75" y1="30" x2="96" y2="30" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          <line x1="48" y1="30" x2="72" y2="30" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 6" opacity="0.15" />
        </svg>
      );
    case 'idea':
      // MATCH — from the Idea page
      return (
        <div className="flex items-center gap-3" style={style}>
          <div className="h-2 w-2 rounded-full bg-teal-400" />
          <span className="font-mono text-sm font-bold text-gradient-teal">MATCH</span>
          <div className="h-2 w-2 rounded-full bg-amber-400" />
        </div>
      );
    case 'network':
      // Small network — from the Knowledge Network
      return (
        <svg width="120" height="80" style={style} fill="none">
          {[...Array(7)].map((_, i) => {
            const angle = (i / 7) * Math.PI * 2;
            const x = 60 + Math.cos(angle) * 28;
            const y = 40 + Math.sin(angle) * 28;
            return (
              <g key={i}>
                <line x1="60" y1="40" x2={x} y2={y} stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
                <circle cx={x} cy={y} r="2.5" fill="#22d3ee" opacity="0.7" />
              </g>
            );
          })}
          <circle cx="60" cy="40" r="3" fill="#67e8f9" />
        </svg>
      );
    case 'exchange':
      // Exchange paths — from the Student page
      return (
        <svg width="120" height="60" style={style} fill="none">
          <circle cx="20" cy="30" r="6" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
          <circle cx="100" cy="30" r="6" fill="#0e1119" stroke="#fbbf24" strokeWidth="1.5" />
          <circle r="2" fill="#22d3ee">
            <animate attributeName="cx" values="26;94" dur="2s" repeatCount="indefinite" />
            <animate attributeName="cy" values="30;30" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle r="2" fill="#fbbf24">
            <animate attributeName="cx" values="94;26" dur="2s" repeatCount="indefinite" />
            <animate attributeName="cy" values="30;30" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      );
    case 'future':
      // City silhouette — from the Future page
      return (
        <svg width="140" height="60" style={style} fill="none">
          {[...Array(6)].map((_, i) => {
            const h = 15 + (i % 3) * 12;
            return (
              <rect key={i} x={10 + i * 22} y={60 - h} width="16" height={h} fill="#0e1119" stroke="rgba(34,211,238,0.2)" strokeWidth="0.5" />
            );
          })}
          {[...Array(6)].map((_, i) => {
            const h = 15 + (i % 3) * 12;
            return (
              <rect key={`w-${i}`} x={14 + i * 22} y={60 - h + 4} width="3" height="3" fill="#22d3ee" opacity="0.7" />
            );
          })}
        </svg>
      );
    default:
      return null;
  }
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
