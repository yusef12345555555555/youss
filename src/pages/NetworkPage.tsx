/**
 * NetworkPage — THE LIVING NETWORK
 *
 * The biggest visual moment: a massive knowledge network where the user
 * feels like floating inside it. Thousands of student nodes, hundreds of
 * skills, thousands of possible connections. The network grows as the
 * user scrolls. Skill clusters exist as regions. Selecting a skill
 * makes the network respond — irrelevant nodes fade, relevant ones brighten.
 *
 * Visual concept: a deep 3D space with clustered regions of knowledge.
 * The camera pulls backward to reveal the network forms a community shape.
 * Transition to Part 3 happens through the network itself.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField, type ParticleFieldHandle } from '@/components/particles/ParticleField';
import { useReveal, useScrollProgress } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

// Network palette for this page's theme (amber/gold — "the living network")
const NETWORK_PALETTE = [
  { r: 251, g: 191, b: 36 }, // amber-400
  { r: 252, g: 211, b: 77 }, // amber-300
  { r: 253, g: 230, b: 138 }, // amber-200
  { r: 245, g: 158, b: 11 }, // amber-500
];

interface NetworkPageProps {
  onNavigate: (id: ChapterId) => void;
}

// Skill clusters — regions in the 3D network
interface Cluster {
  id: string;
  name: string;
  skills: string[];
  // Position in the network space (% of viewport)
  x: number;
  y: number;
  color: string;
}

const CLUSTERS: Cluster[] = [
  {
    id: 'tech',
    name: 'التكنولوجيا',
    skills: ['برمجة', 'ذكاء اصطناعي', 'تطوير مواقع', 'تحليل بيانات'],
    x: 25,
    y: 30,
    color: '#22d3ee',
  },
  {
    id: 'design',
    name: 'التصميم',
    skills: ['UI/UX', 'Graphic Design', 'Branding', 'Motion'],
    x: 70,
    y: 25,
    color: '#a5f3fc',
  },
  {
    id: 'business',
    name: 'الأعمال',
    skills: ['محاسبة', 'تسويق', 'إدارة', 'ريادة أعمال'],
    x: 30,
    y: 70,
    color: '#fbbf24',
  },
  {
    id: 'languages',
    name: 'اللغات',
    skills: ['English', 'French', 'German', 'Arabic'],
    x: 75,
    y: 72,
    color: '#93c5fd',
  },
];

// All skills for the interactive selector
const ALL_SKILLS = CLUSTERS.flatMap((c) => c.skills);

// Related skills map — when a skill is selected, these are "related"
const RELATED_SKILLS: Record<string, string[]> = {
  'محاسبة': ['Excel', 'Financial Analysis', 'Business', 'Data Analysis'],
  'Excel': ['محاسبة', 'تحليل بيانات', 'Business', 'إدارة'],
  'برمجة': ['تطوير مواقع', 'ذكاء اصطناعي', 'تحليل بيانات', 'Data Analysis'],
  'UI/UX': ['Graphic Design', 'Branding', 'Motion', 'تصميم'],
  'تسويق': ['Branding', 'إدارة', 'ريادة أعمال', 'Business'],
  default: ['Excel', 'Business', 'Data Analysis'],
};

export const NetworkPage: React.FC<NetworkPageProps> = ({ onNavigate }) => {
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [networkGrown, setNetworkGrown] = useState(false);
  const { ref: growthRef, progress } = useScrollProgress<HTMLDivElement>();

  // Grow the network as user scrolls into the growth section
  useEffect(() => {
    if (progress > 0.15 && !networkGrown) {
      setNetworkGrown(true);
      fieldRef.current?.setDensity(160);
    }
  }, [progress, networkGrown]);

  // Related skills for the selected skill
  const relatedSkills = selectedSkill
    ? RELATED_SKILLS[selectedSkill] ?? RELATED_SKILLS.default
    : [];

  return (
    <div className="theme-amber relative">
      {/* Background — denser, more alive network */}
      <div className="fixed inset-0 z-0">
        <ParticleField
          handleRef={fieldRef}
          count={160}
          connectDistance={100}
          speed={0.15}
          palette={NETWORK_PALETTE}
          ambient
          className="absolute inset-0"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(251,191,36,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ===== INITIAL STATE ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block">الفصل الرابع — الشبكة</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl lg:text-7xl">
            شبكة المعرفة
            <br />
            <span className="text-gradient-teal">الحية.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            كل طالب نقطة. كل مهارة ضوء. كل اتصال معرفة تنتقل من شخص إلى شخص. هذه ليست قائمة
            أسماء — بل كائن حي ينمو مع كل تبادل.
          </p>
        </RevealBlock>

        {/* Growth indicator */}
        <RevealBlock delay={3}>
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="font-display text-2xl font-extrabold text-teal-200 md:text-3xl">
              كل طالب يعرف شيئًا.
            </p>
            <div className="flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-teal-400"
                  style={{
                    animation: `pulse-glow 2s ease-in-out ${i * 0.4}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">استكشف</span>
          <div className="h-8 w-px bg-gradient-to-b from-teal-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== SKILL CLUSTERS ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <span className="eyebrow mb-4 block">مناطق المعرفة</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                أربع مناطق.
                <br />
                <span className="text-gradient-teal">شبكة واحدة.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-slate-400 md:text-lg">
                المهارات لا تطفو عشوائيًا. تتجمع في مناطق معرفية داخل الشبكة. كل منطقة عالم
                صغير، وكل عالم متصل بالآخر.
              </p>
            </div>
          </RevealBlock>

          {/* Cluster map — spatial, not cards */}
          <RevealBlock delay={1}>
            <div className="relative h-[500px] w-full overflow-hidden rounded-3xl border border-white/5 bg-ink-100/30 md:h-[600px]">
              {/* Connection lines between clusters */}
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {CLUSTERS.map((c1, i) =>
                  CLUSTERS.slice(i + 1).map((c2, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={c1.x}
                      y1={c1.y}
                      x2={c2.x}
                      y2={c2.y}
                      stroke="rgba(34,211,238,0.12)"
                      strokeWidth="0.2"
                      strokeDasharray="0.5 0.5"
                    />
                  )),
                )}
              </svg>

              {/* Cluster regions */}
              {CLUSTERS.map((cluster, i) => (
                <div
                  key={cluster.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${cluster.x}%`, top: `${cluster.y}%` }}
                >
                  {/* Region glow */}
                  <div
                    className="absolute -inset-20 rounded-full opacity-20 blur-2xl"
                    style={{ background: cluster.color, animation: `breathe ${5 + i}s ease-in-out infinite` }}
                  />
                  {/* Cluster node */}
                  <div className="relative">
                    <div
                      className="glass-strong mb-4 rounded-2xl px-5 py-4 text-center"
                      style={{ borderColor: `${cluster.color}40` }}
                    >
                      <h3 className="font-display text-lg font-bold" style={{ color: cluster.color }}>
                        {cluster.name}
                      </h3>
                    </div>
                    {/* Skills in this cluster */}
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {cluster.skills.map((skill, si) => (
                        <button
                          key={skill}
                          onClick={() => setSelectedSkill(skill)}
                          className={`glass rounded-full px-3 py-1.5 font-mono text-[11px] transition-all duration-300 hover:scale-110 ${
                            selectedSkill === skill
                              ? 'ring-2 ring-teal-400/60 text-teal-100'
                              : 'text-slate-400'
                          }`}
                          style={{
                            animation: `float-soft ${4 + si * 0.3}s ease-in-out ${si * 0.2}s infinite`,
                          }}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Floating student nodes between clusters */}
              {[...Array(20)].map((_, i) => {
                const x = 10 + (i * 4.2) % 80;
                const y = 10 + (i * 7.3) % 80;
                return (
                  <div
                    key={i}
                    className="absolute h-1.5 w-1.5 rounded-full bg-teal-400/30"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animation: `float-soft ${6 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`,
                    }}
                  />
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== INTERACTIVE SELECTION ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-12 text-center">
              <span className="eyebrow mb-4 block">تفاعل مع الشبكة</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                اختر مهارة.
                <br />
                <span className="text-gradient-teal">شاهد الشبكة تستجيب.</span>
              </h2>
            </div>
          </RevealBlock>

          {/* Skill selector */}
          <RevealBlock delay={1}>
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {ALL_SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedSkill(skill === selectedSkill ? null : skill)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-all duration-300 ${
                    selectedSkill === skill
                      ? 'glass-strong text-teal-100 ring-1 ring-teal-400/50 scale-105'
                      : 'glass text-slate-400 hover:text-teal-200'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </RevealBlock>

          {/* Selection result */}
          {selectedSkill && (
            <RevealBlock delay={1}>
              <div className="mx-auto max-w-2xl">
                <div className="glass-strong rounded-2xl p-8 text-center">
                  <div className="mb-4 flex items-center justify-center gap-3">
                    <span className="chapter-dot" />
                    <span className="font-mono text-xs text-teal-300">المهارة المختارة</span>
                    <span className="font-display text-lg font-bold text-teal-100">{selectedSkill}</span>
                  </div>

                  {/* Related skills */}
                  <div className="mb-6">
                    <p className="mb-3 font-body text-xs text-slate-500">مهارات مرتبطة</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {relatedSkills.map((s, i) => (
                        <span
                          key={s}
                          className="glass rounded-full px-3 py-1.5 font-mono text-xs text-teal-200"
                          style={{
                            animation: `fade-up 0.5s ease ${i * 100}ms both`,
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Statement */}
                  <h3 className="font-display text-xl font-extrabold text-slate-50 md:text-2xl">
                    مهارة واحدة يمكن أن
                    <br />
                    <span className="text-gradient-teal">تقودك إلى عشرات الأشخاص.</span>
                  </h3>

                  {/* Visual: brightened relevant nodes */}
                  <div className="mt-6 flex items-center justify-center gap-2">
                    {[...Array(8)].map((_, i) => (
                      <span
                        key={i}
                        className="h-2 w-2 rounded-full bg-teal-400"
                        style={{
                          animation: `pulse-glow 1.5s ease-in-out ${i * 0.15}s infinite`,
                          boxShadow: '0 0 8px rgba(34,211,238,0.6)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </RevealBlock>
          )}
        </div>
      </section>

      {/* ===== NETWORK COPY ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                في نتعلم، لا ننظر إلى الطالب باعتباره ملفًا يحتوي على اسم وصورة ومجموعة من
                المهارات.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                نراه كنقطة داخل شبكة أكبر.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                كل مهارة يمتلكها قد تكون بداية لاتصال جديد. وكل شيء يريد تعلمه قد يقوده إلى شخص
                لم يكن يعرف بوجوده.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={1}>
            <h3 className="mt-12 font-display text-2xl font-extrabold text-slate-50 md:text-4xl">
              كلما زادت الروابط…
              <br />
              <span className="text-gradient-teal">زادت قيمة الشبكة.</span>
            </h3>
          </RevealBlock>
        </div>
      </section>

      {/* ===== NETWORK GROWTH (scroll-driven) ===== */}
      <section ref={growthRef} className="relative z-10 py-32 md:py-48">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <RevealBlock>
            <div className="mb-12">
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                مع كل طالب ينضم، تنمو الشبكة. مع كل تبادل، تزداد قوة.
              </p>
            </div>
          </RevealBlock>

          {/* Growth visualization */}
          <RevealBlock delay={1}>
            <div className="relative mx-auto h-64 max-w-2xl">
              <svg viewBox="0 0 400 200" className="h-full w-full">
                {/* Growing network */}
                {[...Array(30)].map((_, i) => {
                  const angle = (i / 30) * Math.PI * 2;
                  const r = 30 + (i % 5) * 25;
                  const x = 200 + Math.cos(angle) * r;
                  const y = 100 + Math.sin(angle) * r;
                  return (
                    <g key={i}>
                      <line
                        x1="200"
                        y1="100"
                        x2={x}
                        y2={y}
                        stroke="#22d3ee"
                        strokeWidth="0.5"
                        opacity={progress > i / 30 ? 0.3 : 0}
                        style={{ transition: 'opacity 0.5s ease' }}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="3"
                        fill="#22d3ee"
                        opacity={progress > i / 30 ? 0.8 : 0}
                        style={{ transition: 'opacity 0.5s ease' }}
                      />
                    </g>
                  );
                })}
                {/* Center */}
                <circle cx="200" cy="100" r="6" fill="#67e8f9" />
                <circle cx="200" cy="100" r="12" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.4" />
              </svg>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== NETWORK TRANSFORMATION ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <h2 className="mb-8 font-display text-3xl font-extrabold leading-tight text-slate-50 md:text-5xl">
            ليست شبكة من المهارات فقط.
          </h2>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h3 className="mb-16 font-display text-3xl font-extrabold leading-tight md:text-5xl">
            <span className="text-gradient-teal">إنها شبكة من الأشخاص.</span>
          </h3>
        </RevealBlock>

        {/* The community shape — network forming a recognizable form */}
        <RevealBlock delay={2}>
          <div className="relative">
            <svg viewBox="0 0 200 200" className="h-48 w-48 md:h-64 md:w-64">
              {/* Community shape — interconnected human-like form */}
              {[...Array(15)].map((_, i) => {
                const angle = (i / 15) * Math.PI * 2;
                const r = 60 + (i % 3) * 15;
                const x = 100 + Math.cos(angle) * r;
                const y = 100 + Math.sin(angle) * r;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="4" fill="#22d3ee" opacity="0.7" />
                    {i > 0 && (
                      <line
                        x1={100 + Math.cos(angle - (Math.PI * 2) / 15) * r}
                        y1={100 + Math.sin(angle - (Math.PI * 2) / 15) * r}
                        x2={x}
                        y2={y}
                        stroke="#22d3ee"
                        strokeWidth="0.5"
                        opacity="0.3"
                      />
                    )}
                  </g>
                );
              })}
              <circle cx="100" cy="100" r="8" fill="#67e8f9" />
            </svg>
          </div>
        </RevealBlock>

        {/* Transition to Part 3 */}
        <RevealBlock delay={3}>
          <div className="mt-16 flex flex-col items-center gap-6">
            <p className="font-body text-base leading-relaxed text-slate-400 md:text-lg">
              خلف كل نقطة… إنسان. خلف كل خط… قصة.
            </p>
            <button
              onClick={() => onNavigate('impact')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                الطالب × الطالب
              </span>
              <svg className="relative h-5 w-5 text-teal-300 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none">
                <path d="M16 10 L5 10 M10 5 L5 10 L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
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
