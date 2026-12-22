import type { HSKLevel, Lesson } from '../types';
import { LESSONS_HSK1 } from './lessonsHsk1';
import { LESSONS_1_3 } from './lessons13';
import { LESSONS_4_6 } from './lessons46';

export const ALL_LESSONS: Lesson[] = [...LESSONS_HSK1, ...LESSONS_1_3, ...LESSONS_4_6];

export function getLessonsByLevel(level: HSKLevel): Lesson[] {
  return ALL_LESSONS.filter((l) => l.level === level);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
