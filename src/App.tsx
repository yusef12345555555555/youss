import { useCallback, useEffect, useRef, useState } from 'react';
import { CinematicIntro } from '@/components/intro/CinematicIntro';
import { FloatingNav } from '@/components/nav/FloatingNav';
import { HomePage } from '@/pages/HomePage';
import { ProblemPage } from '@/pages/ProblemPage';
import { IdeaPage } from '@/pages/IdeaPage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { NetworkPage } from '@/pages/NetworkPage';
import { ExchangePage } from '@/pages/ExchangePage';
import { ImpactPage } from '@/pages/ImpactPage';
import { FuturePage } from '@/pages/FuturePage';
import { StoryPage } from '@/pages/StoryPage';
import { CreatorPage } from '@/pages/CreatorPage';
import { CHAPTERS, type ChapterId } from '@/lib/chapters';

type AppState = 'intro' | 'transition' | 'chapter' | 'ending';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('intro');
  const [currentChapter, setCurrentChapter] = useState<ChapterId>('home');
  const [transitionDir, setTransitionDir] = useState<'forward' | 'backward'>('forward');
  const [transitionKey, setTransitionKey] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  const handleIntroComplete = useCallback(() => {
    setState('chapter');
  }, []);

  const handleNavigate = useCallback(
    (id: ChapterId) => {
      if (id === currentChapter) return;

      // The creator chapter triggers the cinematic ending overlay
      if (id === 'creator') {
        setCurrentChapter(id);
        setState('ending');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      const currentIdx = CHAPTERS.findIndex((c) => c.id === currentChapter);
      const nextIdx = CHAPTERS.findIndex((c) => c.id === id);
      setTransitionDir(nextIdx > currentIdx ? 'forward' : 'backward');
      setCurrentChapter(id);
      setTransitionKey((k) => k + 1);
      setState('transition');

      window.setTimeout(() => {
        setState('chapter');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 900);
    },
    [currentChapter],
  );

  const handleRestart = useCallback(() => {
    setState('intro');
    setCurrentChapter('home');
  }, []);

  // Keyboard navigation (arrow keys)
  useEffect(() => {
    if (state !== 'chapter') return;
    const onKey = (e: KeyboardEvent) => {
      const idx = CHAPTERS.findIndex((c) => c.id === currentChapter);
      if (e.key === 'ArrowLeft' && idx < CHAPTERS.length - 1) {
        handleNavigate(CHAPTERS[idx + 1].id);
      } else if (e.key === 'ArrowRight' && idx > 0) {
        handleNavigate(CHAPTERS[idx - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, currentChapter, handleNavigate]);

  if (state === 'intro') {
    return <CinematicIntro onComplete={handleIntroComplete} />;
  }

  // Cinematic ending — full-screen overlay
  if (state === 'ending') {
    return <CreatorPage onRestart={handleRestart} />;
  }

  return (
    <div ref={mainRef} className="relative min-h-screen bg-ink-0">
      {/* Floating navigation */}
      <FloatingNav current={currentChapter} onNavigate={handleNavigate} />

      {/* Transition overlay */}
      {state === 'transition' && (
        <div className="fixed inset-0 z-[60] pointer-events-none">
          <div
            className="absolute inset-0 bg-ink-0"
            style={{
              animation: `${transitionDir === 'forward' ? 'fade-up' : 'scale-in'} 0.9s ease-out`,
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(34,211,238,0.08) 0%, transparent 50%)',
                animation: 'breathe 0.9s ease-in-out',
              }}
            />
          </div>
        </div>
      )}

      {/* Chapter content */}
      <div key={transitionKey} className="animate-fade-up">
        <ChapterRouter chapter={currentChapter} onNavigate={handleNavigate} />
      </div>

      {/* Minimal footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-2 font-display text-sm text-slate-500">
            نتعلم — تجربة معرفية سينمائية
          </p>
          <p className="font-mono text-xs text-slate-600">
            فكرة وتنفيذ: الطالب يوسف عادل
          </p>
          <p className="mt-2 font-body text-xs text-slate-700">
            المعرفة أقوى عندما نتبادلها.
          </p>
        </div>
      </footer>
    </div>
  );
};

const ChapterRouter: React.FC<{ chapter: ChapterId; onNavigate: (id: ChapterId) => void }> = ({
  chapter,
  onNavigate,
}) => {
  switch (chapter) {
    case 'home':
      return <HomePage onNavigate={onNavigate} />;
    case 'problem':
      return <ProblemPage onNavigate={onNavigate} />;
    case 'idea':
      return <IdeaPage onNavigate={onNavigate} />;
    case 'how':
      return <HowItWorksPage onNavigate={onNavigate} />;
    case 'network':
      return <NetworkPage onNavigate={onNavigate} />;
    case 'exchange':
      return <ExchangePage onNavigate={onNavigate} />;
    case 'impact':
      return <ImpactPage onNavigate={onNavigate} />;
    case 'future':
      return <FuturePage onNavigate={onNavigate} />;
    case 'story':
      return <StoryPage onNavigate={onNavigate} />;
    case 'creator':
      // Handled at the App level as a cinematic overlay
      return null;
    default:
      return <HomePage onNavigate={onNavigate} />;
  }
};

export default App;
