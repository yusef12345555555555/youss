/**
 * Floating skill labels that drift inside the hero ecosystem.
 * Each label is a glass pill with a skill name — they appear naturally
 * inside the environment rather than looking like random floating tags.
 */

import { useMemo } from 'react';

interface SkillLabel {
  text: string;
  x: number; // % position
  y: number; // %
  delay: number; // animation delay
  duration: number;
  size: 'sm' | 'md' | 'lg';
}

const SKILLS: SkillLabel[] = [
  { text: 'Excel', x: 12, y: 22, delay: 0, duration: 7, size: 'sm' },
  { text: 'UI/UX', x: 85, y: 18, delay: 1.2, duration: 8, size: 'md' },
  { text: 'برمجة', x: 78, y: 65, delay: 0.6, duration: 7.5, size: 'lg' },
  { text: 'تصميم', x: 18, y: 72, delay: 2, duration: 9, size: 'md' },
  { text: 'تسويق', x: 92, y: 42, delay: 1.8, duration: 6.5, size: 'sm' },
  { text: 'محاسبة', x: 8, y: 48, delay: 0.9, duration: 8.5, size: 'sm' },
  { text: 'تحليل بيانات', x: 68, y: 30, delay: 2.5, duration: 7, size: 'md' },
  { text: 'لغات', x: 30, y: 12, delay: 1.5, duration: 9.5, size: 'sm' },
  { text: 'ذكاء اصطناعي', x: 55, y: 82, delay: 0.3, duration: 8, size: 'md' },
  { text: 'تصوير', x: 42, y: 38, delay: 3, duration: 7.5, size: 'sm' },
  { text: 'كتابة', x: 88, y: 78, delay: 2.2, duration: 9, size: 'sm' },
  { text: 'إدارة مشاريع', x: 22, y: 88, delay: 1.1, duration: 8, size: 'md' },
];

const sizeClass: Record<SkillLabel['size'], string> = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-5 py-2.5',
};

export const SkillConstellation: React.FC<{ className?: string }> = ({ className }) => {
  const labels = useMemo(() => SKILLS, []);

  return (
    <div className={`pointer-events-none absolute inset-0 ${className ?? ''}`}>
      {labels.map((s, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animation: `float-soft ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        >
          <div
            className={`glass rounded-full font-mono ${sizeClass[s.size]} whitespace-nowrap text-teal-200/80`}
            style={{
              animation: `breathe ${s.duration + 2}s ease-in-out ${s.delay}s infinite`,
            }}
          >
            {s.text}
          </div>
        </div>
      ))}
    </div>
  );
};
