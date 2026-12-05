import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonsForAcademy(academyId: string): Lesson[] {
  return LESSONS.filter((l) => l.academyId === academyId);
}
