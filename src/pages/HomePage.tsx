import { useEffect, useRef, useState } from 'react';
import { ParticleField } from '@/components/particles/ParticleField';
import { SkillConstellation } from '@/components/home/SkillConstellation';
import { IdeaFlow } from '@/components/home/IdeaFlow';
import { useReveal } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

interface HomePageProps {
  onNavigate: (id: ChapterId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [heroOpacity, setHeroOpacity] = useState(1);

  // Track scroll for hero parallax + statement transformation
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrollY(y);
        // Fade hero content as user scrolls past it
        const fade = Math.max(0, 1 - y / 600);
        setHeroOpacity(fade);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Determine which interactive statement is active based on scroll
  const statementIndex = scrollY < 200 ? 0 : scrollY < 450 ? 1 : 2;

  return (
    <div className="theme-teal relative">
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[640px] w-full overflow-hidden"
      >
        {/* Background particle ecosystem */}
        <div className="absolute inset-0">
          <ParticleField
            count={120}
            connectDistance={120}
            speed={0.2}
            ambient
            className="absolute inset-0"
          />
        </div>

        {/* Atmospheric gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(8,145,178,0.08) 0%, transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(5,6,10,0.8) 0%, transparent 50%)',
          }}
        />

        {/* Floating skill labels */}
        <SkillConstellation className="hidden sm:block" />

        {/* Hero content */}
        <div
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
          style={{ opacity: heroOpacity }}
        >
          {/* Statement 1 */}
          <div className={`${statementIndex === 0 ? 'block' : 'hidden'}`}>
            <div className="animate-fade-up">
              <span className="eyebrow mb-6 block">نتعلم — تجربة معرفية</span>
              <h1 className="font-display text-4xl font-extrabold leading-tight text-slate-50 sm:text-5xl md:text-6xl lg:text-7xl">
                المعرفة لا يجب أن
                <br />
                <span className="text-gradient-teal">تسير في اتجاه واحد.</span>
              </h1>
            </div>
          </div>

          {/* Statement 2 — emerges on scroll */}
          <div className={`${statementIndex === 1 ? 'block' : 'hidden'}`}>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-slate-50 sm:text-5xl md:text-6xl">
              ماذا لو كان كل طالب
              <br />
              <span className="text-gradient-teal">قادرًا على تعليم شيء؟</span>
            </h1>
          </div>

          {/* Statement 3 */}
          <div className={`${statementIndex === 2 ? 'block' : 'hidden'}`}>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-slate-50 sm:text-4xl md:text-5xl">
              وماذا لو كان هناك طالب آخر
              <br />
              <span className="text-gradient-teal">يحتاج هذا الشيء بالضبط؟</span>
            </h1>
          </div>

          {/* Scroll hint */}
          {statementIndex === 0 && (
            <div
              className="absolute bottom-10 flex flex-col items-center gap-2"
              style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
            >
              <span className="font-mono text-xs text-slate-500">مرّر للأسفل</span>
              <div className="h-8 w-px bg-gradient-to-b from-teal-400/60 to-transparent" />
            </div>
          )}
        </div>
      </section>

      {/* ===== HERO CONTINUATION — the netaalem explanation ===== */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="text-center">
              <h2 className="mb-8 font-display text-5xl font-extrabold text-gradient-teal md:text-7xl">
                نتعلم
              </h2>
              <p className="mb-6 font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                في كل جامعة، هناك طالب يمتلك مهارة يتمنى غيره أن يتعلمها، وطالب آخر يبحث عن شخص
                يشاركه معرفة يعرفها هو بالفعل.
              </p>
              <p className="mb-6 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                المشكلة ليست أن المعرفة قليلة.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                المشكلة أن أصحاب المعرفة لا يجدون دائمًا الطريق إلى من يحتاجها.
              </p>
            </div>
          </RevealBlock>
        </div>

        {/* Divider line */}
        <div className="mx-auto mt-20 h-px max-w-2xl bg-gradient-to-l from-transparent via-teal-500/30 to-transparent" />
      </section>

      {/* ===== THE CENTRAL IDEA ===== */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34,211,238,0.04) 0%, transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">الفكرة المركزية</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                فكرة بسيطة…
                <br />
                <span className="text-gradient-teal">بإمكانيات كبيرة.</span>
              </h2>
            </div>
          </RevealBlock>

          <RevealBlock delay={1}>
            <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                نتعلم لا تبدأ من فكرة أن هناك شخصًا يملك كل الإجابات.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                بل تبدأ من فكرة أبسط وأكثر واقعية:
              </p>
              <p className="font-body text-xl font-medium leading-relaxed text-teal-200 md:text-2xl">
                كل شخص يعرف شيئًا. وكل شخص لديه شيء يريد أن يتعلمه.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                وعندما نضع الاثنين في المكان الصحيح، تتحول المعرفة من شيء ساكن إلى علاقة، ومن
                علاقة إلى تجربة، ومن تجربة إلى مهارة جديدة.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={2}>
            <IdeaFlow />
          </RevealBlock>
        </div>
      </section>

      {/* ===== WHY THIS MATTERS ===== */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <WhyMattersSection />
      </section>

      {/* ===== THE PROMISE ===== */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <PromiseSection />
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden py-32 md:py-40">
        <CtaSection onNavigate={onNavigate} />
      </section>
    </div>
  );
};

/* ===== Sub-sections ===== */

const WhyMattersSection: React.FC = () => {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.25 });
  return (
    <div ref={ref} className="mx-auto max-w-5xl px-6">
      <RevealBlock>
        <div className="mb-12 text-center">
          <span className="eyebrow mb-4 block">لماذا يهم هذا؟</span>
          <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
            في الجامعة…
            <br />
            <span className="text-gradient-teal">المعرفة موجودة حولك.</span>
          </h2>
        </div>
      </RevealBlock>

      <RevealBlock delay={1}>
        <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
          <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
            قد تجلس في نفس المدرج مع شخص يتقن التصميم، بينما تبحث أنت منذ أسابيع عن شخص يساعدك
            في أول مشروع لك.
          </p>
          <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            وقد يكون بجوارك طالب يفهم البرمجة بطريقة ممتازة، لكنه يحتاج إلى من يساعده في التسويق
            أو العرض أو المحاسبة.
          </p>
          <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
            نحن نلتقي كل يوم. لكننا لا نعرف دائمًا ماذا يستطيع الشخص الآخر أن يقدم.
          </p>
          <p className="font-body text-xl font-medium leading-relaxed text-teal-200 md:text-2xl">
            وهنا تبدأ فكرة نتعلم.
          </p>
        </div>
      </RevealBlock>

      {/* Visual: expanding university environment */}
      <RevealBlock delay={2}>
        <div className="relative mx-auto h-64 max-w-3xl">
          <svg viewBox="0 0 800 260" className="h-full w-full" fill="none">
            {/* Discovered connections forming */}
            {[...Array(7)].map((_, i) => {
              const x1 = 100 + i * 90;
              const y1 = 130 + Math.sin(i * 1.3) * 60;
              const x2 = 100 + ((i + 2) % 7) * 90;
              const y2 = 130 + Math.sin(((i + 2) * 1.3)) * 60;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#why-grad)"
                  strokeWidth="1"
                  opacity={visible ? 0.5 : 0}
                  style={{ transition: `opacity 1s ease ${i * 150}ms` }}
                />
              );
            })}
            {/* Nodes */}
            {[...Array(8)].map((_, i) => {
              const x = 80 + i * 90;
              const y = 130 + Math.sin(i * 1.3) * 60;
              return (
                <g key={i} style={{ transition: `opacity 0.8s ease ${i * 100}ms`, opacity: visible ? 1 : 0 }}>
                  <circle cx={x} cy={y} r="10" fill="#0e1119" stroke="#22d3ee" strokeWidth="1.5" />
                  <circle cx={x} cy={y} r="4" fill="#67e8f9" />
                </g>
              );
            })}
            <defs>
              <linearGradient id="why-grad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22d3ee" stopOpacity="0.2" />
                <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.7" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </RevealBlock>
    </div>
  );
};

const PromiseSection: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-6">
      <RevealBlock>
        <div className="text-center">
          <span className="eyebrow mb-4 block">الوعد</span>
          <h2 className="mb-10 font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
            نحن لا نبني مكانًا
            <br />
            <span className="text-gradient-teal">للتعلم فقط.</span>
          </h2>
        </div>
      </RevealBlock>

      <RevealBlock delay={1}>
        <div className="space-y-6 text-center">
          <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
            نحن نحاول بناء بيئة يصبح فيها تبادل المعرفة جزءًا طبيعيًا من حياة الطالب.
          </p>
          <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            بيئة لا يكون فيها الطالب متلقيًا فقط.
          </p>
          <p className="font-body text-xl font-medium leading-relaxed text-teal-200 md:text-2xl">
            بل معلّمًا عندما يمتلك المعرفة، ومتعلّمًا عندما يبحث عنها، وشريكًا عندما يستطيع أن
            يضيف شيئًا إلى رحلة شخص آخر.
          </p>
        </div>
      </RevealBlock>
    </div>
  );
};

const CtaSection: React.FC<{ onNavigate: (id: ChapterId) => void }> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-3xl px-6 text-center">
      <RevealBlock>
        <div className="relative inline-block">
          <div
            className="absolute -inset-8 rounded-full bg-teal-400/5 blur-2xl"
            style={{ animation: 'breathe 4s ease-in-out infinite' }}
          />
          <h2 className="relative mb-6 font-display text-4xl font-extrabold text-slate-50 md:text-6xl">
            اكتشف <span className="text-gradient-teal">الفكرة</span>
          </h2>
        </div>
      </RevealBlock>

      <RevealBlock delay={1}>
        <p className="mb-12 font-body text-lg leading-relaxed text-slate-400 md:text-xl">
          رحلتنا تبدأ من سؤال واحد: ماذا يحدث عندما نربط المعرفة بمن يحتاجها؟
        </p>
      </RevealBlock>

      <RevealBlock delay={2}>
        <button
          onClick={() => onNavigate('problem')}
          className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
        >
          <span className="absolute inset-0 bg-gradient-to-l from-teal-600/20 via-teal-500/10 to-teal-600/20" />
          <span className="absolute inset-0 glass-strong rounded-full" />
          <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]" />
          <span className="relative font-display text-lg font-bold text-teal-100">
            اكتشف الفكرة
          </span>
          <svg
            className="relative h-5 w-5 text-teal-300 transition-transform duration-300 group-hover:-translate-x-1"
            viewBox="0 0 20 20"
            fill="none"
          >
            {/* RTL: arrow points left */}
            <path d="M16 10 L5 10 M10 5 L5 10 L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </RevealBlock>
    </div>
  );
};

/* ===== Helper ===== */
const RevealBlock: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 | 3 | 4 }> = ({
  children,
  delay = 0,
}) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : '';
  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} ${visible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
};
