/**
 * IdeaFlow — the animated 4-step flow showing how knowledge transforms
 * from a static thing into a relationship, an experience, a new skill.
 *
 * أعرف شيئًا → أشارك معرفتي → أتعرف على شخص جديد → أتعلم شيئًا جديدًا
 *
 * Steps reveal sequentially on scroll, connected by organic animated arrows.
 */

import { useReveal } from '@/hooks/useReveal';

const STEPS = [
  { num: '01', text: 'أعرف شيئًا', note: 'كل طالب يحمل معرفة' },
  { num: '02', text: 'أشارك معرفتي', note: 'أعرض ما يجيده على غيري' },
  { num: '03', text: 'أتعرف على شخص جديد', note: 'ألتقي بمن يحتاج ما أعرف' },
  { num: '04', text: 'أتعلم شيئًا جديدًا', note: 'وأحصل على ما ينقصني' },
];

export const IdeaFlow: React.FC = () => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div ref={ref} className="w-full">
      {/* Desktop: horizontal flow */}
      <div className="hidden items-center justify-between gap-2 md:flex">
        {STEPS.map((step, i) => (
          <div key={step.num} className="flex flex-1 items-center">
            <div
              className={`flex flex-col items-center gap-3 transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 280}ms` }}
            >
              <div className="relative">
                <div className="glass-strong flex h-20 w-20 items-center justify-center rounded-2xl glow-ring">
                  <span className="font-mono text-xs text-teal-400">{step.num}</span>
                </div>
                <div
                  className="absolute -inset-1 rounded-2xl bg-teal-400/10 blur-lg"
                  style={{ animation: `breathe ${4 + i}s ease-in-out infinite` }}
                />
              </div>
              <h4 className="font-display text-lg font-bold text-slate-100">{step.text}</h4>
              <p className="font-body text-xs text-slate-500">{step.note}</p>
            </div>
            {i < STEPS.length - 1 && (
              <svg
                className={`mx-1 h-8 w-12 flex-shrink-0 transition-opacity duration-500 ${
                  visible ? 'opacity-60' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${i * 280 + 200}ms` }}
                viewBox="0 0 48 32"
                fill="none"
              >
                {/* In RTL, flow goes right-to-left, so arrow points left */}
                <path
                  d="M46 16 L4 16 M12 8 L4 16 L12 24"
                  stroke="url(#arrow-grad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="60"
                  style={{ animation: visible ? `drift-line 1.2s ease-out ${i * 280 + 300}ms forwards` : 'none' }}
                />
                <defs>
                  <linearGradient id="arrow-grad" x1="46" y1="16" x2="4" y2="16" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#0e7490" />
                  </linearGradient>
                </defs>
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical flow */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        {STEPS.map((step, i) => (
          <div key={step.num}>
            <div
              className={`flex items-center gap-4 transition-all duration-700 ${
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className="glass-strong flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl">
                <span className="font-mono text-xs text-teal-400">{step.num}</span>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-slate-100">{step.text}</h4>
                <p className="font-body text-xs text-slate-500">{step.note}</p>
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <div className="mr-7 my-2 h-6 w-px bg-gradient-to-b from-teal-400/50 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
