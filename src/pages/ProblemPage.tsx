/**
 * ProblemPage — THE KNOWLEDGE OBSERVATORY
 *
 * The network from Home breaks apart. The user enters a digital observatory
 * where thousands of disconnected student nodes float in space. We follow
 * a fictional student "يوسف" who has skills but can't find the person who
 * needs them. Interactive node discovery lets the user explore the problem
 * firsthand.
 *
 * Visual concept: deep spatial environment, sparse connections, isolated
 * student nodes with tiny skill labels. Warm amber accents signal the
 * "missing connection" theme, contrasting the teal of the Home.
 */

import { useEffect, useRef, useState } from 'react';
import { ParticleField, type ParticleFieldHandle } from '@/components/particles/ParticleField';
import { useReveal } from '@/hooks/useReveal';
import type { ChapterId } from '@/lib/chapters';

interface ProblemPageProps {
  onNavigate: (id: ChapterId) => void;
}

// Network palette for this page's theme (warm rose — "broken connections")
const PROBLEM_PALETTE = [
  { r: 251, g: 113, b: 133 }, // rose-400
  { r: 253, g: 164, b: 175 }, // rose-300
  { r: 248, g: 113, b: 113 }, // red-400
  { r: 254, g: 202, b: 202 }, // red-200
];

// Observatory student nodes — floating in space with skills
interface ObservatoryNode {
  id: number;
  x: number; // % position
  y: number; // %
  skills: string[];
  wants: string[];
  size: number;
}

const OBSERVATORY_NODES: ObservatoryNode[] = [
  { id: 1, x: 15, y: 30, skills: ['تصميم', 'Photoshop', 'Branding'], wants: ['Excel'], size: 1 },
  { id: 2, x: 75, y: 25, skills: ['برمجة', 'Python'], wants: ['تسويق'], size: 0.85 },
  { id: 3, x: 45, y: 60, skills: ['Excel', 'محاسبة'], wants: ['UI/UX'], size: 1.1 },
  { id: 4, x: 85, y: 70, skills: ['UI/UX', 'Figma'], wants: ['تحليل بيانات'], size: 0.9 },
  { id: 5, x: 25, y: 75, skills: ['تسويق', 'إدارة'], wants: ['برمجة'], size: 1 },
  { id: 6, x: 60, y: 40, skills: ['ذكاء اصطناعي'], wants: ['لغات'], size: 0.8 },
  { id: 7, x: 35, y: 15, skills: ['لغات', 'English'], wants: ['محاسبة'], size: 0.85 },
  { id: 8, x: 90, y: 50, skills: ['مونتاج', 'تصوير'], wants: ['إدارة'], size: 0.9 },
];

export const ProblemPage: React.FC<ProblemPageProps> = ({ onNavigate }) => {
  const fieldRef = useRef<ParticleFieldHandle>(null);
  const [selectedNode, setSelectedNode] = useState<ObservatoryNode | null>(null);
  const [secondNode, setSecondNode] = useState<ObservatoryNode | null>(null);
  const [showMatch, setShowMatch] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => fieldRef.current?.setDensity(50), 600);
    return () => clearTimeout(t);
  }, []);

  // Check for potential exchange between two selected nodes
  useEffect(() => {
    if (selectedNode && secondNode) {
      const firstOffersSecondWants = selectedNode.skills.some((s) => secondNode.wants.includes(s));
      const secondOffersFirstWants = secondNode.skills.some((s) => selectedNode.wants.includes(s));
      setShowMatch(firstOffersSecondWants && secondOffersFirstWants);
    } else {
      setShowMatch(false);
    }
  }, [selectedNode, secondNode]);

  const handleNodeClick = (node: ObservatoryNode) => {
    if (!selectedNode) {
      setSelectedNode(node);
    } else if (selectedNode.id === node.id) {
      setSelectedNode(null);
      setSecondNode(null);
      setShowMatch(false);
    } else {
      setSecondNode(node);
    }
  };

  return (
    <div className="theme-rose relative">
      {/* Fragmented particle background */}
      <div className="fixed inset-0 z-0">
        <ParticleField
          handleRef={fieldRef}
          count={100}
          connectDistance={42}
          speed={0.12}
          variant="fragmented"
          palette={PROBLEM_PALETTE}
          ambient
          className="absolute inset-0"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(248,113,113,0.04) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(5,6,10,0.9) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ===== OPENING — network breaks apart ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <span className="eyebrow mb-6 block text-red-300/70">الفصل الأول — المشكلة</span>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h1 className="mb-8 font-display text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl lg:text-7xl">
            المعرفة ليست في قلة المعرفة.
            <br />
            <span className="text-gradient-warm">المشكلة في أن المعرفة لا تجد طريقها.</span>
          </h1>
        </RevealBlock>
        <RevealBlock delay={2}>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-slate-400 md:text-xl">
            في كل قاعة دراسية، هناك عشرات المهارات الموزّعة بين الطلاب. لكن أحدًا لا يعرف من
            يمتلك ماذا. المعرفة موجودة، لكن الطريق إليها مقطوع.
          </p>
        </RevealBlock>

        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        >
          <span className="font-mono text-xs text-slate-600">تابع</span>
          <div className="h-8 w-px bg-gradient-to-b from-amber-400/40 to-transparent" />
        </div>
      </section>

      {/* ===== THE OBSERVATORY ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <RevealBlock>
            <div className="mb-8 text-center">
              <span className="eyebrow mb-4 block text-amber-300/70">المرصد المعرفي</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                مئات الطلاب…
                <br />
                <span className="text-gradient-warm">وعشرات المهارات.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-slate-400 md:text-lg">
                كل نقطة في هذا الفضاء تمثل طالبًا. بعضهم يحمل علامات مهارات. لكن أغلب الاتصالات
                مفقودة. اقترب من أي نقطة لتكتشف ما يعرفه صاحبها وما يبحث عنه.
              </p>
            </div>
          </RevealBlock>

          {/* Observatory canvas */}
          <RevealBlock delay={1}>
            <div className="relative mt-12 h-[420px] w-full overflow-hidden rounded-3xl border border-white/5 bg-ink-100/40 md:h-[500px]">
              {/* Distant particle stars */}
              <div className="absolute inset-0">
                <ParticleField count={60} connectDistance={30} speed={0.08} ambient className="absolute inset-0" />
              </div>

              {/* Student nodes */}
              {OBSERVATORY_NODES.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const isSecond = secondNode?.id === node.id;
                const isDimmed = (selectedNode || secondNode) && !isSelected && !isSecond;
                return (
                  <button
                    key={node.id}
                    onClick={() => handleNodeClick(node)}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                      isDimmed ? 'opacity-30' : 'opacity-100'
                    }`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  >
                    {/* Node glow */}
                    <div
                      className={`relative flex items-center justify-center rounded-full transition-all duration-500 ${
                        isSelected
                          ? 'bg-amber-400/20 ring-2 ring-amber-400/60'
                          : isSecond
                            ? 'bg-teal-400/20 ring-2 ring-teal-400/60'
                            : 'bg-ink-200/80 ring-1 ring-white/10 group-hover:ring-amber-400/30'
                      }`}
                      style={{
                        width: `${48 * node.size}px`,
                        height: `${48 * node.size}px`,
                        boxShadow: isSelected
                          ? '0 0 30px rgba(251,191,36,0.3)'
                          : isSecond
                            ? '0 0 30px rgba(34,211,238,0.3)'
                            : 'none',
                      }}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                          isSelected
                            ? 'bg-amber-300'
                            : isSecond
                              ? 'bg-teal-300'
                              : 'bg-slate-500 group-hover:bg-amber-300/60'
                        }`}
                      />
                    </div>
                    {/* Skill label (shown on hover or selection) */}
                    <div
                      className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                        isSelected || isSecond
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-1 group-hover:opacity-80 group-hover:translate-y-0'
                      }`}
                    >
                      <span className="glass rounded-full px-2.5 py-1 font-mono text-[10px] text-slate-300">
                        {node.skills[0]}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Connection line between selected nodes */}
              {selectedNode && secondNode && (
                <svg className="pointer-events-none absolute inset-0 h-full w-full">
                  <line
                    x1={`${selectedNode.x}%`}
                    y1={`${selectedNode.y}%`}
                    x2={`${secondNode.x}%`}
                    y2={`${secondNode.y}%`}
                    stroke={showMatch ? '#22d3ee' : '#fbbf24'}
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    style={{ animation: 'drift-line 2s linear infinite' }}
                    opacity={0.7}
                  />
                </svg>
              )}

              {/* Selection info panel */}
              {selectedNode && (
                <div className="absolute bottom-4 right-4 left-4 md:right-auto md:max-w-sm">
                  <div className="glass-strong rounded-2xl p-5">
                    {secondNode ? (
                      <div>
                        <div className="mb-3 flex items-center gap-2">
                          <span className="chapter-dot" />
                          <span className="font-mono text-xs text-teal-300">هل هناك تبادل ممكن؟</span>
                        </div>
                        {showMatch ? (
                          <div className="animate-fade-up">
                            <p className="mb-2 font-display text-lg font-bold text-teal-300">نعم.</p>
                            <p className="font-body text-sm text-slate-300">
                              أحد الطالبين يملك ما يحتاجه الآخر، والعكس صحيح. تبادل معرفة حقيقي
                              ممكن.
                            </p>
                          </div>
                        ) : (
                          <p className="font-body text-sm text-slate-400">
                            لا يوجد تقاطع مباشر. كل منهما يعرف شيئًا يريده الآخر، لكن ليس بالضرورة
                            ما يحتاجه الآخر بالضبط.
                          </p>
                        )}
                        <button
                          onClick={() => {
                            setSelectedNode(null);
                            setSecondNode(null);
                            setShowMatch(false);
                          }}
                          className="mt-3 font-mono text-xs text-slate-500 hover:text-teal-300"
                        >
                          إعادة الاختيار
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <span className="chapter-dot" />
                          <span className="font-mono text-xs text-amber-300">طالب</span>
                        </div>
                        <div className="mb-3">
                          <span className="font-body text-xs text-slate-500">يجيد:</span>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {selectedNode.skills.map((s) => (
                              <span key={s} className="glass rounded-full px-2.5 py-1 font-mono text-[10px] text-teal-200">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="font-body text-xs text-slate-500">يريد أن يتعلم:</span>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {selectedNode.wants.map((s) => (
                              <span key={s} className="glass rounded-full px-2.5 py-1 font-mono text-[10px] text-amber-200">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 font-mono text-[10px] text-slate-600">
                          اختر طالبًا آخر لاكتشاف إمكانية التبادل
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== THE STORY OF يوسف ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-12 text-center">
              <span className="eyebrow mb-4 block text-amber-300/70">قصة طالب</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                <span className="text-gradient-warm">يوسف</span>
              </h2>
            </div>
          </RevealBlock>

          {/* يوسف's node with skills */}
          <RevealBlock delay={1}>
            <div className="mx-auto max-w-3xl">
              <div className="grid gap-6 md:grid-cols-2">
                {/* What يوسف knows */}
                <div className="glass rounded-2xl p-6 text-center md:text-right">
                  <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
                    <span className="h-2 w-2 rounded-full bg-teal-400" style={{ boxShadow: '0 0 10px rgba(34,211,238,0.6)' }} />
                    <span className="font-mono text-xs text-teal-300">يوسف يعرف</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                    {['Excel', 'محاسبة', 'تحليل بيانات'].map((s) => (
                      <span key={s} className="glass-strong rounded-full px-4 py-2 font-mono text-sm text-teal-200">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* What يوسف wants */}
                <div className="glass rounded-2xl p-6 text-center md:text-right">
                  <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
                    <span className="h-2 w-2 rounded-full bg-amber-400" style={{ boxShadow: '0 0 10px rgba(251,191,36,0.6)' }} />
                    <span className="font-mono text-xs text-amber-300">يوسف يريد أن يتعلم</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                    {['UI/UX'].map((s) => (
                      <span key={s} className="glass rounded-full px-4 py-2 font-mono text-sm text-amber-200 ring-1 ring-amber-400/30">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* The narrative */}
          <RevealBlock delay={2}>
            <div className="mx-auto mt-12 max-w-3xl space-y-4 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                يوسف لا يحتاج إلى آلاف الساعات من البحث. ولا يحتاج بالضرورة إلى مكان بعيد.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                ربما الشخص الذي يستطيع مساعدته موجود في نفس الجامعة. وربما يجلس في نفس المبنى.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                وربما يبحث هذا الشخص نفسه عن مهارة يعرفها يوسف.
              </p>
              <p className="font-body text-xl font-medium leading-relaxed text-amber-200 md:text-2xl">
                لكن الاثنين لا يعرفان بعضهما.
              </p>
            </div>
          </RevealBlock>

          {/* The three truths */}
          <RevealBlock delay={3}>
            <div className="mx-auto mt-16 max-w-3xl space-y-6">
              <TruthLine text="المعرفة موجودة." />
              <TruthLine text="الأشخاص موجودون." />
              <TruthLine text="الاتصال هو الجزء المفقود." highlight />
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== THE THREE GAPS ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <RevealBlock>
            <div className="mb-16 text-center">
              <h2 className="font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                ثلاث فجوات تفصل الطالب
                <br />
                <span className="text-gradient-warm">عما يحتاجه.</span>
              </h2>
            </div>
          </RevealBlock>

          <div className="space-y-8">
            <ProblemCard
              num="01"
              title="فجوة المعرفة"
              body="الطالب لا يعرف أن زميله في نفس المدرج يمتلك بالضبط المهارة التي يبحث عنها منذ أسابيع. المعرفة موجودة على بُعد مقعد، لكنها غير مرئية."
            />
            <ProblemCard
              num="02"
              title="فجوة الثقة"
              body="حتى عندما يعرف الطالب أن شخصًا ما يجيد شيئًا، لا يجد الطريق المناسب لطلب المساعدة. الخوف من الإزعاج أو الرفض يمنع أول خطوة."
            />
            <ProblemCard
              num="03"
              title="فجوة التبادل"
              body="لا توجد مساحة منظمة يقول فيها الطالب: «أنا أعرف X وأحتاج Y». المعرفة تبقى مجمدة لأنه لا توجد لغة مشتركة للتبادل."
            />
          </div>
        </div>
      </section>

      {/* ===== THE REAL COST ===== */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <RevealBlock>
            <div className="text-center">
              <span className="eyebrow mb-4 block">الثمن الحقيقي</span>
              <h2 className="mb-10 font-display text-3xl font-extrabold text-slate-50 md:text-5xl">
                ما الذي يضيع؟
              </h2>
            </div>
          </RevealBlock>
          <RevealBlock delay={1}>
            <div className="space-y-6 text-center">
              <p className="font-body text-lg leading-relaxed text-slate-300 md:text-xl">
                يضيع وقت. يضيع جهد. وتضيع فرص حقيقية للتعلم لم تكن لتتوفر في أي محتوى جاهز أو
                دورة مسجّلة.
              </p>
              <p className="font-body text-lg leading-relaxed text-slate-400 md:text-xl">
                لأن المعرفة التي يشاركها طالب مع طالب آخر تحمل شيئًا لا تقدمه المنصات:
              </p>
              <p className="font-body text-xl font-medium leading-relaxed text-amber-200 md:text-2xl">
                السياق. التجربة. والإنسان الذي يقف خلفها.
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* ===== THE QUESTION ===== */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <RevealBlock>
          <h2 className="mb-12 font-display text-3xl font-extrabold leading-tight text-slate-50 md:text-5xl lg:text-6xl">
            ماذا لو استطعنا أن
            <br />
            <span className="text-gradient-teal">نجد هؤلاء الأشخاص لبعضهم؟</span>
          </h2>
        </RevealBlock>
        <RevealBlock delay={1}>
          <h3 className="mb-16 font-display text-2xl font-extrabold leading-tight text-slate-300 md:text-4xl">
            ماذا لو أصبح كل طالب
            <br />
            <span className="text-gradient-teal">جزءًا من شبكة معرفة؟</span>
          </h3>
        </RevealBlock>

        {/* Single connection line — transition to idea */}
        <RevealBlock delay={2}>
          <div className="relative flex flex-col items-center gap-6">
            <svg width="2" height="120" className="overflow-visible">
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="120"
                stroke="url(#trans-line)"
                strokeWidth="2"
                style={{ animation: 'drift-line 2s linear infinite' }}
              />
              <defs>
                <linearGradient id="trans-line" x1="0" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#22d3ee" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <button
              onClick={() => onNavigate('idea')}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full px-10 py-5 transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 glass-strong rounded-full" />
              <span className="relative font-display text-lg font-bold text-teal-100">
                ادخل المحرك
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

const TruthLine: React.FC<{ text: string; highlight?: boolean }> = ({ text, highlight }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} flex items-center justify-center gap-4`}
    >
      <span
        className={`h-px transition-all duration-1000 ${visible ? 'w-12 bg-amber-400/40' : 'w-0'}`}
      />
      <p
        className={`font-display text-2xl font-extrabold transition-colors duration-1000 md:text-3xl ${
          highlight ? 'text-gradient-warm' : 'text-slate-300'
        }`}
      >
        {text}
      </p>
      <span
        className={`h-px transition-all duration-1000 ${visible ? 'w-12 bg-amber-400/40' : 'w-0'}`}
      />
    </div>
  );
};

const ProblemCard: React.FC<{ num: string; title: string; body: string }> = ({ num, title, body }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative overflow-hidden rounded-2xl`}
    >
      <div className="glass relative flex gap-6 rounded-2xl p-8 transition-colors duration-500 hover:border-amber-400/20 md:p-10">
        <div className="flex flex-shrink-0 flex-col items-center gap-2">
          <span className="font-mono text-3xl font-bold text-amber-400/60 md:text-4xl">{num}</span>
          <div className="h-12 w-px bg-gradient-to-b from-amber-400/30 to-transparent" />
        </div>
        <div className="flex-1">
          <h3 className="mb-3 font-display text-xl font-bold text-slate-100 md:text-2xl">{title}</h3>
          <p className="font-body text-base leading-relaxed text-slate-400 md:text-lg">{body}</p>
        </div>
      </div>
    </div>
  );
};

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
