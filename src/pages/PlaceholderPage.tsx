/**
 * Placeholder chapter pages for Part 2/3 of the build.
 * These will be fully designed in subsequent parts, but need to exist now
 * so navigation works end-to-end. Each has a distinct visual treatment
 * so the site doesn't feel like "the same page repeated."
 */

import { useReveal } from '@/hooks/useReveal';
import { ParticleField } from '@/components/particles/ParticleField';
import type { ChapterId } from '@/lib/chapters';

const RevealBlock: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 }> = ({ children, delay = 0 }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : '';
  return (
    <div ref={ref} className={`reveal ${delayClass} ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
};

interface PlaceholderProps {
  onNavigate: (id: ChapterId) => void;
  chapterNum: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  body: string;
  nextLabel: string;
  nextId: ChapterId;
  accent?: 'teal' | 'amber' | 'blue';
}

const accentMap = {
  teal: 'text-gradient-teal',
  amber: 'text-gradient-warm',
  blue: 'text-blue-300',
};

export const PlaceholderPage: React.FC<PlaceholderProps> = ({
  onNavigate,
  chapterNum,
  eyebrow,
  title,
  titleAccent,
  body,
  nextLabel,
  nextId,
  accent = 'teal',
}) => {
  return (
    <div className="relative">
      <div className="fixed inset-0 z-0">
        <ParticleField count={80} connectDistance={100} speed={0.15} ambient className="absolute inset-0" />
      </div>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل {chapterNum}</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            {title}
            <br />
            <span className={accentMap[accent]}>{titleAccent}</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            {body}
          </p>
        </RevealBlock>
      </section>

      <section className="relative z-10 py-32 text-center">
        <RevealBlock>
          <button
            onClick={() => onNavigate(nextId)}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute inset-0 glass-strong rounded-full" />
            <span className="relative font-display text-lg font-bold text-teal-100">{nextLabel}</span>
            <svg className="relative h-5 w-5 text-teal-300 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none">
              <path d="M16 10 L5 10 M10 5 L5 10 L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </RevealBlock>
      </section>
    </div>
  );
};
