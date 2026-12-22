import type { HSKLevel, Lesson } from '../types';
import { LESSONS_HSK1 } from './lessonsHsk1';
import { LESSONS_HSK2 } from './lessonsHsk2';
import { LESSONS_HSK3 } from './lessonsHsk3';
import { LESSONS_HSK4 } from './lessonsHsk4';
import { LESSONS_HSK5 } from './lessonsHsk5';
import { LESSONS_HSK6 } from './lessonsHsk6';

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_HSK1,
  ...LESSONS_HSK2,
  ...LESSONS_HSK3,
  ...LESSONS_HSK4,
  ...LESSONS_HSK5,
  ...LESSONS_HSK6,
];

export function getLessonsByLevel(level: HSKLevel): Lesson[] {
  return ALL_LESSONS.filter((l) => l.level === level);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
