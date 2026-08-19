/**
 * Chapter definitions for the نتعلم experience.
 * Each chapter is a "scene" in the cinematic story.
 */

export interface Chapter {
  id: string;
  label: string; // Arabic nav label
  index: number;
}

export const CHAPTERS: Chapter[] = [
  { id: 'home', label: 'الرئيسية', index: 0 },
  { id: 'problem', label: 'المشكلة', index: 1 },
  { id: 'idea', label: 'الفكرة', index: 2 },
  { id: 'how', label: 'كيف تعمل', index: 3 },
  { id: 'network', label: 'الشبكة', index: 4 },
  { id: 'exchange', label: 'التبادل', index: 5 },
  { id: 'impact', label: 'الأثر', index: 6 },
  { id: 'future', label: 'المستقبل', index: 7 },
  { id: 'story', label: 'القصة', index: 8 },
  { id: 'creator', label: 'النهاية', index: 9 },
];

export type ChapterId = (typeof CHAPTERS)[number]['id'];
