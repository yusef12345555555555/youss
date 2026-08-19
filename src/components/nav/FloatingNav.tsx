import { useEffect, useState } from 'react';
import { CHAPTERS, type ChapterId } from '@/lib/chapters';

interface FloatingNavProps {
  current: ChapterId;
  onNavigate: (id: ChapterId) => void;
  /** When true, nav is hidden (e.g. during intro). */
  hidden?: boolean;
}

/**
 * FloatingNav — a minimal, cinematic navigation that feels like part of the
 * digital ecosystem. A small floating indicator shows the current chapter.
 * On desktop it's a vertical pill on the side; on mobile a compact drawer.
 */
export const FloatingNav: React.FC<FloatingNavProps> = ({ current, onNavigate, hidden }) => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!hidden) {
      const t = setTimeout(() => setMounted(true), 200);
      return () => clearTimeout(t);
    }
    setMounted(false);
  }, [hidden]);

  const currentIndex = CHAPTERS.findIndex((c) => c.id === current);

  return (
    <>
      {/* Desktop side rail */}
      <div
        className={`fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-3 transition-all duration-700 lg:flex ${
          mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}
      >
        {CHAPTERS.map((ch, i) => {
          const active = ch.id === current;
          return (
            <button
              key={ch.id}
              onClick={() => onNavigate(ch.id)}
              className="group flex items-center gap-3"
              aria-label={ch.label}
            >
              <span
                className={`font-mono text-xs transition-all duration-500 ${
                  active
                    ? 'text-teal-300 opacity-100 translate-x-0'
                    : 'text-slate-500 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`relative flex h-2 w-2 items-center justify-center rounded-full transition-all duration-500 ${
                  active ? 'scale-100' : 'scale-75'
                }`}
              >
                <span
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    active
                      ? 'bg-teal-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]'
                      : 'bg-slate-600 group-hover:bg-teal-500'
                  }`}
                />
                {active && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-teal-400/40" />
                )}
              </span>
              <span className="font-mono text-[10px] text-slate-600">
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile top bar */}
      <div
        className={`fixed right-4 top-4 z-50 flex items-center gap-2 transition-all duration-700 lg:hidden ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-teal-300"
          aria-label="القائمة"
        >
          <div className="flex flex-col gap-1">
            <span className={`h-px w-4 bg-current transition-all ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-current transition-all ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
          </div>
        </button>
        <div className="glass flex items-center gap-2 rounded-full px-3 py-2">
          <span className="chapter-dot" />
          <span className="font-mono text-xs text-teal-300">
            {String(currentIndex + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
          </span>
          <span className="font-body text-xs text-slate-300">{CHAPTERS[currentIndex]?.label}</span>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-ink-0/80 backdrop-blur-md" />
          <div className="absolute right-0 top-0 flex h-full w-72 flex-col gap-1 bg-ink-100/95 p-6 pt-20 shadow-2xl">
            {CHAPTERS.map((ch, i) => {
              const active = ch.id === current;
              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    onNavigate(ch.id);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-right transition-all ${
                    active
                      ? 'glass-strong text-teal-300'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <span className="font-display text-lg">{ch.label}</span>
                  <span className="font-mono text-xs text-slate-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
